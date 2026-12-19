import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../../generated/prisma/client.js'

let client: PrismaClient | undefined

export function getPrismaClient(): PrismaClient {
  if (client) return client

  const connectionString = process.env.DATABASE_URL
  if (!connectionString) {
    throw new Error('DATABASE_URL is required for database operations')
  }

  const adapter = new PrismaPg({ connectionString })
  client = new PrismaClient({ adapter })
  return client
}

export async function disconnectPrisma(): Promise<void> {
  if (!client) return
  await client.$disconnect()
  client = undefined
}
