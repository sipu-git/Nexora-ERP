import type { OrganizationStatus } from '../../../../generated/prisma/enums.js'
import { authService } from '../auth.service.js'
import type { AuthIdentity } from '../auth.types.js'
import { requireIdentity, requirePermission } from './controller-authz.js'

export const organizationController = {
  me: (identity: AuthIdentity | null) => authService.me(requireIdentity(identity)),
  myOrganizations: (identity: AuthIdentity | null) => authService.myOrganizations(requireIdentity(identity).id),
  myCompanies: (identity: AuthIdentity | null, organizationId: string) => authService.myCompanies(requireIdentity(identity).id, organizationId),
  async get(identity: AuthIdentity | null, organizationId: string) {
    await requirePermission(identity, organizationId, 'auth.organizations.read')
    return authService.organization(organizationId)
  },
  async update(identity: AuthIdentity | null, organizationId: string, input: { name?: string | null; slug?: string | null; status?: OrganizationStatus | null }) {
    await requirePermission(identity, organizationId, 'auth.organizations.manage')
    return authService.updateOrganization(organizationId, input)
  },
  create: (identity: AuthIdentity | null, input: { name: string; slug: string }) => authService.createOrganization(requireIdentity(identity), input),
}
