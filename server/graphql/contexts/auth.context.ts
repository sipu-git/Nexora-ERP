import type { AuthIdentity } from '../../modules/core/authentication/auth.types.js'

export type AuthContext = {
  identity: AuthIdentity | null
}
