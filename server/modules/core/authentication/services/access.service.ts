import { AccessScope } from '../../../../generated/prisma/enums.js'
import { badInput, findCompanyMember, findOrganizationMember, notFound, prismaError, validateText } from './auth-service.base.js'
import { getPrismaClient } from '../../../../shared/prisma/client.js'
import { rbacService } from '../../rbac/rbac.service.js'

export async function roles(organizationId: string, scope: AccessScope | null) {
    const db = getPrismaClient()
    return db.role.findMany({
      where: { organizationId, ...(scope ? { scope } : {}) },
      include: { permissions: { include: { permission: true } } },
      orderBy: [{ scope: 'asc' }, { name: 'asc' }],
    })
}

export async function role(organizationId: string, roleId: string) {
    return rbacService.requireRole(organizationId, roleId)
}

export async function permissionCatalog(module?: string | null) {
    const db = getPrismaClient()
    await rbacService.ensurePermissionCatalog()
    return db.permission.findMany({
      where: module ? { module } : undefined,
      orderBy: [{ module: 'asc' }, { code: 'asc' }],
    })
}

export async function myPermissions(userId: string, organizationId: string, companyId?: string | null) {
    const codes = await rbacService.effectivePermissions(userId, organizationId, companyId)
    return { organizationId, companyId: companyId ?? null, codes }
}

export async function createRole(organizationId: string, input: { name: string; scope: AccessScope; permissionCodes?: string[] | null }) {
    const db = getPrismaClient()
    const name = validateText(input.name, 'Role name', 100)
    const permissionCodes = rbacService.validatePermissionCodes(input.permissionCodes ?? [], input.scope)
    await rbacService.ensurePermissionCatalog()
    try {
      return await db.$transaction(async (tx) => {
        const role = await tx.role.create({ data: { organizationId, name, scope: input.scope } })
        if (permissionCodes.length) {
          const permissions = await tx.permission.findMany({ where: { code: { in: permissionCodes } }, select: { id: true } })
          await tx.rolePermission.createMany({ data: permissions.map((permission) => ({ roleId: role.id, permissionId: permission.id })) })
        }
        return tx.role.findUniqueOrThrow({ where: { id: role.id }, include: { permissions: { include: { permission: true } } } })
      })
    } catch (error) {
      prismaError(error)
    }
}

export async function updateRole(organizationId: string, roleId: string, nameInput: string) {
    const db = getPrismaClient()
    const role = await rbacService.requireRole(organizationId, roleId)
    try {
      return await db.role.update({
        where: { id: role.id },
        data: { name: validateText(nameInput, 'Role name', 100) },
        include: { permissions: { include: { permission: true } } },
      })
    } catch (error) {
      prismaError(error)
    }
}

export async function deleteRole(organizationId: string, roleId: string) {
    const db = getPrismaClient()
    const role = await rbacService.requireRole(organizationId, roleId)
    if (role.name === 'Owner' && role.scope === AccessScope.ORGANIZATION) throw badInput('The organization Owner role cannot be deleted.')
    await db.role.delete({ where: { id: role.id } })
    return true
}

export async function setRolePermissions(organizationId: string, roleId: string, requestedCodes: string[]) {
    const db = getPrismaClient()
    const role = await rbacService.requireRole(organizationId, roleId)
    const permissionCodes = rbacService.validatePermissionCodes(requestedCodes, role.scope)
    await rbacService.ensurePermissionCatalog()
    return db.$transaction(async (tx) => {
      await tx.rolePermission.deleteMany({ where: { roleId: role.id } })
      const permissions = await tx.permission.findMany({ where: { code: { in: permissionCodes } }, select: { id: true } })
      if (permissions.length) {
        await tx.rolePermission.createMany({ data: permissions.map((permission) => ({ roleId: role.id, permissionId: permission.id })) })
      }
      return tx.role.findUniqueOrThrow({ where: { id: role.id }, include: { permissions: { include: { permission: true } } } })
    })
}

export async function assignOrganizationRole(organizationId: string, organizationMemberId: string, roleId: string) {
    const db = getPrismaClient()
    await rbacService.requireActiveOrganizationMember(organizationId, organizationMemberId)
    await rbacService.requireRole(organizationId, roleId, AccessScope.ORGANIZATION)
    try {
      await db.organizationRoleAssignment.create({ data: { organizationId, organizationMemberId, roleId } })
    } catch (error) {
      prismaError(error)
    }
    return findOrganizationMember(organizationId, organizationMemberId)
}

export async function revokeOrganizationRole(organizationId: string, organizationMemberId: string, roleId: string) {
    const db = getPrismaClient()
    await rbacService.requireActiveOrganizationMember(organizationId, organizationMemberId)
    const assignment = await db.organizationRoleAssignment.findFirst({ where: { organizationId, organizationMemberId, roleId } })
    if (!assignment) throw notFound()
    const role = await rbacService.requireRole(organizationId, roleId, AccessScope.ORGANIZATION)
    if (role.name === 'Owner') throw badInput('The Owner role assignment cannot be revoked.')
    await db.organizationRoleAssignment.delete({ where: { id: assignment.id } })
    return findOrganizationMember(organizationId, organizationMemberId)
}

export async function assignCompanyRole(organizationId: string, companyId: string, companyMemberId: string, roleId: string) {
    const db = getPrismaClient()
    await rbacService.requireActiveCompanyMember(organizationId, companyId, companyMemberId)
    await rbacService.requireRole(organizationId, roleId, AccessScope.COMPANY)
    try {
      await db.companyRoleAssignment.create({ data: { organizationId, companyMemberId, roleId } })
    } catch (error) {
      prismaError(error)
    }
    return findCompanyMember(organizationId, companyId, companyMemberId)
}

export async function revokeCompanyRole(organizationId: string, companyId: string, companyMemberId: string, roleId: string) {
    const db = getPrismaClient()
    await rbacService.requireActiveCompanyMember(organizationId, companyId, companyMemberId)
    await rbacService.requireRole(organizationId, roleId, AccessScope.COMPANY)
    const assignment = await db.companyRoleAssignment.findFirst({ where: { organizationId, companyMemberId, roleId } })
    if (!assignment) throw notFound()
    await db.companyRoleAssignment.delete({ where: { id: assignment.id } })
    return findCompanyMember(organizationId, companyId, companyMemberId)
}

