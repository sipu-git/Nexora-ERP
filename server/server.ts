import 'dotenv/config'
import { createServer } from 'node:http'
import { createApp } from './app.js'
import { disconnectPrisma } from './shared/prisma/client.js'

const port = Number(process.env.PORT ?? 4000)

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535')
}

const { app, apollo } = await createApp()
const httpServer = createServer(app)

httpServer.listen(port, () => {
  console.info(`Nexora ERP API listening on ${port}`)
  console.info(`GraphQL endpoint:${port}/graphql`)
})

let shuttingDown = false
async function shutdown(signal: string) {
  if (shuttingDown) return
  shuttingDown = true
  console.info(`Received ${signal}; shutting down.`)

  const forceExit = setTimeout(() => process.exit(1), 10_000)
  forceExit.unref()

  httpServer.close(async () => {
    try {
      await apollo.stop()
      await disconnectPrisma()
      clearTimeout(forceExit)
      process.exit(0)
    } catch {
      process.exit(1)
    }
  })
}

process.on('SIGINT', () => void shutdown('SIGINT'))
process.on('SIGTERM', () => void shutdown('SIGTERM'))
