import type { Metadata } from 'next'
import { AuthenticationProfilePage } from '@/features/core/authentication/pages/profile-page'
import { AuthGate } from '@/features/core/authentication/components/auth-gate'

export const metadata: Metadata = { title: 'Profile — Nexora ERP' }

export default function ProfilePageRoute() {
  return <AuthGate><AuthenticationProfilePage /></AuthGate>
}
