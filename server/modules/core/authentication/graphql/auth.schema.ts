import { accessTypeDefs } from './schema/access.schema.js'
import { identityTypeDefs } from './schema/identity.schema.js'
import { membershipTypeDefs } from './schema/membership.schema.js'
import { organizationTypeDefs } from './schema/organization.schema.js'

export const authTypeDefs = [identityTypeDefs, organizationTypeDefs, membershipTypeDefs, accessTypeDefs]
