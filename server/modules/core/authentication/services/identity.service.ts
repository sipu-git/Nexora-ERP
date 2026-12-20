import { GraphQLError } from 'graphql'
import { MembershipStatus, OrganizationStatus } from '../../../../generated/prisma/enums.js'
import { badInput, validateText } from './auth-service.base.js'
import { getPrismaClient } from '../../../../shared/prisma/client.js'
import type { AuthIdentity } from '../auth.types.js'
const unauthenticated = () => new GraphQLError('A valid sign-in session is required.', { extensions: { code: 'UNAUTHENTICATED' } })
const unavailable = () => new GraphQLError('Authentication provider is temporarily unavailable.', { extensions: { code: 'SERVICE_UNAVAILABLE' } })
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export async function verifyAuthorizationHeader(authorization: string | undefined): Promise<AuthIdentity | null> {
    if (!authorization) return null
    const match = authorization.match(/^Bearer\s+(.+)$/i)
    if (!match) throw unauthenticated()

    const projectUrl = process.env.SUPABASE_URL
    const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY ?? process.env.SUPABASE_ANON_KEY
    if (!projectUrl || !publishableKey) {
      throw new GraphQLError('Authentication provider is not configured.', { extensions: { code: 'INTERNAL_SERVER_ERROR' } })
    }

    let response: Response
    try {
      response = await fetch(`${projectUrl.replace(/\/$/, '')}/auth/v1/user`, {
        headers: {
          apikey: publishableKey,
          authorization: `Bearer ${match[1]}`,
        },
        signal: AbortSignal.timeout(5000),
      })
    } catch {
      throw unavailable()
    }

    if (!response.ok) throw unauthenticated()
    let user: { id?: unknown; email?: unknown }
    try {
      user = await response.json() as { id?: unknown; email?: unknown }
    } catch {
      throw unavailable()
    }

    if (typeof user.id !== 'string' || !uuidPattern.test(user.id)) throw unauthenticated()
    return { id: user.id, email: typeof user.email === 'string' ? user.email : null }
}

export async function me(identity: AuthIdentity) {
    const db = getPrismaClient()
    const profile = await db.userProfile.upsert({
      where: { id: identity.id },
      create: { id: identity.id },
      update: {},
    })
    const organizationMemberships = await db.organizationMember.findMany({
      where: { userId: identity.id },
      include: {
        organization: true,
        roleAssignments: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
        companyMembers: {
          include: {
            company: true,
            roleAssignments: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    })
    return { identity, profile, organizationMemberships }
}

export async function updateProfile(identity: AuthIdentity, input: { displayName?: string | null; avatarPath?: string | null }) {
    const db = getPrismaClient()
    const displayName = input.displayName == null ? null : validateText(input.displayName, 'Display name', 160)
    const avatarPath = input.avatarPath?.trim() || null
    if (avatarPath && avatarPath.length > 2000) throw badInput('Avatar path is too long.')
    return db.userProfile.upsert({
      where: { id: identity.id },
      create: { id: identity.id, displayName, avatarPath },
      update: { displayName, avatarPath },
    })
}
