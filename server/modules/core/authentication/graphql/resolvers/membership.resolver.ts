import { membershipController } from '../../controllers/membership.controller.js'
import { organizationController } from '../../controllers/organization.controller.js'
import type { AuthIdentity } from '../../auth.types.js'
import type { MembershipStatus } from '../../../../../generated/prisma/enums.js'
import { memberPageInputSchema, membershipStatusSchema, parseInput, uuidInputSchema } from '../../validation/auth-input.schemas.js'

type Context = { identity: AuthIdentity | null }

export const membershipResolvers = {
  Query: {
    myCompanies: (_: unknown, args: { organizationId: string }, context: Context) => organizationController.myCompanies(context.identity, parseInput(uuidInputSchema, args.organizationId)),
    organizationMembers: (_: unknown, args: { organizationId: string; status?: MembershipStatus; first?: number; after?: string }, context: Context) =>
      membershipController.organizationMembers(context.identity, parseInput(memberPageInputSchema, args)),
    companyMembers: (_: unknown, args: { organizationId: string; companyId: string; status?: MembershipStatus; first?: number; after?: string }, context: Context) =>
      membershipController.companyMembers(context.identity, parseInput(memberPageInputSchema.extend({ companyId: uuidInputSchema }), args)),
  },
  Mutation: {
    addExistingUserToOrganization: (_: unknown, args: { organizationId: string; userId: string }, context: Context) =>
      membershipController.addExistingUser(context.identity, parseInput(uuidInputSchema, args.organizationId), parseInput(uuidInputSchema, args.userId)),
    updateOrganizationMemberStatus: (_: unknown, args: { organizationId: string; memberId: string; status: MembershipStatus }, context: Context) =>
      membershipController.updateOrganizationMember(context.identity, parseInput(uuidInputSchema, args.organizationId), parseInput(uuidInputSchema, args.memberId), parseInput(membershipStatusSchema, args.status)),
    addCompanyMember: (_: unknown, args: { organizationId: string; companyId: string; organizationMemberId: string }, context: Context) =>
      membershipController.addCompanyMember(context.identity, parseInput(uuidInputSchema, args.organizationId), parseInput(uuidInputSchema, args.companyId), parseInput(uuidInputSchema, args.organizationMemberId)),
    updateCompanyMemberStatus: (_: unknown, args: { organizationId: string; companyId: string; memberId: string; status: MembershipStatus }, context: Context) =>
      membershipController.updateCompanyMember(context.identity, parseInput(uuidInputSchema, args.organizationId), parseInput(uuidInputSchema, args.companyId), parseInput(uuidInputSchema, args.memberId), parseInput(membershipStatusSchema, args.status)),
  },
}
