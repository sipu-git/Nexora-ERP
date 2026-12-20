import { GraphQLError } from 'graphql'
import type { AuthIdentity } from '../auth.types.js'
import { rbacService } from '../../rbac/rbac.service.js'

const unauthenticated = () => new GraphQLError('A valid sign-in session is required.', { extensions: { code: 'UNAUTHENTICATED' } })

export function requireIdentity(identity: AuthIdentity | null | undefined): AuthIdentity {
  if (!identity) throw unauthenticated()
  return identity
}

export async function requirePermission(identity: AuthIdentity | null | undefined, organizationId: string, permission: string, companyId?: string) {
  const user = requireIdentity(identity)
  await rbacService.requirePermission(user.id, organizationId, permission, companyId)
  return user
}
