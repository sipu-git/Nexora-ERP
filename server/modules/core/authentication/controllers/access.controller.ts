import type { AccessScope } from '../../../../generated/prisma/enums.js'
import { authService } from '../auth.service.js'
import type { AuthIdentity } from '../auth.types.js'
import { requireIdentity, requirePermission } from './controller-authz.js'

export const accessController = {
  async roles(identity: AuthIdentity | null, organizationId: string, scope?: AccessScope | null) {
    await requirePermission(identity, organizationId, 'auth.roles.read')
    return authService.roles(organizationId, scope ?? null)
  },
  async role(identity: AuthIdentity | null, organizationId: string, roleId: string) {
    await requirePermission(identity, organizationId, 'auth.roles.read')
    return authService.role(organizationId, roleId)
  },
  async permissionCatalog(identity: AuthIdentity | null, organizationId: string, module?: string | null) {
    await requirePermission(identity, organizationId, 'auth.permissions.read')
    return authService.permissionCatalog(module)
  },
  myPermissions(identity: AuthIdentity | null, organizationId: string, companyId?: string | null) {
    return authService.myPermissions(requireIdentity(identity).id, organizationId, companyId)
  },
  async createRole(identity: AuthIdentity | null, organizationId: string, input: { name: string; scope: AccessScope; permissionCodes?: string[] | null }) {
    await requirePermission(identity, organizationId, 'auth.roles.manage')
    return authService.createRole(organizationId, input)
  },
  async updateRole(identity: AuthIdentity | null, organizationId: string, roleId: string, name: string) {
    await requirePermission(identity, organizationId, 'auth.roles.manage')
    return authService.updateRole(organizationId, roleId, name)
  },
  async deleteRole(identity: AuthIdentity | null, organizationId: string, roleId: string) {
    await requirePermission(identity, organizationId, 'auth.roles.manage')
    return authService.deleteRole(organizationId, roleId)
  },
  async setRolePermissions(identity: AuthIdentity | null, organizationId: string, roleId: string, codes: string[]) {
    await requirePermission(identity, organizationId, 'auth.permissions.grant')
    return authService.setRolePermissions(organizationId, roleId, codes)
  },
  async assignOrganizationRole(identity: AuthIdentity | null, organizationId: string, memberId: string, roleId: string) {
    await requirePermission(identity, organizationId, 'auth.roles.assign')
    return authService.assignOrganizationRole(organizationId, memberId, roleId)
  },
  async revokeOrganizationRole(identity: AuthIdentity | null, organizationId: string, memberId: string, roleId: string) {
    await requirePermission(identity, organizationId, 'auth.roles.assign')
    return authService.revokeOrganizationRole(organizationId, memberId, roleId)
  },
  async assignCompanyRole(identity: AuthIdentity | null, organizationId: string, companyId: string, memberId: string, roleId: string) {
    await requirePermission(identity, organizationId, 'auth.roles.assign', companyId)
    return authService.assignCompanyRole(organizationId, companyId, memberId, roleId)
  },
  async revokeCompanyRole(identity: AuthIdentity | null, organizationId: string, companyId: string, memberId: string, roleId: string) {
    await requirePermission(identity, organizationId, 'auth.roles.assign', companyId)
    return authService.revokeCompanyRole(organizationId, companyId, memberId, roleId)
  },
}
