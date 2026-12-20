import { z } from 'zod'

const uuid = z.uuid('Select a valid organization member and role.')
const roleName = z.string().trim().min(1, 'Role name is required.').max(100, 'Role name must be 100 characters or fewer.')

export const createRoleSchema = z.object({ name: roleName, scope: z.enum(['ORGANIZATION', 'COMPANY']) })
export const updateRoleSchema = z.object({ name: roleName })
export const roleAssignmentSchema = z.object({ organizationId: uuid, memberId: uuid, roleId: uuid })
export const permissionSelectionSchema = z.array(z.string().trim().min(1)).max(300, 'A role cannot have more than 300 permissions.')
