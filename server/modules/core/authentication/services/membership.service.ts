import { MembershipStatus } from '../../../../generated/prisma/enums.js'
import { badInput, ensureAnotherOrganizationAdmin, notFound, pageSize, prismaError } from './auth-service.base.js'
import { getPrismaClient } from '../../../../shared/prisma/client.js'

export async function organizationMembers(organizationId: string, status: MembershipStatus | null, first: number, after: string | null) {
    const db = getPrismaClient()
    const take = pageSize(first)
    if (after) {
      const cursor = await db.organizationMember.findFirst({ where: { id: after, organizationId }, select: { id: true } })
      if (!cursor) throw badInput('Pagination cursor is invalid for this organization.')
    }
    const where = { organizationId, ...(status ? { status } : {}) }
    const [rows, totalCount] = await db.$transaction([
      db.organizationMember.findMany({
        where,
        take: take + 1,
        ...(after ? { cursor: { id: after }, skip: 1 } : {}),
        orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
        include: {
          user: true,
          organization: true,
          roleAssignments: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
          companyMembers: {
            include: {
              company: true,
              roleAssignments: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
            },
          },
        },
      }),
      db.organizationMember.count({ where }),
    ])
    const hasNextPage = rows.length > take
    const nodes = hasNextPage ? rows.slice(0, take) : rows
    return { nodes, totalCount, pageInfo: { hasNextPage, endCursor: nodes.at(-1)?.id ?? null } }
}

export async function companyMembers(organizationId: string, companyId: string, status: MembershipStatus | null, first: number, after: string | null) {
    const db = getPrismaClient()
    const take = pageSize(first)
    const company = await db.company.findFirst({ where: { id: companyId, organizationId }, select: { id: true } })
    if (!company) throw notFound()
    if (after) {
      const cursor = await db.companyMember.findFirst({ where: { id: after, organizationId, companyId }, select: { id: true } })
      if (!cursor) throw badInput('Pagination cursor is invalid for this company.')
    }
    const where = { organizationId, companyId, ...(status ? { status } : {}) }
    const [rows, totalCount] = await db.$transaction([
      db.companyMember.findMany({
        where,
        take: take + 1,
        ...(after ? { cursor: { id: after }, skip: 1 } : {}),
        orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
        include: {
          company: true,
          organizationMember: { include: { user: true, organization: true } },
          roleAssignments: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
        },
      }),
      db.companyMember.count({ where }),
    ])
    const hasNextPage = rows.length > take
    const nodes = hasNextPage ? rows.slice(0, take) : rows
    return { nodes, totalCount, pageInfo: { hasNextPage, endCursor: nodes.at(-1)?.id ?? null } }
}

export async function addExistingUserToOrganization(organizationId: string, userId: string) {
    const db = getPrismaClient()
    const profile = await db.userProfile.findUnique({ where: { id: userId }, select: { id: true } })
    if (!profile) throw notFound()
    try {
      return await db.organizationMember.create({
        data: { organizationId, userId, status: MembershipStatus.INVITED },
        include: { user: true, organization: true, roleAssignments: { include: { role: true } }, companyMembers: true },
      })
    } catch (error) {
      prismaError(error)
    }
}

export async function updateOrganizationMemberStatus(organizationId: string, memberId: string, status: MembershipStatus) {
    const db = getPrismaClient()
    const member = await db.organizationMember.findFirst({ where: { id: memberId, organizationId } })
    if (!member) throw notFound()
    if (status !== MembershipStatus.ACTIVE) await ensureAnotherOrganizationAdmin(organizationId, memberId)
    return db.organizationMember.update({
      where: { id: member.id },
      data: { status },
      include: { user: true, organization: true, roleAssignments: { include: { role: { include: { permissions: { include: { permission: true } } } } } }, companyMembers: true },
    })
}

export async function addCompanyMember(organizationId: string, companyId: string, organizationMemberId: string) {
    const db = getPrismaClient()
    const [company, organizationMember] = await Promise.all([
      db.company.findFirst({ where: { id: companyId, organizationId }, select: { id: true } }),
      db.organizationMember.findFirst({ where: { id: organizationMemberId, organizationId, status: MembershipStatus.ACTIVE }, select: { id: true } }),
    ])
    if (!company || !organizationMember) throw notFound()
    try {
      return await db.companyMember.create({
        data: { organizationId, companyId, organizationMemberId, status: MembershipStatus.ACTIVE },
        include: { company: true, organizationMember: { include: { user: true, organization: true } }, roleAssignments: { include: { role: true } } },
      })
    } catch (error) {
      prismaError(error)
    }
}

export async function updateCompanyMemberStatus(organizationId: string, companyId: string, memberId: string, status: MembershipStatus) {
    const db = getPrismaClient()
    const member = await db.companyMember.findFirst({ where: { id: memberId, organizationId, companyId } })
    if (!member) throw notFound()
    return db.companyMember.update({
      where: { id: member.id },
      data: { status },
      include: { company: true, organizationMember: { include: { user: true, organization: true } }, roleAssignments: { include: { role: { include: { permissions: { include: { permission: true } } } } } } },
    })
}
