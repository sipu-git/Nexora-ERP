import { GraphQLError } from 'graphql'
import { z } from 'zod'

const idSchema = z.uuid({ error: 'A valid resource ID is required.' })
const textSchema = (label: string, max: number) => z.string().trim().min(1, `${label} is required.`).max(max, `${label} must be ${max} characters or fewer.`)
const slugSchema = z.string().trim().toLowerCase().min(1, 'Slug is required.').max(100, 'Slug must be 100 characters or fewer.').regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must contain lowercase letters, numbers, and single hyphens.')

export const uuidInputSchema = idSchema
export const createOrganizationInputSchema = z.object({ name: textSchema('Organization name', 160), slug: slugSchema })
export const updateOrganizationInputSchema = z.object({
  name: textSchema('Organization name', 160).optional().nullable(),
  slug: slugSchema.optional().nullable(),
}).refine((input) => input.name !== undefined || input.slug !== undefined, 'Provide at least one organization field to update.')

export const updateProfileInputSchema = z.object({
  displayName: z.string().trim().max(160, 'Display name must be 160 characters or fewer.').optional().nullable(),
  avatarPath: z.string().trim().max(2000, 'Avatar path must be 2000 characters or fewer.').optional().nullable(),
}).refine((input) => input.displayName !== undefined || input.avatarPath !== undefined, 'Provide at least one profile field to update.')

export const membershipStatusSchema = z.enum(['INVITED', 'ACTIVE', 'SUSPENDED', 'REMOVED'])
export const memberPageInputSchema = z.object({
  organizationId: idSchema,
  companyId: idSchema.optional(),
  status: membershipStatusSchema.optional().nullable(),
  first: z.number().int().min(1, 'Page size must be at least 1.').max(100, 'Page size must be 100 or fewer.').optional(),
  after: z.string().max(200).optional().nullable(),
})

export const accessScopeSchema = z.enum(['ORGANIZATION', 'COMPANY'])
export const createRoleInputSchema = z.object({
  name: textSchema('Role name', 100),
  scope: accessScopeSchema,
  permissionCodes: z.array(z.string().trim().min(1).max(160)).max(300).optional(),
})
export const updateRoleInputSchema = z.object({ name: textSchema('Role name', 100) })
export const permissionCodesInputSchema = z.array(z.string().trim().min(1).max(160)).max(300)

export function parseInput<Schema extends z.ZodType>(schema: Schema, value: unknown): z.infer<Schema> {
  const result = schema.safeParse(value)
  if (!result.success) {
    const message = result.error.issues
      .map((issue) => `${issue.path.length ? `${issue.path.join('.')}: ` : ''}${issue.message}`)
      .join('; ')
    throw new GraphQLError(message, { extensions: { code: 'BAD_USER_INPUT' } })
  }
  return result.data
}
