import { accessResolvers } from './resolvers/access.resolver.js'
import { identityResolvers } from './resolvers/identity.resolver.js'
import { membershipResolvers } from './resolvers/membership.resolver.js'
import { organizationResolvers } from './resolvers/organization.resolver.js'

export const authResolvers = {
  Query: {
    ...identityResolvers.Query,
    ...organizationResolvers.Query,
    ...membershipResolvers.Query,
    ...accessResolvers.Query,
  },
  Mutation: {
    ...identityResolvers.Mutation,
    ...organizationResolvers.Mutation,
    ...membershipResolvers.Mutation,
    ...accessResolvers.Mutation,
  },
  Role: {
    permissions: (parent: { permissions?: Array<{ permission: unknown }> }) => (parent.permissions ?? []).map((grant) => grant.permission),
  },
  OrganizationMember: {
    roles: (parent: { roleAssignments?: Array<{ role: unknown }> }) => (parent.roleAssignments ?? []).map((assignment) => assignment.role),
    companyMemberships: (parent: { companyMembers?: unknown[] }) => parent.companyMembers ?? [],
  },
  CompanyMember: {
    roles: (parent: { roleAssignments?: Array<{ role: unknown }> }) => (parent.roleAssignments ?? []).map((assignment) => assignment.role),
  },
}
