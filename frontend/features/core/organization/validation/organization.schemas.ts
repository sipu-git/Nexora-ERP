import { z } from 'zod'

const uuid = z.uuid('Enter a valid ID.')
const organizationName = z.string().trim().min(1, 'Organization name is required.').max(160, 'Organization name must be 160 characters or fewer.')
const organizationSlug = z.string().trim().toLowerCase().min(1, 'Organization slug is required.').max(100, 'Organization slug must be 100 characters or fewer.').regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers, and single hyphens for the slug.')

export const organizationFormSchema = z.object({ name: organizationName, slug: organizationSlug })
export const existingUserMembershipSchema = z.object({ organizationId: uuid, userId: uuid })
export const companyMembershipSchema = z.object({ organizationId: uuid, companyId: uuid, organizationMemberId: uuid })
