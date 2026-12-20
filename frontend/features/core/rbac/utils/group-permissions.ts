import type { Permission } from '../types/rbac.types'

export function groupPermissionsByModule(permissions: Permission[]) {
  return permissions.reduce<Record<string, Permission[]>>((groups, permission) => {
    ;(groups[permission.module] ??= []).push(permission)
    return groups
  }, {})
}
