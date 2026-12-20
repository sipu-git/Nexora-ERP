import { authService } from '../auth.service.js'
import type { AuthIdentity } from '../auth.types.js'
import { requireIdentity } from './controller-authz.js'

export const identityController = {
  authenticateRequest: (authorization?: string) => authService.verifyAuthorizationHeader(authorization),
  me: (identity: AuthIdentity | null) => authService.me(requireIdentity(identity)),
  updateMyProfile: (identity: AuthIdentity | null, input: { displayName?: string | null; avatarPath?: string | null }) => authService.updateProfile(requireIdentity(identity), input),
}
