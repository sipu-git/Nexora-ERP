export type MembershipStatus = 'INVITED' | 'ACTIVE' | 'SUSPENDED' | 'REMOVED'
export type AccessScope = 'ORGANIZATION' | 'COMPANY'
export type OrganizationStatus = 'ACTIVE' | 'SUSPENDED' | 'CLOSED'

export type AuthIdentity = { id: string; email: string | null }
export type UserProfile = {
  id: string
  displayName: string | null
  avatarPath: string | null
  createdAt: string
  updatedAt: string
}
export type Organization = {
  id: string
  name: string
  slug: string
  status: OrganizationStatus
  createdAt: string
  updatedAt: string
}
export type Company = {
  id: string
  organizationId: string
  code: string
  name: string
  slug: string
  location: string | null
}
export type Permission = { id: string; code: string; module: string; description: string | null }
export type Role = {
  id: string
  organizationId: string
  name: string
  scope: AccessScope
  permissions: Permission[]
  createdAt: string
  updatedAt: string
}
export type CompanyMember = {
  id: string
  organizationId: string
  companyId: string
  organizationMemberId: string
  status: MembershipStatus
  createdAt: string
  company: Company
  roles: Role[]
}
export type OrganizationMember = {
  id: string
  organizationId: string
  userId: string
  status: MembershipStatus
  createdAt: string
  updatedAt: string
  user: UserProfile
  organization: Organization
  roles: Role[]
  companyMemberships: CompanyMember[]
}
export type Viewer = { identity: AuthIdentity; profile: UserProfile; organizationMemberships: OrganizationMember[] }
export type PageInfo = { hasNextPage: boolean; endCursor: string | null }
export type OrganizationMemberPage = { nodes: OrganizationMember[]; pageInfo: PageInfo; totalCount: number }
export type CompanyMemberPage = { nodes: CompanyMember[]; pageInfo: PageInfo; totalCount: number }
