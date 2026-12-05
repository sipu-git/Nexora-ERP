import type { Metadata } from 'next'
import { ErpShell } from '@/components/erp/erp-shell'

export const metadata: Metadata = { title: 'Settings — Nexora ERP' }

export default function SettingsPageRoute() {
  return <ErpShell initialView="settings" />
}
