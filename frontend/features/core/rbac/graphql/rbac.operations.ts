import { gql } from '@apollo/client'

const ROLE_SELECTION = `
  id organizationId name scope createdAt updatedAt
  permissions { id code module description }
`

export const ROLES_QUERY = gql`
  query Roles($organizationId: ID!, $scope: AccessScope) {
    roles(organizationId: $organizationId, scope: $scope) { ${ROLE_SELECTION} }
  }
`

export const ROLE_QUERY = gql`
  query Role($organizationId: ID!, $roleId: ID!) {
    role(organizationId: $organizationId, roleId: $roleId) { ${ROLE_SELECTION} }
  }
`

export const PERMISSION_CATALOG_QUERY = gql`
  query PermissionCatalog($organizationId: ID!, $module: String) {
    permissionCatalog(organizationId: $organizationId, module: $module) { id code module description }
  }
`

export const MY_PERMISSIONS_QUERY = gql`
  query MyPermissions($organizationId: ID!, $companyId: ID) {
    myPermissions(organizationId: $organizationId, companyId: $companyId) { organizationId companyId codes }
  }
`

export const CREATE_ROLE_MUTATION = gql`
  mutation CreateRole($organizationId: ID!, $input: CreateRoleInput!) {
    createRole(organizationId: $organizationId, input: $input) { ${ROLE_SELECTION} }
  }
`

export const UPDATE_ROLE_MUTATION = gql`
  mutation UpdateRole($organizationId: ID!, $roleId: ID!, $input: UpdateRoleInput!) {
    updateRole(organizationId: $organizationId, roleId: $roleId, input: $input) { ${ROLE_SELECTION} }
  }
`

export const DELETE_ROLE_MUTATION = gql`
  mutation DeleteRole($organizationId: ID!, $roleId: ID!) {
    deleteRole(organizationId: $organizationId, roleId: $roleId)
  }
`

export const SET_ROLE_PERMISSIONS_MUTATION = gql`
  mutation SetRolePermissions($organizationId: ID!, $roleId: ID!, $permissionCodes: [String!]!) {
    setRolePermissions(organizationId: $organizationId, roleId: $roleId, permissionCodes: $permissionCodes) { ${ROLE_SELECTION} }
  }
`

export const ASSIGN_ORGANIZATION_ROLE_MUTATION = gql`
  mutation AssignOrganizationRole($organizationId: ID!, $organizationMemberId: ID!, $roleId: ID!) {
    assignOrganizationRole(organizationId: $organizationId, organizationMemberId: $organizationMemberId, roleId: $roleId) { id roles { id name scope } }
  }
`

export const REVOKE_ORGANIZATION_ROLE_MUTATION = gql`
  mutation RevokeOrganizationRole($organizationId: ID!, $organizationMemberId: ID!, $roleId: ID!) {
    revokeOrganizationRole(organizationId: $organizationId, organizationMemberId: $organizationMemberId, roleId: $roleId) { id roles { id name scope } }
  }
`

export const ASSIGN_COMPANY_ROLE_MUTATION = gql`
  mutation AssignCompanyRole($organizationId: ID!, $companyId: ID!, $companyMemberId: ID!, $roleId: ID!) {
    assignCompanyRole(organizationId: $organizationId, companyId: $companyId, companyMemberId: $companyMemberId, roleId: $roleId) { id roles { id name scope } }
  }
`

export const REVOKE_COMPANY_ROLE_MUTATION = gql`
  mutation RevokeCompanyRole($organizationId: ID!, $companyId: ID!, $companyMemberId: ID!, $roleId: ID!) {
    revokeCompanyRole(organizationId: $organizationId, companyId: $companyId, companyMemberId: $companyMemberId, roleId: $roleId) { id roles { id name scope } }
  }
`
