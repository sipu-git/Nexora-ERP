'use client'

import { useQuery } from '@apollo/client/react'
import { MY_COMPANIES_QUERY, MY_ORGANIZATIONS_QUERY } from '../graphql/authentication.operations'
import type { CompanyMember, OrganizationMember } from '../types/auth.types'

export function useMyOrganizations() {
  return useQuery<{ myOrganizations: OrganizationMember[] }>(MY_ORGANIZATIONS_QUERY, {
    fetchPolicy: 'cache-and-network',
  })
}

export function useMyCompanies(organizationId?: string) {
  return useQuery<{ myCompanies: CompanyMember[] }>(MY_COMPANIES_QUERY, {
    variables: { organizationId },
    skip: !organizationId,
    fetchPolicy: 'cache-and-network',
  })
}
