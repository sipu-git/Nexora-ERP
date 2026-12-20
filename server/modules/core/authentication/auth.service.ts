import * as accessService from './services/access.service.js'
import * as identityService from './services/identity.service.js'
import * as membershipService from './services/membership.service.js'
import * as organizationService from './services/organization.service.js'

export const authService = {
  ...identityService,
  ...organizationService,
  ...membershipService,
  ...accessService,
}
