import type { Metadata } from 'next'
import { AuthGate } from '@/features/core/authentication/components/auth-gate'
import RbacFeaturePage from '@/features/core/rbac/pages/rbac-page'

export const metadata: Metadata = { title: 'Roles and permissions — Nexora ERP' }

export default function Page() {
  return <AuthGate><RbacFeaturePage /></AuthGate>
}
