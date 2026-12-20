import { organizationController } from '../../controllers/organization.controller.js'
import type { AuthIdentity } from '../../auth.types.js'
import { createOrganizationInputSchema, parseInput, updateOrganizationInputSchema, uuidInputSchema } from '../../validation/auth-input.schemas.js'

type Context = { identity: AuthIdentity | null }

export const organizationResolvers = {
  Query: {
    myOrganizations: (_: unknown, __: unknown, context: Context) => organizationController.myOrganizations(context.identity),
    organization: (_: unknown, args: { organizationId: string }, context: Context) => organizationController.get(context.identity, parseInput(uuidInputSchema, args.organizationId)),
  },
  Mutation: {
    createOrganization: (_: unknown, args: { input: { name: string; slug: string } }, context: Context) =>
      organizationController.create(context.identity, parseInput(createOrganizationInputSchema, args.input)),
    updateOrganization: (_: unknown, args: { organizationId: string; input: { name?: string | null; slug?: string | null; status?: never } }, context: Context) =>
      organizationController.update(context.identity, parseInput(uuidInputSchema, args.organizationId), parseInput(updateOrganizationInputSchema, args.input)),
  },
}
