import type { Metadata } from 'next'
import { ErpShell } from '@/components/erp/erp-shell'

export const metadata: Metadata = { title: 'Profile — Nexora ERP' }

export default function ProfilePageRoute() {
  return <ErpShell initialView="profile" />
}
