import 'dotenv/config'
import { prisma } from './src/lib/prisma'

async function run() {
  try {
    const users = await prisma.user.findMany()
    console.log('SUCCESS TS:', users.map(u => ({
      email: u.email,
      role: u.role,
      passwordLength: u.password?.length,
      password: u.password,
      pwStartsWithBcrypt: u.password.startsWith('$2')
    })))
  } catch (e) {
    console.error('ERROR TS:', e)
  }
}

run()
