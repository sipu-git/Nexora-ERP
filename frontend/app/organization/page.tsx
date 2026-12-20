import type { Metadata } from 'next'
import { AuthGate } from '@/features/core/authentication/components/auth-gate'
import OrganizationFeaturePage from '@/features/core/organization/pages/organization-page'

export const metadata: Metadata = { title: 'Organization — Nexora ERP' }

export default function Page() {
  return <AuthGate><OrganizationFeaturePage /></AuthGate>
}
