import { gql } from '@apollo/client'

export const ORGANIZATION_QUERY = gql`
  query Organization($organizationId: ID!) {
    organization(organizationId: $organizationId) { id name slug status createdAt updatedAt }
  }
`

export const ORGANIZATION_MEMBERS_QUERY = gql`
  query OrganizationMembers($organizationId: ID!, $status: MembershipStatus, $first: Int = 25, $after: String) {
    organizationMembers(organizationId: $organizationId, status: $status, first: $first, after: $after) {
      totalCount
      pageInfo { hasNextPage endCursor }
      nodes {
        id organizationId userId status createdAt updatedAt
        user { id displayName avatarPath createdAt updatedAt }
        organization { id name slug status createdAt updatedAt }
        roles { id name scope }
        companyMemberships { id companyId status company { id code name slug location } }
      }
    }
  }
`

export const COMPANY_MEMBERS_QUERY = gql`
  query CompanyMembers($organizationId: ID!, $companyId: ID!, $status: MembershipStatus, $first: Int = 25, $after: String) {
    companyMembers(organizationId: $organizationId, companyId: $companyId, status: $status, first: $first, after: $after) {
      totalCount
      pageInfo { hasNextPage endCursor }
      nodes {
        id organizationId companyId organizationMemberId status createdAt
        company { id code name slug location }
        roles { id name scope }
      }
    }
  }
`

export const CREATE_ORGANIZATION_MUTATION = gql`
  mutation CreateOrganization($input: CreateOrganizationInput!) {
    createOrganization(input: $input) { id name slug status createdAt updatedAt }
  }
`

export const UPDATE_ORGANIZATION_MUTATION = gql`
  mutation UpdateOrganization($organizationId: ID!, $input: UpdateOrganizationInput!) {
    updateOrganization(organizationId: $organizationId, input: $input) { id name slug status createdAt updatedAt }
  }
`

export const ADD_EXISTING_USER_TO_ORGANIZATION_MUTATION = gql`
  mutation AddExistingUserToOrganization($organizationId: ID!, $userId: ID!) {
    addExistingUserToOrganization(organizationId: $organizationId, userId: $userId) {
      id organizationId userId status createdAt updatedAt
      user { id displayName avatarPath createdAt updatedAt }
      organization { id name slug status createdAt updatedAt }
      roles { id name scope }
      companyMemberships { id companyId status }
    }
  }
`

export const UPDATE_ORGANIZATION_MEMBER_STATUS_MUTATION = gql`
  mutation UpdateOrganizationMemberStatus($organizationId: ID!, $memberId: ID!, $status: MembershipStatus!) {
    updateOrganizationMemberStatus(organizationId: $organizationId, memberId: $memberId, status: $status) {
      id organizationId userId status createdAt updatedAt
      user { id displayName avatarPath createdAt updatedAt }
      organization { id name slug status createdAt updatedAt }
      roles { id name scope }
      companyMemberships { id companyId status }
    }
  }
`

export const ADD_COMPANY_MEMBER_MUTATION = gql`
  mutation AddCompanyMember($organizationId: ID!, $companyId: ID!, $organizationMemberId: ID!) {
    addCompanyMember(organizationId: $organizationId, companyId: $companyId, organizationMemberId: $organizationMemberId) {
      id organizationId companyId organizationMemberId status createdAt
      company { id code name slug location }
      roles { id name scope }
    }
  }
`

export const UPDATE_COMPANY_MEMBER_STATUS_MUTATION = gql`
  mutation UpdateCompanyMemberStatus($organizationId: ID!, $companyId: ID!, $memberId: ID!, $status: MembershipStatus!) {
    updateCompanyMemberStatus(organizationId: $organizationId, companyId: $companyId, memberId: $memberId, status: $status) {
      id organizationId companyId organizationMemberId status createdAt
      company { id code name slug location }
      roles { id name scope }
    }
  }
`
