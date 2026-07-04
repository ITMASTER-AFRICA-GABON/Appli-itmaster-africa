import { PrismaClient } from '@prisma/client'
import mysql2 from 'mysql2/promise'
import { PrismaMySQL2 } from './prisma-mysql2-adapter'

// Configuration globale (singleton) — évite les connexions multiples en dev (HMR)
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient
  mysql2Pool?: mysql2.Pool
}

function parseDatabaseUrl(url: string) {
  const match = url.match(/^mysql:\/\/([^:]+):([^@]+)@([^:/]+)(?::(\d+))?\/(.+)$/)
  if (!match) {
    throw new Error('DATABASE_URL invalide: format mysql://user:pass@host:port/database attendu')
  }
  let database = match[5]
  const qMarkIndex = database.indexOf('?')
  if (qMarkIndex !== -1) {
    database = database.substring(0, qMarkIndex)
  }
  return {
    user: match[1],
    password: match[2],
    host: match[3],
    port: match[4] ? Number(match[4]) : 3306,
    database,
  }
}

/**
 * Retourne le pool mysql2 (singleton).
 * Le pool est partagé entre toutes les instances PrismaClient.
 */
function getMysql2Pool(): mysql2.Pool {
  if (!globalForPrisma.mysql2Pool) {
    const config = parseDatabaseUrl(process.env.DATABASE_URL!)
    globalForPrisma.mysql2Pool = mysql2.createPool({
      host:            config.host,
      port:            config.port,
      user:            config.user,
      password:        config.password,
      database:        config.database,
      connectionLimit: 10,
      waitForConnections: true,
      queueLimit:      0,
      // Options MySQL recommandées
      timezone:        '+00:00',
      charset:         'utf8mb4',
      decimalNumbers:  true,
    })
  }
  return globalForPrisma.mysql2Pool
}

/**
 * Important:
 * Pendant `next build`, Next peut évaluer des routes/API.
 * Si DATABASE_URL est vide, PrismaClient() plante.
 * On évite donc toute initialisation au runtime sans DATABASE_URL.
 */
export function getPrismaClient(): PrismaClient {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL manquant: impossible d\'initialiser PrismaClient')
  }

  if (!globalForPrisma.prisma) {
    const pool    = getMysql2Pool()
    const adapter = new PrismaMySQL2(pool)
    globalForPrisma.prisma = new PrismaClient({ adapter } as any)
  }

  return globalForPrisma.prisma
}

// Backward compat: certains modules importent `prisma` directement.
// On fournit un getter paresseux via Proxy.
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop: string) {
    const client = getPrismaClient()
    return (client as any)[prop]
  },
})

export default prisma
