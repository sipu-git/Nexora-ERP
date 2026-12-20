import { AccessScope, MembershipStatus, OrganizationStatus } from '../../../../generated/prisma/enums.js'
import { ownerPermissionCodes } from '../../rbac/permission-catalog.js'
import { rbacService } from '../../rbac/rbac.service.js'
import { badInput, notFound, prismaError, validateSlug, validateText } from './auth-service.base.js'
import { getPrismaClient } from '../../../../shared/prisma/client.js'
import type { AuthIdentity } from '../auth.types.js'

export async function myOrganizations(userId: string) {
    const db = getPrismaClient()
    return db.organizationMember.findMany({
      where: { userId, status: MembershipStatus.ACTIVE, organization: { status: OrganizationStatus.ACTIVE } },
      include: {
        organization: true,
        roleAssignments: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
        companyMembers: {
          where: { status: MembershipStatus.ACTIVE },
          include: {
            company: true,
            roleAssignments: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    })
}

export async function myCompanies(userId: string, organizationId: string) {
    const db = getPrismaClient()
    await rbacService.effectivePermissions(userId, organizationId)
    const organizationMember = await db.organizationMember.findFirst({
      where: { userId, organizationId, status: MembershipStatus.ACTIVE },
      select: { id: true },
    })
    if (!organizationMember) throw notFound()
    return db.companyMember.findMany({
      where: { organizationId, organizationMemberId: organizationMember.id, status: MembershipStatus.ACTIVE },
      include: {
        company: true,
        roleAssignments: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
      },
      orderBy: { createdAt: 'asc' },
    })
}

export async function organization(organizationId: string) {
    const db = getPrismaClient()
    const organization = await db.organization.findFirst({ where: { id: organizationId } })
    if (!organization) throw notFound()
    return organization
}

export async function createOrganization(identity: AuthIdentity, input: { name: string; slug: string }) {
    const db = getPrismaClient()
    const name = validateText(input.name, 'Organization name', 160)
    const slug = validateSlug(input.slug)
    await rbacService.ensurePermissionCatalog()
    const permissions = await db.permission.findMany({ where: { code: { in: ownerPermissionCodes } }, select: { id: true } })

    try {
      return await db.$transaction(async (tx) => {
        await tx.userProfile.upsert({ where: { id: identity.id }, create: { id: identity.id }, update: {} })
        const organization = await tx.organization.create({ data: { name, slug } })
        const member = await tx.organizationMember.create({
          data: { organizationId: organization.id, userId: identity.id, status: MembershipStatus.ACTIVE },
        })
        const ownerRole = await tx.role.create({
          data: { organizationId: organization.id, name: 'Owner', scope: AccessScope.ORGANIZATION },
        })
        await tx.organizationRoleAssignment.create({
          data: { organizationId: organization.id, organizationMemberId: member.id, roleId: ownerRole.id },
        })
        if (permissions.length) {
          await tx.rolePermission.createMany({ data: permissions.map((permission) => ({ roleId: ownerRole.id, permissionId: permission.id })) })
        }
        return organization
      })
    } catch (error) {
      prismaError(error)
    }
}

export async function updateOrganization(organizationId: string, input: { name?: string | null; slug?: string | null; status?: OrganizationStatus | null }) {
    const db = getPrismaClient()
    const data = {
      ...(input.name === undefined ? {} : { name: validateText(input.name ?? '', 'Organization name', 160) }),
      ...(input.slug === undefined ? {} : { slug: validateSlug(input.slug ?? '') }),
      ...(input.status ? { status: input.status } : {}),
    }
    if (!Object.keys(data).length) throw badInput('Provide at least one organization field to update.')
    try {
      return await db.organization.update({ where: { id: organizationId }, data })
    } catch (error) {
      prismaError(error)
    }
}
