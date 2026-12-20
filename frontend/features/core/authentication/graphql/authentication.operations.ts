import { gql } from '@apollo/client'

export const ME_QUERY = gql`
  query Me {
    me {
      identity { id email }
      profile { id displayName avatarPath createdAt updatedAt }
      organizationMemberships {
        id organizationId userId status createdAt updatedAt
        organization { id name slug status createdAt updatedAt }
        roles { id name scope }
        companyMemberships { id companyId status company { id code name slug location } }
      }
    }
  }
`

export const MY_ORGANIZATIONS_QUERY = gql`
  query MyOrganizations {
    myOrganizations {
      id organizationId status createdAt
      organization { id name slug status createdAt updatedAt }
      roles { id name scope }
      companyMemberships { id companyId status company { id code name slug location } }
    }
  }
`

export const MY_COMPANIES_QUERY = gql`
  query MyCompanies($organizationId: ID!) {
    myCompanies(organizationId: $organizationId) {
      id organizationId companyId status createdAt
      company { id code name slug location }
      roles { id name scope }
    }
  }
`

export const UPDATE_MY_PROFILE_MUTATION = gql`
  mutation UpdateMyProfile($input: UpdateProfileInput!) {
    updateMyProfile(input: $input) { id displayName avatarPath createdAt updatedAt }
  }
`
