'use client'

import { useMutation, useQuery } from '@apollo/client/react'
import {
  ASSIGN_COMPANY_ROLE_MUTATION,
  ASSIGN_ORGANIZATION_ROLE_MUTATION,
  CREATE_ROLE_MUTATION,
  DELETE_ROLE_MUTATION,
  MY_PERMISSIONS_QUERY,
  PERMISSION_CATALOG_QUERY,
  REVOKE_COMPANY_ROLE_MUTATION,
  REVOKE_ORGANIZATION_ROLE_MUTATION,
  ROLE_QUERY,
  ROLES_QUERY,
  SET_ROLE_PERMISSIONS_MUTATION,
  UPDATE_ROLE_MUTATION,
} from '../api/rbac.api'
import type { AccessScope, Permission, Role } from '../../authentication/types/auth.types'

type RolesResponse = { roles: Role[] }
type RoleResponse = { role: Role }
type PermissionCatalogResponse = { permissionCatalog: Permission[] }
type MyPermissionsResponse = { myPermissions: { organizationId: string; companyId: string | null; codes: string[] } }

export function useRoles(organizationId?: string, scope?: AccessScope) {
  return useQuery<RolesResponse>(ROLES_QUERY, {
    variables: { organizationId, scope },
    skip: !organizationId,
    fetchPolicy: 'cache-and-network',
  })
}

export function useRole(organizationId?: string, roleId?: string) {
  return useQuery<RoleResponse>(ROLE_QUERY, {
    variables: { organizationId, roleId },
    skip: !organizationId || !roleId,
  })
}

export function usePermissionCatalog(organizationId?: string, module?: string) {
  return useQuery<PermissionCatalogResponse>(PERMISSION_CATALOG_QUERY, {
    variables: { organizationId, module },
    skip: !organizationId,
  })
}

export function useMyPermissions(organizationId?: string, companyId?: string) {
  return useQuery<MyPermissionsResponse>(MY_PERMISSIONS_QUERY, {
    variables: { organizationId, companyId },
    skip: !organizationId,
  })
}

export function useRbacMutations(organizationId?: string) {
  const rolesRefetch = organizationId ? [{ query: ROLES_QUERY, variables: { organizationId } }] : []
  const [createRole, createState] = useMutation<{ createRole: Role }, { organizationId: string; input: { name: string; scope: AccessScope; permissionCodes?: string[] } }>(CREATE_ROLE_MUTATION, { refetchQueries: rolesRefetch, awaitRefetchQueries: true })
  const [updateRole, updateState] = useMutation<{ updateRole: Role }, { organizationId: string; roleId: string; input: { name: string } }>(UPDATE_ROLE_MUTATION, { refetchQueries: rolesRefetch, awaitRefetchQueries: true })
  const [deleteRole, deleteState] = useMutation(DELETE_ROLE_MUTATION, { refetchQueries: rolesRefetch, awaitRefetchQueries: true })
  const [setRolePermissions, permissionState] = useMutation(SET_ROLE_PERMISSIONS_MUTATION, { refetchQueries: rolesRefetch, awaitRefetchQueries: true })
  const [assignOrganizationRole, assignOrganizationState] = useMutation(ASSIGN_ORGANIZATION_ROLE_MUTATION, { refetchQueries: ['OrganizationMembers'], awaitRefetchQueries: true })
  const [revokeOrganizationRole, revokeOrganizationState] = useMutation(REVOKE_ORGANIZATION_ROLE_MUTATION, { refetchQueries: ['OrganizationMembers'], awaitRefetchQueries: true })
  const [assignCompanyRole, assignCompanyState] = useMutation(ASSIGN_COMPANY_ROLE_MUTATION, { refetchQueries: ['CompanyMembers'], awaitRefetchQueries: true })
  const [revokeCompanyRole, revokeCompanyState] = useMutation(REVOKE_COMPANY_ROLE_MUTATION, { refetchQueries: ['CompanyMembers'], awaitRefetchQueries: true })
  return {
    createRole,
    updateRole,
    deleteRole,
    setRolePermissions,
    assignOrganizationRole,
    revokeOrganizationRole,
    assignCompanyRole,
    revokeCompanyRole,
    loading: createState.loading || updateState.loading || deleteState.loading || permissionState.loading || assignOrganizationState.loading || revokeOrganizationState.loading || assignCompanyState.loading || revokeCompanyState.loading,
    error: createState.error ?? updateState.error ?? deleteState.error ?? permissionState.error ?? assignOrganizationState.error ?? revokeOrganizationState.error ?? assignCompanyState.error ?? revokeCompanyState.error,
  }
}
