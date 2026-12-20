import {
  BriefcaseBusiness,
  Building2,
  CircleDollarSign,
  Factory,
  FolderKanban,
  LayoutDashboard,
  Package,
  TrendingUp,
  Users,
} from 'lucide-react'
import type { Module } from '@/features/app-shell/erp-types'

export type FeatureNavigationEntry = Module & {
  backendModule: string | null
  submodules: readonly string[]
}

export const featureNavigation: readonly FeatureNavigationEntry[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, backendModule: null, submodules: [] },
  {
    id: 'organization',
    label: 'Organization',
    icon: Building2,
    backendModule: 'core/organization',
    submodules: ['Directory', 'Companies', 'Business partners', 'Departments', 'Roles & access'],
  },
  {
    id: 'crm',
    label: 'Sales & CRM',
    icon: BriefcaseBusiness,
    backendModule: 'sales-distribution',
    submodules: ['Pipeline', 'Leads', 'Contacts', 'Quotations', 'Sales orders', 'Activities'],
  },
  {
    id: 'hrms',
    label: 'People & HR',
    icon: Users,
    backendModule: 'hcm-management',
    submodules: ['Employees', 'Onboarding', 'Attendance', 'Leave', 'Payroll', 'Recruitment'],
  },
  {
    id: 'work',
    label: 'Projects',
    icon: FolderKanban,
    backendModule: 'project-management',
    submodules: ['Projects', 'WBS elements', 'Activities', 'Timesheets', 'Budgets', 'Settlements'],
  },
  {
    id: 'finance',
    label: 'Finance',
    icon: CircleDollarSign,
    backendModule: 'finance-accounting',
    submodules: ['Chart of accounts', 'Journal entries', 'Accounts payable', 'Accounts receivable', 'Bank management'],
  },
  {
    id: 'controlling',
    label: 'Controlling',
    icon: TrendingUp,
    backendModule: 'management-controlling',
    submodules: ['Cost centers', 'Profit centers', 'Internal orders', 'Budgets', 'Cost allocation', 'Profitability'],
  },
  {
    id: 'procurement',
    label: 'Materials & Procurement',
    icon: Package,
    backendModule: 'material-management',
    submodules: ['Purchase requests', 'Purchase orders', 'Goods receipts', 'Materials', 'Reservations', 'Warehouses'],
  },
  {
    id: 'production',
    label: 'Production',
    icon: Factory,
    backendModule: 'production-planning',
    submodules: ['Bills of materials', 'Routings', 'Production orders', 'Confirmations'],
  },
]

export const navigationModules: Module[] = featureNavigation.map(
  ({ backendModule: _backendModule, submodules: _submodules, ...module }) => module,
)

export const navigationSubmodules: Record<string, string[]> = Object.fromEntries(
  featureNavigation.map(({ id, submodules }) => [id, [...submodules]]),
)
