import type { MembershipStatus } from '../../../../generated/prisma/enums.js'
import { authService } from '../auth.service.js'
import type { AuthIdentity } from '../auth.types.js'
import { requirePermission } from './controller-authz.js'

export const membershipController = {
  async organizationMembers(identity: AuthIdentity | null, args: { organizationId: string; status?: MembershipStatus | null; first?: number | null; after?: string | null }) {
    await requirePermission(identity, args.organizationId, 'auth.members.read')
    return authService.organizationMembers(args.organizationId, args.status ?? null, args.first ?? 25, args.after ?? null)
  },
  async companyMembers(identity: AuthIdentity | null, args: { organizationId: string; companyId: string; status?: MembershipStatus | null; first?: number | null; after?: string | null }) {
    await requirePermission(identity, args.organizationId, 'auth.members.read')
    return authService.companyMembers(args.organizationId, args.companyId, args.status ?? null, args.first ?? 25, args.after ?? null)
  },
  async addExistingUser(identity: AuthIdentity | null, organizationId: string, userId: string) {
    await requirePermission(identity, organizationId, 'auth.members.manage')
    return authService.addExistingUserToOrganization(organizationId, userId)
  },
  async updateOrganizationMember(identity: AuthIdentity | null, organizationId: string, memberId: string, status: MembershipStatus) {
    await requirePermission(identity, organizationId, 'auth.members.manage')
    return authService.updateOrganizationMemberStatus(organizationId, memberId, status)
  },
  async addCompanyMember(identity: AuthIdentity | null, organizationId: string, companyId: string, organizationMemberId: string) {
    await requirePermission(identity, organizationId, 'auth.companies.manage')
    return authService.addCompanyMember(organizationId, companyId, organizationMemberId)
  },
  async updateCompanyMember(identity: AuthIdentity | null, organizationId: string, companyId: string, memberId: string, status: MembershipStatus) {
    await requirePermission(identity, organizationId, 'auth.companies.manage')
    return authService.updateCompanyMemberStatus(organizationId, companyId, memberId, status)
  },
}
