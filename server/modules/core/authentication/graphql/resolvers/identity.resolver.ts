import { identityController } from '../../controllers/identity.controller.js'
import type { AuthIdentity } from '../../auth.types.js'
import { parseInput, updateProfileInputSchema } from '../../validation/auth-input.schemas.js'

type Context = { identity: AuthIdentity | null }

export const identityResolvers = {
  Query: { me: (_: unknown, __: unknown, context: Context) => identityController.me(context.identity) },
  Mutation: {
    updateMyProfile: (_: unknown, args: { input: { displayName?: string | null; avatarPath?: string | null } }, context: Context) =>
      identityController.updateMyProfile(context.identity, parseInput(updateProfileInputSchema, args.input)),
  },
}
