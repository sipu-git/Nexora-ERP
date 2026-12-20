'use client'

import { useMutation, useQuery } from '@apollo/client/react'
import {
  ADD_COMPANY_MEMBER_MUTATION,
  ADD_EXISTING_USER_TO_ORGANIZATION_MUTATION,
  COMPANY_MEMBERS_QUERY,
  CREATE_ORGANIZATION_MUTATION,
  ORGANIZATION_MEMBERS_QUERY,
  ORGANIZATION_QUERY,
  UPDATE_COMPANY_MEMBER_STATUS_MUTATION,
  UPDATE_ORGANIZATION_MEMBER_STATUS_MUTATION,
  UPDATE_ORGANIZATION_MUTATION,
} from '../api/organization.api'
import type { CompanyMember, CompanyMemberPage, MembershipStatus, Organization, OrganizationMember, OrganizationMemberPage, OrganizationStatus } from '../../authentication/types/auth.types'

type OrganizationResponse = { organization: Organization }
type MembersResponse = { organizationMembers: OrganizationMemberPage }
type CompanyMembersResponse = { companyMembers: CompanyMemberPage }

export function useOrganization(organizationId?: string) {
  return useQuery<OrganizationResponse>(ORGANIZATION_QUERY, {
    variables: { organizationId },
    skip: !organizationId,
  })
}

export function useOrganizationMembers(organizationId?: string, status?: MembershipStatus) {
  return useQuery<MembersResponse>(ORGANIZATION_MEMBERS_QUERY, {
    variables: { organizationId, status, first: 25 },
    skip: !organizationId,
    fetchPolicy: 'cache-and-network',
  })
}

export function useCompanyMembers(organizationId?: string, companyId?: string, status?: MembershipStatus) {
  return useQuery<CompanyMembersResponse>(COMPANY_MEMBERS_QUERY, {
    variables: { organizationId, companyId, status, first: 25 },
    skip: !organizationId || !companyId,
    fetchPolicy: 'cache-and-network',
  })
}

export function useOrganizationMutations(organizationId?: string) {
  const refetchQueries = organizationId ? [
    { query: ORGANIZATION_QUERY, variables: { organizationId } },
    { query: ORGANIZATION_MEMBERS_QUERY, variables: { organizationId, first: 25 } },
  ] : ['MyOrganizations']
  const [createOrganization, createState] = useMutation<{ createOrganization: Organization }, { input: { name: string; slug: string } }>(CREATE_ORGANIZATION_MUTATION, { refetchQueries, awaitRefetchQueries: true })
  const [updateOrganization, updateState] = useMutation<{ updateOrganization: Organization }, { organizationId: string; input: { name?: string; slug?: string; status?: OrganizationStatus } }>(UPDATE_ORGANIZATION_MUTATION, { refetchQueries, awaitRefetchQueries: true })
  const [addExistingUser, addExistingUserState] = useMutation<{ addExistingUserToOrganization: OrganizationMember }, { organizationId: string; userId: string }>(ADD_EXISTING_USER_TO_ORGANIZATION_MUTATION, { refetchQueries, awaitRefetchQueries: true })
  const [updateOrganizationMemberStatus, updateMemberState] = useMutation<{ updateOrganizationMemberStatus: OrganizationMember }, { organizationId: string; memberId: string; status: MembershipStatus }>(UPDATE_ORGANIZATION_MEMBER_STATUS_MUTATION, { refetchQueries, awaitRefetchQueries: true })
  const [addCompanyMember, addCompanyState] = useMutation<{ addCompanyMember: CompanyMember }, { organizationId: string; companyId: string; organizationMemberId: string }>(ADD_COMPANY_MEMBER_MUTATION, { refetchQueries, awaitRefetchQueries: true })
  const [updateCompanyMemberStatus, updateCompanyState] = useMutation<{ updateCompanyMemberStatus: CompanyMember }, { organizationId: string; companyId: string; memberId: string; status: MembershipStatus }>(UPDATE_COMPANY_MEMBER_STATUS_MUTATION, { refetchQueries, awaitRefetchQueries: true })
  return {
    createOrganization,
    updateOrganization: (variables: { organizationId: string; input: { name?: string; slug?: string; status?: OrganizationStatus } }) => updateOrganization({ variables }),
    addExistingUser: (variables: { organizationId: string; userId: string }) => addExistingUser({ variables }),
    updateOrganizationMemberStatus: (variables: { organizationId: string; memberId: string; status: MembershipStatus }) => updateOrganizationMemberStatus({ variables }),
    addCompanyMember: (variables: { organizationId: string; companyId: string; organizationMemberId: string }) => addCompanyMember({ variables }),
    updateCompanyMemberStatus: (variables: { organizationId: string; companyId: string; memberId: string; status: MembershipStatus }) => updateCompanyMemberStatus({ variables }),
    loading: createState.loading || updateState.loading || addExistingUserState.loading || updateMemberState.loading || addCompanyState.loading || updateCompanyState.loading,
    error: createState.error ?? updateState.error ?? addExistingUserState.error ?? updateMemberState.error ?? addCompanyState.error ?? updateCompanyState.error,
  }
}
