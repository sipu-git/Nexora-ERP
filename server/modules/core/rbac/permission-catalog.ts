export type PermissionDefinition = {
  code: string
  module: string
  description: string
  organizationOnly?: boolean
}

const authPermissions: PermissionDefinition[] = [
  { code: 'auth.profile.read', module: 'auth', description: 'View a user profile.' },
  { code: 'auth.profile.update', module: 'auth', description: 'Update your own user profile.' },
  { code: 'auth.organizations.read', module: 'auth', description: 'View organization details.', organizationOnly: true },
  { code: 'auth.organizations.manage', module: 'auth', description: 'Update organization settings.', organizationOnly: true },
  { code: 'auth.members.read', module: 'auth', description: 'View organization and company memberships.', organizationOnly: true },
  { code: 'auth.members.manage', module: 'auth', description: 'Add and update organization memberships.', organizationOnly: true },
  { code: 'auth.companies.read', module: 'auth', description: 'View company memberships and details.', organizationOnly: true },
  { code: 'auth.companies.manage', module: 'auth', description: 'Add and update company memberships.', organizationOnly: true },
  { code: 'auth.roles.read', module: 'auth', description: 'View roles and their permissions.', organizationOnly: true },
  { code: 'auth.roles.manage', module: 'auth', description: 'Create and manage roles.', organizationOnly: true },
  { code: 'auth.roles.assign', module: 'auth', description: 'Assign and revoke roles.', organizationOnly: true },
  { code: 'auth.permissions.read', module: 'auth', description: 'View the permission catalog.', organizationOnly: true },
  { code: 'auth.permissions.grant', module: 'auth', description: 'Grant permissions to roles.', organizationOnly: true },
]

const businessModules = [
  'sales-distribution',
  'hcm',
  'project-management',
  'finance-accounting',
  'material-management',
  'production-planning',
  'management-controlling',
  'shared',
]

const businessActions = [
  ['read', 'View records.'],
  ['create', 'Create records.'],
  ['update', 'Update records.'],
  ['delete', 'Delete records.'],
  ['approve', 'Approve workflow items.'],
  ['export', 'Export records.'],
] as const

export const permissionCatalog: PermissionDefinition[] = [
  ...authPermissions,
  ...businessModules.flatMap((module) =>
    businessActions.map(([action, description]) => ({
      code: `${module}.records.${action}`,
      module,
      description: `${module}: ${description}`,
    })),
  ),
]

export const permissionDefinitions = new Map(permissionCatalog.map((item) => [item.code, item]))

export const ownerPermissionCodes = permissionCatalog.map((item) => item.code)
