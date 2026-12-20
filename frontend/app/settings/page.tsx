import type { Metadata } from 'next'
import { SettingsFeaturePage } from '@/features/core/preferences/pages/settings-page'
import { AuthGate } from '@/features/core/authentication/components/auth-gate'

export const metadata: Metadata = { title: 'Settings — Nexora ERP' }

export default function SettingsPageRoute() {
  return <AuthGate><SettingsFeaturePage /></AuthGate>
}
