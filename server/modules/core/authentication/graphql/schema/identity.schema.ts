export const identityTypeDefs = /* GraphQL */ `
  type AuthIdentity {
    id: ID!
    email: String
  }

  type UserProfile {
    id: ID!
    displayName: String
    avatarPath: String
    createdAt: String!
    updatedAt: String!
  }

  type Viewer {
    identity: AuthIdentity!
    profile: UserProfile!
    organizationMemberships: [OrganizationMember!]!
  }

  input UpdateProfileInput {
    displayName: String
    avatarPath: String
  }

  extend type Query {
    me: Viewer!
  }

  type Mutation {
    updateMyProfile(input: UpdateProfileInput!): UserProfile!
  }
`
