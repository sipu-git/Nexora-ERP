export const organizationTypeDefs = /* GraphQL */ `
  enum OrganizationStatus {
    ACTIVE
    SUSPENDED
    CLOSED
  }

  type Organization {
    id: ID!
    name: String!
    slug: String!
    status: OrganizationStatus!
    createdAt: String!
    updatedAt: String!
  }

  input CreateOrganizationInput {
    name: String!
    slug: String!
  }

  input UpdateOrganizationInput {
    name: String
    slug: String
    status: OrganizationStatus
  }

  extend type Query {
    myOrganizations: [OrganizationMember!]!
    organization(organizationId: ID!): Organization!
  }

  extend type Mutation {
    createOrganization(input: CreateOrganizationInput!): Organization!
    updateOrganization(organizationId: ID!, input: UpdateOrganizationInput!): Organization!
  }
`
