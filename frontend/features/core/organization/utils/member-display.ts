import type { OrganizationMember } from '../types/organization.types'

export function memberDisplayName(member: OrganizationMember) {
  return member.user.displayName?.trim() || 'Unnamed user'
}
