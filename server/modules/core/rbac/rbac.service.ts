import { GraphQLError } from 'graphql'
import { AccessScope, MembershipStatus, OrganizationStatus } from '../../../generated/prisma/enums.js'
import { getPrismaClient } from '../../../shared/prisma/client.js'
import { permissionCatalog, permissionDefinitions } from './permission-catalog.js'

const forbidden = () => new GraphQLError('You do not have permission to perform this action.', { extensions: { code: 'FORBIDDEN' } })
const notFound = () => new GraphQLError('The requested resource was not found.', { extensions: { code: 'NOT_FOUND' } })
const badInput = (message: string) => new GraphQLError(message, { extensions: { code: 'BAD_USER_INPUT' } })

export async function ensurePermissionCatalog() {
  const db = getPrismaClient()
  await db.permission.createMany({ data: permissionCatalog, skipDuplicates: true })
}

export async function effectivePermissions(userId: string, organizationId: string, companyId?: string | null) {
  const db = getPrismaClient()
  const organization = await db.organization.findUnique({
    where: { id: organizationId },
    select: { status: true },
  })
  if (!organization || organization.status !== OrganizationStatus.ACTIVE) throw notFound()

  const membership = await db.organizationMember.findFirst({
    where: { organizationId, userId, status: MembershipStatus.ACTIVE },
    select: { id: true },
  })
  if (!membership) throw forbidden()

  const organizationAssignments = await db.organizationRoleAssignment.findMany({
    where: {
      organizationId,
      organizationMemberId: membership.id,
      role: { scope: AccessScope.ORGANIZATION },
    },
    select: {
      role: {
        select: {
          permissions: { select: { permission: { select: { code: true } } } },
        },
      },
    },
  })

  const codes = new Set<string>()
  for (const assignment of organizationAssignments) {
    for (const grant of assignment.role.permissions) codes.add(grant.permission.code)
  }

  if (!companyId) return [...codes].sort()

  const companyMembership = await db.companyMember.findFirst({
    where: { organizationId, companyId, organizationMemberId: membership.id, status: MembershipStatus.ACTIVE },
    select: { id: true },
  })
  if (!companyMembership) throw forbidden()

  const companyAssignments = await db.companyRoleAssignment.findMany({
    where: {
      organizationId,
      companyMemberId: companyMembership.id,
      role: { scope: AccessScope.COMPANY },
    },
    select: {
      role: {
        select: {
          permissions: { select: { permission: { select: { code: true } } } },
        },
      },
    },
  })
  for (const assignment of companyAssignments) {
    for (const grant of assignment.role.permissions) codes.add(grant.permission.code)
  }
  return [...codes].sort()
}

export async function requirePermission(userId: string, organizationId: string, permissionCode: string, companyId?: string | null) {
  const permissions = await effectivePermissions(userId, organizationId, companyId)
  if (!permissions.includes(permissionCode)) throw forbidden()
  return permissions
}

export async function permissionCatalogFor(module?: string | null) {
  await ensurePermissionCatalog()
  const db = getPrismaClient()
  return db.permission.findMany({
    where: module ? { module } : undefined,
    orderBy: [{ module: 'asc' }, { code: 'asc' }],
  })
}

export function validatePermissionCodes(codes: string[], roleScope: AccessScope) {
  const uniqueCodes = [...new Set(codes)]
  const unknownCodes = uniqueCodes.filter((code) => !permissionDefinitions.has(code))
  if (unknownCodes.length) throw badInput(`Unknown permission code: ${unknownCodes[0]}`)

  if (roleScope === AccessScope.COMPANY) {
    const forbiddenCode = uniqueCodes.find((code) => permissionDefinitions.get(code)?.organizationOnly)
    if (forbiddenCode) throw badInput('Company roles cannot grant organization administration permissions.')
  }
  return uniqueCodes
}

export async function requireRole(organizationId: string, roleId: string, expectedScope?: AccessScope) {
  const db = getPrismaClient()
  const role = await db.role.findFirst({
    where: { id: roleId, organizationId },
    include: { permissions: { include: { permission: true } } },
  })
  if (!role) throw notFound()
  if (expectedScope && role.scope !== expectedScope) throw badInput('Role scope does not match this assignment.')
  return role
}

export async function requireActiveOrganizationMember(organizationId: string, organizationMemberId: string) {
  const db = getPrismaClient()
  const member = await db.organizationMember.findFirst({
    where: { id: organizationMemberId, organizationId, status: MembershipStatus.ACTIVE },
  })
  if (!member) throw notFound()
  return member
}

export async function requireActiveCompanyMember(organizationId: string, companyId: string, companyMemberId: string) {
  const db = getPrismaClient()
  const member = await db.companyMember.findFirst({
    where: { id: companyMemberId, organizationId, companyId, status: MembershipStatus.ACTIVE },
  })
  if (!member) throw notFound()
  return member
}

export const rbacService = {
  ensurePermissionCatalog,
  effectivePermissions,
  requirePermission,
  permissionCatalogFor,
  validatePermissionCodes,
  requireRole,
  requireActiveOrganizationMember,
  requireActiveCompanyMember,
}
