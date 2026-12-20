export const accessTypeDefs = /* GraphQL */ `
  enum AccessScope {
    ORGANIZATION
    COMPANY
  }

  type Permission {
    id: ID!
    code: String!
    module: String!
    description: String
  }

  type Role {
    id: ID!
    organizationId: ID!
    name: String!
    scope: AccessScope!
    permissions: [Permission!]!
    createdAt: String!
    updatedAt: String!
  }

  type PermissionSet {
    organizationId: ID!
    companyId: ID
    codes: [String!]!
  }

  input CreateRoleInput {
    name: String!
    scope: AccessScope!
    permissionCodes: [String!]
  }

  input UpdateRoleInput {
    name: String!
  }

  extend type Query {
    roles(organizationId: ID!, scope: AccessScope): [Role!]!
    role(organizationId: ID!, roleId: ID!): Role!
    permissionCatalog(organizationId: ID!, module: String): [Permission!]!
    myPermissions(organizationId: ID!, companyId: ID): PermissionSet!
  }

  extend type Mutation {
    createRole(organizationId: ID!, input: CreateRoleInput!): Role!
    updateRole(organizationId: ID!, roleId: ID!, input: UpdateRoleInput!): Role!
    deleteRole(organizationId: ID!, roleId: ID!): Boolean!
    setRolePermissions(organizationId: ID!, roleId: ID!, permissionCodes: [String!]!): Role!
    assignOrganizationRole(organizationId: ID!, organizationMemberId: ID!, roleId: ID!): OrganizationMember!
    revokeOrganizationRole(organizationId: ID!, organizationMemberId: ID!, roleId: ID!): OrganizationMember!
    assignCompanyRole(organizationId: ID!, companyId: ID!, companyMemberId: ID!, roleId: ID!): CompanyMember!
    revokeCompanyRole(organizationId: ID!, companyId: ID!, companyMemberId: ID!, roleId: ID!): CompanyMember!
  }
`
