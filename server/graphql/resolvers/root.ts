import { getPrismaClient } from '../../shared/prisma/client.js'
import { authResolvers } from '../../modules/core/authentication/graphql/auth.resolver.js'

const serviceName = 'nexora-erp-api'

function status(status: string) {
  return { status, service: serviceName, timestamp: new Date().toISOString() }
}

export const resolvers = {
  Query: {
    health: () => status('ok'),
    readiness: async () => {
      try {
        await getPrismaClient().$queryRaw`SELECT 1`
        return status('ready')
      } catch {
        return status('unavailable')
      }
    },
  },
  Mutation: authResolvers.Mutation,
  Role: authResolvers.Role,
  OrganizationMember: authResolvers.OrganizationMember,
  CompanyMember: authResolvers.CompanyMember,
}

Object.assign(resolvers.Query, authResolvers.Query)
