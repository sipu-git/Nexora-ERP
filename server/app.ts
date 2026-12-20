import cors, { type CorsOptions } from 'cors'
import express, { type ErrorRequestHandler, type Express } from 'express'
import { ApolloServer } from '@apollo/server'
import { expressMiddleware } from '@as-integrations/express5'
import { resolvers } from './graphql/resolvers/root.js'
import { allTypeDefs } from './graphql/schemas/root.js'
import { authController } from './modules/core/authentication/auth.controller.js'
import type { AuthContext } from './graphql/contexts/auth.context.js'
import { getPrismaClient } from './shared/prisma/client.js'
import { errorHandler } from './shared/middleware/errorHandler.middleware.js'

const serviceName = 'nexora-erp-api'

function corsOptions(): CorsOptions {
    const allowedOrigins = new Set(
        (process.env.CORS_ORIGINS ?? 'http://localhost:3000').split(',').map((origin) => origin.trim())
            .filter(Boolean),
    )

    return {
        origin(origin, callback) {
            if (!origin || allowedOrigins.has(origin)) return callback(null, true)
            return callback(new Error('Origin is not allowed'))
        },
    }
}

function registerHttpRoutes(app: Express) {
    app.get('/', (_request, response) => {
        response.json({ service: serviceName, endpoints: ['/graphql', '/health/live', '/health/ready'] })
    })

    app.get('/health/live', (_request, response) => {
        response.json({ status: 'ok', service: serviceName, timestamp: new Date().toISOString() })
    })

    app.get('/health/ready', async (_request, response) => {
        try {
            await getPrismaClient().$queryRaw`SELECT 1`
            response.json({ status: 'ready', service: serviceName })
        } catch {
            response.status(503).json({ status: 'unavailable', service: serviceName })
        }
    })
}

export async function createApp() {
    const app = express()
    app.disable('x-powered-by')
    app.use(cors(corsOptions()))
    app.use(express.json({ limit: '1mb' }))
    registerHttpRoutes(app)

    const apollo = new ApolloServer({
        typeDefs: allTypeDefs,
        resolvers,
        introspection: process.env.NODE_ENV !== 'production',
    })
    await apollo.start()

    app.use('/graphql', expressMiddleware(apollo, {
        context: async ({ req }): Promise<AuthContext> => ({
            identity: await authController.authenticateRequest(req.headers.authorization),
        }),
    }))

    app.use((_request, response) => response.status(404).json({ error: 'Not found' }))
    app.use(errorHandler as ErrorRequestHandler)

    return { app, apollo }
}
