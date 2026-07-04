/**
 * Adaptateur Prisma 7 basé sur mysql2 (MySQL pur, sans MariaDB).
 *
 * Prisma 7 utilise une SqlDriverAdapterFactory (avec .connect()) pour créer
 * le SqlDriverAdapter. Cet adaptateur implémente les deux interfaces.
 */

import mysql2 from 'mysql2/promise'
import {
  ColumnTypeEnum,
  Debug,
} from '@prisma/driver-adapter-utils'
import type {
  ColumnType,
  ConnectionInfo,
  IsolationLevel,
  SqlDriverAdapter,
  SqlDriverAdapterFactory,
  SqlQuery,
  SqlQueryable,
  SqlResultSet,
  Transaction,
  TransactionOptions,
} from '@prisma/driver-adapter-utils'

const debug = Debug('prisma:driver-adapter:mysql2')

// ── Mapping de types MySQL → Prisma ColumnType ──────────────────────────────

function fieldToColumnType(field: mysql2.FieldPacket): ColumnType {
  const t = (field as any).type as number
  switch (t) {
    case 1:   return ColumnTypeEnum.Boolean   // TINY (tinyint)
    case 2:   return ColumnTypeEnum.Int32     // SHORT
    case 3:   return ColumnTypeEnum.Int32     // LONG
    case 4:   return ColumnTypeEnum.Float     // FLOAT
    case 5:   return ColumnTypeEnum.Double    // DOUBLE
    case 8:   return ColumnTypeEnum.Int64     // LONGLONG (bigint)
    case 9:   return ColumnTypeEnum.Int32     // INT24
    case 10:  return ColumnTypeEnum.Date      // DATE
    case 11:  return ColumnTypeEnum.Time      // TIME
    case 12:  return ColumnTypeEnum.DateTime  // DATETIME
    case 7:   return ColumnTypeEnum.DateTime  // TIMESTAMP
    case 0:   return ColumnTypeEnum.Numeric   // DECIMAL
    case 246: return ColumnTypeEnum.Numeric   // NEWDECIMAL
    case 245: return ColumnTypeEnum.Json      // JSON
    case 247: return ColumnTypeEnum.Enum      // ENUM
    case 252: return ColumnTypeEnum.Bytes     // BLOB
    case 249: return ColumnTypeEnum.Bytes     // TINY_BLOB
    case 250: return ColumnTypeEnum.Bytes     // MEDIUM_BLOB
    case 251: return ColumnTypeEnum.Bytes     // LONG_BLOB
    default:  return ColumnTypeEnum.Text      // VARCHAR, VAR_STRING, STRING, etc.
  }
}

// ── Classe de base Queryable ─────────────────────────────────────────────────

abstract class MySQL2QueryableBase implements SqlQueryable {
  readonly provider = 'mysql' as const
  readonly adapterName = '@custom/mysql2' as const

  constructor(protected readonly client: mysql2.Pool | mysql2.PoolConnection) {}

  async queryRaw(query: SqlQuery): Promise<SqlResultSet> {
    debug('[js::query_raw] %O', query)
    const [rows, fields] = await this.client.execute(
      { sql: query.sql, values: query.args as unknown[], rowsAsArray: true },
    ) as [unknown[][], mysql2.FieldPacket[]]

    return {
      columnNames:  fields.map((f) => f.name),
      columnTypes:  fields.map(fieldToColumnType),
      rows:         rows as unknown[][],
      lastInsertId: undefined,
    }
  }

  async executeRaw(query: SqlQuery): Promise<number> {
    debug('[js::execute_raw] %O', query)
    const [result] = await this.client.execute(
      { sql: query.sql, values: query.args as unknown[] },
    ) as [mysql2.ResultSetHeader, mysql2.FieldPacket[]]
    return result.affectedRows ?? 0
  }
}

// ── Classe Transaction ───────────────────────────────────────────────────────

class MySQL2Transaction extends MySQL2QueryableBase implements Transaction {
  constructor(
    private readonly conn: mysql2.PoolConnection,
    readonly options: TransactionOptions, // ← propriété manquante
  ) {
    super(conn)
  }

  async commit(): Promise<void> {
    debug('[js::commit]')
    this.conn.release()
    return Promise.resolve()
  }

  async rollback(): Promise<void> {
    debug('[js::rollback]')
    this.conn.release()
    return Promise.resolve()
  }
}
// ── SqlDriverAdapter (connexion active) ─────────────────────────────────────

class MySQL2Adapter extends MySQL2QueryableBase implements SqlDriverAdapter {
  constructor(private readonly pool: mysql2.Pool) {
    super(pool)
  }

  getConnectionInfo(): ConnectionInfo {
    return {
      supportsRelationJoins: true,
      maxBindValues:         65535,
    }
  }
async startTransaction(isolationLevel?: IsolationLevel): Promise<Transaction> {
  debug('[js::startTransaction] isolationLevel=%s', isolationLevel)
  const conn = await this.pool.getConnection()
  if (isolationLevel) {
    await conn.execute(`SET TRANSACTION ISOLATION LEVEL ${isolationLevel}`)
  }
  await conn.beginTransaction()

  const options: TransactionOptions = { usePhantomQuery: false }
  return new MySQL2Transaction(conn, options)
}
  async executeScript(script: string): Promise<void> {
    debug('[js::executeScript]')
    const statements = script
      .split(';')
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
    for (const stmt of statements) {
      await this.pool.execute(stmt)
    }
  }

  async dispose(): Promise<void> {
    debug('[js::dispose]')
    // Le pool est géré globalement — ne pas le fermer ici
  }
}

// ── SqlDriverAdapterFactory (point d'entrée Prisma) ─────────────────────────

export class PrismaMySQL2 implements SqlDriverAdapterFactory {
  readonly provider    = 'mysql' as const
  readonly adapterName = '@custom/mysql2' as const

  constructor(private readonly pool: mysql2.Pool) {}

  async connect(): Promise<SqlDriverAdapter> {
    debug('[js::connect]')
    return new MySQL2Adapter(this.pool)
  }
}
