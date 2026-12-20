import type { AccessScope } from '../../../../../generated/prisma/enums.js'
import { accessController } from '../../controllers/access.controller.js'
import type { AuthIdentity } from '../../auth.types.js'
import { accessScopeSchema, createRoleInputSchema, parseInput, permissionCodesInputSchema, updateRoleInputSchema, uuidInputSchema } from '../../validation/auth-input.schemas.js'

type Context = { identity: AuthIdentity | null }

export const accessResolvers = {
  Query: {
    roles: (_: unknown, args: {
      organizationId: string; scope?: AccessScope
    },
      context: Context) => accessController.roles(context.identity,
        parseInput(uuidInputSchema, args.organizationId), args.scope === undefined ? undefined : parseInput(accessScopeSchema, args.scope)),

    role: (_: unknown, args: {
      organizationId: string; roleId: string
    },
      context: Context) => accessController.role(context.identity, parseInput(uuidInputSchema, args.organizationId), parseInput(uuidInputSchema, args.roleId)),
    permissionCatalog: (_: unknown, args: {
      organizationId: string; module?: string
    }, context: Context) => accessController.permissionCatalog(context.identity, parseInput(uuidInputSchema, args.organizationId), args.module),
    myPermissions: (_: unknown, args: { organizationId: string; companyId?: string }, context: Context) =>
      accessController.myPermissions(context.identity, parseInput(uuidInputSchema, args.organizationId), args.companyId === undefined ? undefined : parseInput(uuidInputSchema, args.companyId)),
  },
  Mutation: {
    createRole: (_: unknown, args: { organizationId: string; input: { name: string; scope: AccessScope; permissionCodes?: string[] } }, context: Context) =>
      accessController.createRole(context.identity, parseInput(uuidInputSchema, args.organizationId), parseInput(createRoleInputSchema, args.input)),
    updateRole: (_: unknown, args: { organizationId: string; roleId: string; input: { name: string } }, context: Context) =>
      accessController.updateRole(context.identity, parseInput(uuidInputSchema, args.organizationId), parseInput(uuidInputSchema, args.roleId), parseInput(updateRoleInputSchema, args.input).name),
    deleteRole: (_: unknown, args: { organizationId: string; roleId: string }, context: Context) =>
      accessController.deleteRole(context.identity, parseInput(uuidInputSchema, args.organizationId), parseInput(uuidInputSchema, args.roleId)),
    setRolePermissions: (_: unknown, args: { organizationId: string; roleId: string; permissionCodes: string[] }, context: Context) =>
      accessController.setRolePermissions(context.identity, parseInput(uuidInputSchema, args.organizationId), parseInput(uuidInputSchema, args.roleId), parseInput(permissionCodesInputSchema, args.permissionCodes)),
    assignOrganizationRole: (_: unknown, args: { organizationId: string; organizationMemberId: string; roleId: string }, context: Context) =>
      accessController.assignOrganizationRole(context.identity, parseInput(uuidInputSchema, args.organizationId), parseInput(uuidInputSchema, args.organizationMemberId), parseInput(uuidInputSchema, args.roleId)),
    revokeOrganizationRole: (_: unknown, args: { organizationId: string; organizationMemberId: string; roleId: string }, context: Context) =>
      accessController.revokeOrganizationRole(context.identity, parseInput(uuidInputSchema, args.organizationId), parseInput(uuidInputSchema, args.organizationMemberId), parseInput(uuidInputSchema, args.roleId)),
    assignCompanyRole: (_: unknown, args: { organizationId: string; companyId: string; companyMemberId: string; roleId: string }, context: Context) =>
      accessController.assignCompanyRole(context.identity, parseInput(uuidInputSchema, args.organizationId), parseInput(uuidInputSchema, args.companyId), parseInput(uuidInputSchema, args.companyMemberId), parseInput(uuidInputSchema, args.roleId)),
    revokeCompanyRole: (_: unknown, args: { organizationId: string; companyId: string; companyMemberId: string; roleId: string }, context: Context) =>
      accessController.revokeCompanyRole(context.identity, parseInput(uuidInputSchema, args.organizationId), parseInput(uuidInputSchema, args.companyId), parseInput(uuidInputSchema, args.companyMemberId), parseInput(uuidInputSchema, args.roleId)),
  },
}
