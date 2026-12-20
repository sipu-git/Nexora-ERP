export const membershipTypeDefs = /* GraphQL */ `
  enum MembershipStatus {
    INVITED
    ACTIVE
    SUSPENDED
    REMOVED
  }

  type Company {
    id: ID!
    organizationId: ID!
    code: String!
    name: String!
    slug: String!
    location: String
  }

  type OrganizationMember {
    id: ID!
    organizationId: ID!
    userId: ID!
    status: MembershipStatus!
    createdAt: String!
    updatedAt: String!
    user: UserProfile!
    organization: Organization!
    roles: [Role!]!
    companyMemberships: [CompanyMember!]!
  }

  type CompanyMember {
    id: ID!
    organizationId: ID!
    companyId: ID!
    organizationMemberId: ID!
    status: MembershipStatus!
    createdAt: String!
    company: Company!
    roles: [Role!]!
  }

  type PageInfo {
    hasNextPage: Boolean!
    endCursor: String
  }

  type OrganizationMemberPage {
    nodes: [OrganizationMember!]!
    pageInfo: PageInfo!
    totalCount: Int!
  }

  type CompanyMemberPage {
    nodes: [CompanyMember!]!
    pageInfo: PageInfo!
    totalCount: Int!
  }

  extend type Query {
    myCompanies(organizationId: ID!): [CompanyMember!]!
    organizationMembers(organizationId: ID!, status: MembershipStatus, first: Int = 25, after: String): OrganizationMemberPage!
    companyMembers(organizationId: ID!, companyId: ID!, status: MembershipStatus, first: Int = 25, after: String): CompanyMemberPage!
  }

  extend type Mutation {
    addExistingUserToOrganization(organizationId: ID!, userId: ID!): OrganizationMember!
    updateOrganizationMemberStatus(organizationId: ID!, memberId: ID!, status: MembershipStatus!): OrganizationMember!
    addCompanyMember(organizationId: ID!, companyId: ID!, organizationMemberId: ID!): CompanyMember!
    updateCompanyMemberStatus(organizationId: ID!, companyId: ID!, memberId: ID!, status: MembershipStatus!): CompanyMember!
  }
`
