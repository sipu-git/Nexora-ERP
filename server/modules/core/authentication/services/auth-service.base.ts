import { GraphQLError } from 'graphql'
import { z } from 'zod'
import { AccessScope, MembershipStatus } from '../../../../generated/prisma/enums.js'
import { getPrismaClient } from '../../../../shared/prisma/client.js'

export const badInput = (message: string) => new GraphQLError(message, { extensions: { code: 'BAD_USER_INPUT' } })
export const notFound = () => new GraphQLError('The requested resource was not found.', { extensions: { code: 'NOT_FOUND' } })
export const conflict = (message: string) => new GraphQLError(message, { extensions: { code: 'CONFLICT' } })

export function validateText(value: string, label: string, maxLength: number) {
  const result = z.string().trim().min(1, `${label} is required.`).max(maxLength, `${label} must be ${maxLength} characters or fewer.`).safeParse(value)
  if (!result.success) throw badInput(result.error.issues[0]?.message ?? `${label} is invalid.`)
  return result.data
}

export function validateSlug(value: string) {
  const result = z.string().trim().toLowerCase().min(1, 'Slug is required.').max(100, 'Slug must be 100 characters or fewer.')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must contain lowercase letters, numbers, and single hyphens.')
    .safeParse(value)
  if (!result.success) throw badInput(result.error.issues[0]?.message ?? 'Slug is invalid.')
  return result.data
}

export function prismaError(error: unknown): never {
  const code = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : ''
  if (code === 'P2002') throw conflict('A record with these values already exists.')
  if (code === 'P2003' || code === 'P2025') throw notFound()
  throw error
}

export function pageSize(first: number) {
  const result = z.number().int().min(1, 'Page size must be between 1 and 100.').max(100, 'Page size must be between 1 and 100.').safeParse(first)
  if (!result.success) throw badInput(result.error.issues[0]?.message ?? 'Page size is invalid.')
  return result.data
}

export async function findOrganizationMember(organizationId: string, memberId: string) {
  const db = getPrismaClient()
  const member = await db.organizationMember.findFirst({
    where: { id: memberId, organizationId },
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
  })
  if (!member) throw notFound()
  return member
}

export async function findCompanyMember(organizationId: string, companyId: string, memberId: string) {
  const db = getPrismaClient()
  const member = await db.companyMember.findFirst({
    where: { id: memberId, organizationId, companyId },
    include: {
      company: true,
      organizationMember: { include: { user: true, organization: true } },
      roleAssignments: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
    },
  })
  if (!member) throw notFound()
  return member
}

export async function ensureAnotherOrganizationAdmin(organizationId: string, memberId: string) {
  const db = getPrismaClient()
  const hasAdminRole = await db.organizationRoleAssignment.findFirst({
    where: {
      organizationId,
      organizationMemberId: memberId,
      role: { permissions: { some: { permission: { code: 'auth.roles.manage' } } } },
    },
    select: { id: true },
  })
  if (!hasAdminRole) return
  const otherAdminCount = await db.organizationRoleAssignment.count({
    where: {
      organizationId,
      organizationMemberId: { not: memberId },
      member: { status: MembershipStatus.ACTIVE },
      role: { scope: AccessScope.ORGANIZATION, permissions: { some: { permission: { code: 'auth.roles.manage' } } } },
    },
  })
  if (otherAdminCount === 0) throw badInput('Keep at least one active organization administrator.')
}
