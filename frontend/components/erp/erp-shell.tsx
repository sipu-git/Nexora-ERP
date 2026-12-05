'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAppDispatch, useAppSelector } from '@/lib/hooks'
import { setColorMode } from '@/lib/theme-slice'
import { ModuleWorkflow } from './module-workflow'
import { ApprovalDetail, type ApprovalRecord } from './approval-detail'
import { RecordDialog, type ErpRecord, type RecordDialogMode } from './record-dialog'
import { SettingsPage } from './settings-page'
import { ProfilePage } from './profile-page'
import type { Module } from './erp-types'
import {Activity, ArrowDownLeft, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, BriefcaseBusiness,
  Building2, CalendarDays, Check, ChevronDown, CircleDollarSign, Clock3, Command, CreditCard,
  FileText, Filter, FolderKanban, Globe2, LayoutDashboard, ListChecks, LogOut, Menu, Moon, MoreHorizontal, PanelLeftClose, PanelLeftOpen,
  Package, Plus, Search, Settings2, ShieldCheck, ShoppingCart, Sparkles, Sun, Users, X,
} from 'lucide-react'

const modules: Module[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'organization', label: 'Organization', icon: Building2 },
  { id: 'crm', label: 'CRM', icon: BriefcaseBusiness },
  { id: 'hrms', label: 'People & HR', icon: Users },
  { id: 'work', label: 'Work management', icon: FolderKanban },
  { id: 'finance', label: 'Finance', icon: CircleDollarSign },
  { id: 'procurement', label: 'Procurement', icon: Package },
]
const submodules: Record<string, string[]> = {
  organization: ['Directory', 'Branches', 'Departments', 'Roles & access'],
  crm: ['Pipeline', 'Leads', 'Customers', 'Quotations', 'Contracts', 'Support'],
  hrms: ['People', 'Onboarding', 'Attendance', 'Leave', 'Payroll', 'Recruitment'],
  work: ['Projects', 'My tasks', 'Board', 'Milestones', 'Timesheets', 'Budgets'],
  finance: ['Overview', 'Invoices', 'Expenses', 'Accounts payable', 'Accounts receivable', 'Reports'],
  procurement: ['Overview', 'Purchase requests', 'Purchase orders', 'Vendors', 'Products', 'Warehouses'],
}
const records: Record<string, Omit<ErpRecord, 'id'>[]> = {
  crm: [
    { name: 'Aperture Labs', detail: 'Enterprise · Priya Sharma', amount: '$84,500', status: 'Negotiation', initials: 'AL', tone: 'lavender' },
    { name: 'Northstar Health', detail: 'Expansion · Marcus Lee', amount: '$62,000', status: 'Proposal', initials: 'NH', tone: 'mint' },
    { name: 'Meridian Studio', detail: 'New business · Jamie Chen', amount: '$38,400', status: 'Qualified', initials: 'MS', tone: 'peach' },
    { name: 'Verde Financial', detail: 'Enterprise · Alex Morgan', amount: '$26,800', status: 'Discovery', initials: 'VF', tone: 'blue' },
  ],
  hrms: [
    { name: 'Olivia Rhye', detail: 'Product design · Design', amount: 'Full-time', status: 'Active', initials: 'OR', tone: 'lavender' },
    { name: 'Phoenix Baker', detail: 'Engineering · Product', amount: 'Full-time', status: 'Onboarding', initials: 'PB', tone: 'mint' },
    { name: 'Lana Steiner', detail: 'Sales · Revenue', amount: 'Full-time', status: 'Active', initials: 'LS', tone: 'peach' },
    { name: 'Demi Wilkinson', detail: 'Finance · Operations', amount: 'Contract', status: 'On leave', initials: 'DW', tone: 'blue' },
  ],
  work: [
    { name: 'Website redesign', detail: 'Product · 8 contributors', amount: '72%', status: 'On track', initials: 'WR', tone: 'lavender' },
    { name: 'Q4 launch campaign', detail: 'Marketing · 5 contributors', amount: '48%', status: 'In progress', initials: 'QL', tone: 'mint' },
    { name: 'Mobile app v2', detail: 'Engineering · 12 contributors', amount: '31%', status: 'At risk', initials: 'MA', tone: 'peach' },
    { name: 'Customer research', detail: 'Design · 4 contributors', amount: '90%', status: 'On track', initials: 'CR', tone: 'blue' },
  ],
  finance: [
    { name: 'INV-2024-084', detail: 'Aperture Labs · Oct 24', amount: '$18,400', status: 'Overdue', initials: 'AL', tone: 'lavender' },
    { name: 'INV-2024-083', detail: 'Northstar Health · Oct 22', amount: '$12,600', status: 'Pending', initials: 'NH', tone: 'mint' },
    { name: 'INV-2024-082', detail: 'Meridian Studio · Oct 20', amount: '$8,200', status: 'Paid', initials: 'MS', tone: 'peach' },
    { name: 'INV-2024-081', detail: 'Verde Financial · Oct 18', amount: '$6,750', status: 'Paid', initials: 'VF', tone: 'blue' },
  ],
  procurement: [
    { name: 'PO-2024-126', detail: 'Acme Office Supply · 12 items', amount: '$4,280', status: 'Awaiting approval', initials: 'AO', tone: 'lavender' },
    { name: 'PO-2024-125', detail: 'Vertex Technology · 3 items', amount: '$12,600', status: 'Ordered', initials: 'VT', tone: 'mint' },
    { name: 'PO-2024-124', detail: 'Greenleaf Goods · 8 items', amount: '$2,840', status: 'Received', initials: 'GG', tone: 'peach' },
    { name: 'PO-2024-123', detail: 'Pacific Paper Co. · 6 items', amount: '$1,960', status: 'In review', initials: 'PP', tone: 'blue' },
  ],
  organization: [
    { name: 'Headquarters', detail: 'San Francisco · United States', amount: '248 people', status: 'Active', initials: 'HQ', tone: 'lavender' },
    { name: 'London office', detail: 'London · United Kingdom', amount: '86 people', status: 'Active', initials: 'LO', tone: 'mint' },
    { name: 'Singapore branch', detail: 'Singapore · Singapore', amount: '42 people', status: 'Active', initials: 'SG', tone: 'peach' },
    { name: 'Berlin studio', detail: 'Berlin · Germany', amount: '31 people', status: 'Planning', initials: 'BS', tone: 'blue' },
  ],
}
const approvalsSeed: ApprovalRecord[] = [
  { title: 'Purchase order approval', detail: 'PO-2024-126 · Acme Office Supply', amount: '$4,280', type: 'Procurement', initials: 'AO', color: 'violet', requestId: 'PO-2024-126', requester: 'Lana Miller', department: 'Operations', submittedAt: 'Oct 21, 2024', dueDate: 'Oct 23, 2024', purpose: 'Restock the San Francisco office ahead of the new team onboarding cohort.', lines: [{ item: 'Ergonomic task chairs', detail: 'Acme Office Supply · Model A12', quantity: '6 units', unitPrice: '$400.00', total: '$2,400.00' }, { item: 'Adjustable monitor arms', detail: 'Acme Office Supply · Dual mount', quantity: '6 units', unitPrice: '$180.00', total: '$1,080.00' }, { item: 'Office supplies bundle', detail: 'Acme Office Supply · Paper, folders, and markers', quantity: '1 bundle', unitPrice: '$800.00', total: '$800.00' }] },
  { title: 'Leave request', detail: 'Olivia Rhye · 3 days', amount: 'Oct 28 – 30', type: 'People', initials: 'OR', color: 'green', requestId: 'LV-2024-038', requester: 'Olivia Rhye', department: 'Product design', submittedAt: 'Oct 20, 2024', dueDate: 'Oct 24, 2024', purpose: 'Annual leave request for a short break. Project coverage has been confirmed with the design team.', lines: [{ item: 'Annual leave', detail: 'Oct 28–30 · Three working days', quantity: '3 days', unitPrice: '—', total: '3 days' }] },
  { title: 'Expense reimbursement', detail: 'Phoenix Baker · Client travel', amount: '$860', type: 'Finance', initials: 'PB', color: 'orange', requestId: 'EX-2024-112', requester: 'Phoenix Baker', department: 'Engineering', submittedAt: 'Oct 19, 2024', dueDate: 'Oct 25, 2024', purpose: 'Client workshop travel for the Northstar Health implementation kickoff in New York.', lines: [{ item: 'Airfare', detail: 'SFO–JFK round trip · Oct 16–18', quantity: '1 trip', unitPrice: '$520.00', total: '$520.00' }, { item: 'Hotel', detail: 'Two nights · Midtown Manhattan', quantity: '2 nights', unitPrice: '$130.00', total: '$260.00' }, { item: 'Ground transport', detail: 'Airport and client-site transfers', quantity: '4 rides', unitPrice: '$20.00', total: '$80.00' }] },
]
type RecordDialogState = { mode: RecordDialogMode; moduleId: string; record: ErpRecord | null; moduleChooser?: boolean }

const metrics = [
  { label: 'Total revenue', value: '$482,600', change: '+12.8%', icon: CircleDollarSign, tint: 'metric-violet', series: [24, 37, 29, 52, 40, 62, 48, 67, 54, 82, 65, 93] },
  { label: 'Active customers', value: '1,284', change: '+8.2%', icon: Users, tint: 'metric-green', series: [31, 24, 43, 37, 54, 42, 66, 49, 60, 72, 64, 86] },
  { label: 'Open opportunities', value: '86', change: '+4.6%', icon: BriefcaseBusiness, tint: 'metric-blue', series: [20, 42, 31, 55, 43, 60, 51, 72, 57, 65, 74, 89] },
  { label: 'Team utilization', value: '78.4%', change: '+2.1%', icon: Activity, tint: 'metric-amber', series: [38, 49, 40, 56, 49, 68, 57, 70, 64, 79, 71, 84] },
]

type ErpShellView = 'workspace' | 'settings' | 'profile'

type ErpShellProps = { initialView?: ErpShellView; initialModule?: string; initialSubmodule?: string }

export function ErpShell({ initialView = 'workspace', initialModule = 'overview', initialSubmodule = '' }: ErpShellProps) {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { mode } = useAppSelector((state) => state.theme)
  const safeInitialModule = modules.some((item) => item.id === initialModule) ? initialModule : 'overview'
  const safeInitialSubmodule = (submodules[safeInitialModule] ?? []).includes(initialSubmodule) ? initialSubmodule : ''
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeModule, setActiveModule] = useState(safeInitialModule)
  const [activeSubmodule, setActiveSubmodule] = useState(safeInitialSubmodule)
  const [role, setRole] = useState('Admin')
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [noticeOpen, setNoticeOpen] = useState(false)
  const [approvals, setApprovals] = useState(approvalsSeed)
  const [selectedApproval, setSelectedApproval] = useState<ApprovalRecord | null>(null)
  const [recordData, setRecordData] = useState<Record<string, ErpRecord[]>>(() => Object.fromEntries(Object.entries(records).map(([moduleId, rows]) => [moduleId, rows.map((row, index) => ({ ...row, id: `${moduleId}-${index + 1}` }))])))
  const [recordDialog, setRecordDialog] = useState<RecordDialogState | null>(null)
  const [period, setPeriod] = useState('This month')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [expandedModule, setExpandedModule] = useState<string | null>(submodules[safeInitialModule]?.length ? safeInitialModule : null)
  const toggleSidebar = () => {
    if (window.matchMedia('(max-width: 680px)').matches) {
      setMobileOpen((isOpen) => !isOpen)
      setSidebarCollapsed(false)
      return
    }
    setSidebarCollapsed((isCollapsed) => !isCollapsed)
  }
  const visibleModules = role === 'Employee' ? modules.filter((item) => ['overview', 'hrms', 'work'].includes(item.id)) : role === 'Manager' ? modules.filter((item) => ['overview', 'organization', 'crm', 'hrms', 'work', 'procurement'].includes(item.id)) : modules
  const active = modules.find((item) => item.id === activeModule) ?? modules[0]
  const currentSubs = submodules[activeModule] ?? []
  const baseRows = recordData[activeModule] ?? []
  const rows = useMemo(() => baseRows.filter((row) => `${row.name} ${row.detail} ${row.status}`.toLowerCase().includes(query.toLowerCase())), [baseRows, query])
  const switchModule = (id: string) => { if (initialView !== 'workspace') router.push(`/?module=${encodeURIComponent(id)}`); setActiveModule(id); setActiveSubmodule(''); setExpandedModule(submodules[id]?.length ? id : null); setQuery(''); setMobileOpen(false) }
  const navigateToModule = (id: string, submodule: string) => { const allowed = role === 'Admin' ? modules.map((item) => item.id) : role === 'Manager' ? ['overview', 'organization', 'crm', 'hrms', 'work', 'procurement'] : ['overview', 'hrms', 'work']; if (!allowed.includes(id)) return; if (initialView !== 'workspace') router.push(`/?module=${encodeURIComponent(id)}&submodule=${encodeURIComponent(submodule)}`); setActiveModule(id); setActiveSubmodule(submodule); setExpandedModule(submodules[id]?.length ? id : null); setQuery(''); setMobileOpen(false) }
  const openCreate = (moduleId: string) => { const initialModule = moduleId === 'overview' ? visibleModules.find((item) => item.id !== 'overview')?.id ?? 'crm' : moduleId; setRecordDialog({ mode: 'create', moduleId: initialModule, record: null, moduleChooser: moduleId === 'overview' }) }
  const openEdit = (moduleId: string, record: ErpRecord) => setRecordDialog({ mode: 'edit', moduleId, record })
  const requestDelete = (moduleId: string, record: ErpRecord) => setRecordDialog({ mode: 'delete', moduleId, record })
  const saveRecord = (moduleId: string, record: ErpRecord) => { setRecordData((current) => { const existing = current[moduleId] ?? []; const isUpdate = existing.some((item) => item.id === record.id); return { ...current, [moduleId]: isUpdate ? existing.map((item) => item.id === record.id ? record : item) : [record, ...existing] } }); setRecordDialog(null) }
  const deleteRecord = (moduleId: string, recordId: string) => { setRecordData((current) => ({ ...current, [moduleId]: (current[moduleId] ?? []).filter((item) => item.id !== recordId) })); setRecordDialog(null) }
  const title = activeModule === 'overview' ? 'Good morning, Alex' : activeSubmodule || active.label
  const sectionTitle = activeModule === 'overview' ? 'Recent opportunities' : activeModule === 'crm' ? activeSubmodule || 'Sales pipeline' : activeModule === 'hrms' ? activeSubmodule || 'Team directory' : activeModule === 'work' ? activeSubmodule || 'Active projects' : activeModule === 'finance' ? activeSubmodule || 'Recent invoices' : activeModule === 'procurement' ? activeSubmodule || 'Purchase orders' : activeSubmodule || 'Organization directory'
  const onOverview = activeModule === 'overview'

  return (
    <div className={`erp-app ${sidebarCollapsed ? 'sidebar-is-collapsed' : ''}`}>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''} ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="brand-row"><div className="brand-mark"><span /><span /><span /><span /></div><span className="brand-name">nexora</span><span className="brand-edition">ERP</span><button className="sidebar-collapse" aria-label="Close sidebar" onClick={() => setMobileOpen(false)}><X size={17} /></button></div>
        <button className="workspace-switch"><div className="workspace-logo">N</div><span className="workspace-copy"><b>Northstar Group</b><small>Enterprise workspace</small></span><ChevronDown size={15} /></button>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="main-nav" aria-label="Management modules">
          {visibleModules.map((item) => {
            const Icon = item.icon
            const childModules = submodules[item.id] ?? []
            const isExpanded = expandedModule === item.id && childModules.length > 0
            return <div className="nav-group" key={item.id}>
              <div className={`nav-group-header ${initialView === 'workspace' && activeModule === item.id ? 'nav-group-header-active' : ''}`}>
                <button className={`nav-item ${initialView === 'workspace' && activeModule === item.id ? 'nav-active' : ''}`} aria-label={sidebarCollapsed ? item.label : undefined} onClick={() => switchModule(item.id)}><Icon size={17} strokeWidth={1.8} /><span>{item.label}</span>{item.id === 'overview' && <span className="nav-live" />}</button>
                {childModules.length > 0 && <button type="button" className={`nav-expand ${isExpanded ? 'nav-expand-open' : ''}`} aria-label={`Toggle ${item.label} submodules`} aria-expanded={isExpanded} aria-controls={`subnav-${item.id}`} onClick={() => setExpandedModule((current) => current === item.id ? null : item.id)}><ChevronDown size={14} /></button>}
              </div>
              {childModules.length > 0 && <div className="subnav-wrap" id={`subnav-${item.id}`} aria-label={`${item.label} submodules`} hidden={!isExpanded}>
                {childModules.map((submodule, index) => <button key={submodule} onClick={() => { if (initialView !== 'workspace') router.push(`/?module=${encodeURIComponent(item.id)}&submodule=${encodeURIComponent(submodule)}`); setActiveModule(item.id); setActiveSubmodule(submodule); setQuery(''); setMobileOpen(false); setExpandedModule(item.id) }} className={`subnav-item ${initialView === 'workspace' && (activeSubmodule === submodule || (!activeSubmodule && index === 0)) ? 'subnav-active' : ''}`}>{submodule}{submodule === 'Purchase requests' && <span className="subnav-count">3</span>}</button>)}
              </div>}
            </div>
          })}
        </nav>
        <div className="sidebar-bottom"><div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={15} /></div><div><b>Need a hand?</b><span>Explore the Nexora guide</span></div><ArrowRight size={14} /></div><button type="button" className={`nav-item utility-item ${initialView === 'settings' ? 'nav-active' : ''}`} onClick={() => router.push('/settings')} aria-label="Open Settings"><Settings2 size={17} /><span>Settings</span></button><button type="button" className={`user-profile ${initialView === 'profile' ? 'profile-route-active' : ''}`} aria-label="Open Alex Morgan profile" onClick={() => router.push('/profile')}><div className="avatar avatar-alex">AM</div><span className="profile-copy"><b>Alex Morgan</b><small>alex@northstar.co</small></span><span className="profile-more"><MoreHorizontal size={18} /></span></button></div>
      </aside>

      <main className="main-area">
        <header className="topbar"><div className="breadcrumbs"><button type="button" className="sidebar-toggle" aria-label="Toggle sidebar" onClick={toggleSidebar}><span className="desktop-sidebar-icon">{sidebarCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}</span><span className="mobile-sidebar-icon">{mobileOpen ? <X size={18} /> : <Menu size={18} />}</span></button><span>Northstar Group</span><span className="crumb-slash">/</span><b>{initialView === 'workspace' ? active.label : initialView === 'settings' ? 'Settings' : 'Profile'}</b>{initialView === 'workspace' && activeSubmodule && <><span className="crumb-slash">/</span><b>{activeSubmodule}</b></>}</div><div className="top-actions"><button className="search-trigger" onClick={() => setSearchOpen(true)}><Search size={15} /><span>Search anything...</span><kbd><Command size={11} /> K</kbd></button><div className="top-divider" /><div className="role-picker"><ShieldCheck size={14} /><select aria-label="Change role preview" value={role} onChange={(event) => { const nextRole = event.target.value; setRole(nextRole); const allowed = nextRole === 'Employee' ? ['overview', 'hrms', 'work'] : nextRole === 'Manager' ? ['overview', 'organization', 'crm', 'hrms', 'work', 'procurement'] : modules.map((item) => item.id); if (!allowed.includes(activeModule)) switchModule('overview'); if (expandedModule && !allowed.includes(expandedModule)) setExpandedModule(null) }}><option>Admin</option><option>Manager</option><option>Employee</option></select><ChevronDown size={13} /></div><button type="button" className="icon-button theme-mode-toggle" onClick={() => dispatch(setColorMode(mode === 'light' ? 'dark' : 'light'))} aria-label={mode === 'light' ? 'Switch to dark theme' : 'Switch to light theme'} title={mode === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}>{mode === 'light' ? <Moon size={17} /> : <Sun size={17} />}</button><button className={`icon-button notification-button ${noticeOpen ? 'icon-selected' : ''}`} onClick={() => setNoticeOpen(!noticeOpen)} aria-label="Notifications"><Bell size={17} /><i /></button><div className="avatar avatar-alex top-avatar">AM</div></div></header>
        {noticeOpen && <div className="notification-popover"><div className="popover-heading"><b>Notifications</b><span>3 new</span></div><p><span className="notif-dot violet-dot" />PO-2024-126 needs your approval <small>12 min ago</small></p><p><span className="notif-dot green-dot" />Aperture Labs moved to negotiation <small>1 hr ago</small></p><p><span className="notif-dot blue-dot" />Olivia submitted a leave request <small>2 hrs ago</small></p><button onClick={() => setNoticeOpen(false)}>View all notifications <ArrowRight size={13} /></button></div>}
        <div className="page-content">
          {initialView === 'settings' ? <SettingsPage onOpenProfile={() => router.push('/profile')} /> : initialView === 'profile' ? <ProfilePage onBack={() => router.push('/settings')} /> : selectedApproval ? <ApprovalDetail approval={selectedApproval} onBack={() => setSelectedApproval(null)} onResolve={(title) => setApprovals((current) => current.filter((item) => item.title !== title))} /> : <>
          <div className="page-heading"><div><div className="eyebrow"><span className="eyebrow-dot" />MONDAY, OCTOBER 21, 2024</div><h1>{title}<span className="heading-period">{onOverview ? '.' : ''}</span></h1><p>{onOverview ? 'Here’s what’s happening across your organization today.' : `${active.label} workspace · ${activeSubmodule || currentSubs[0] || 'All activity'} and more.`}</p></div><div className="heading-actions"><button className="button-secondary" onClick={() => setNoticeOpen(!noticeOpen)}><CalendarDays size={15} /> <span>Oct 1 – Oct 31</span><ChevronDown size={14} /></button><button className="button-primary" onClick={() => openCreate(onOverview ? 'overview' : activeModule)}><Plus size={16} />{onOverview ? 'Create new' : `New ${activeModule === 'crm' ? 'lead' : activeModule === 'hrms' ? 'employee' : activeModule === 'work' ? 'project' : activeModule === 'finance' ? 'invoice' : activeModule === 'procurement' ? 'request' : 'department'}`}</button></div></div>
          {onOverview ? <>
            <section className="metric-grid" aria-label="Key business metrics">{metrics.map((metric) => { const Icon = metric.icon; return <article className="metric-card" key={metric.label}><div className="metric-top"><div className={`metric-icon ${metric.tint}`}><Icon size={17} strokeWidth={1.8} /></div><button className="more-button" aria-label={`More ${metric.label} options`}><MoreHorizontal size={18} /></button></div><div className="metric-label">{metric.label}</div><div className="metric-bottom"><div><div className="metric-value">{metric.value}</div><div className="metric-change"><span><ArrowUpRight size={13} />{metric.change}</span> <i>vs last month</i></div></div><MiniChart values={metric.series} tint={metric.tint} /></div></article> })}</section>
            <div className="dashboard-grid"><section className="panel revenue-panel"><div className="panel-heading"><div><h2>Revenue overview</h2><p>Track your business performance over time</p></div><select className="period-select" aria-label="Revenue period" value={period} onChange={(e) => setPeriod(e.target.value)}><option>This month</option><option>Last month</option><option>This quarter</option></select></div><div className="revenue-summary"><strong>$482,600</strong><span><ArrowUpRight size={13} /> 12.8%</span><small>vs. last month</small></div><RevenueChart /></section>
              <section className="panel activity-panel"><div className="panel-heading"><div><h2>Activity feed</h2><p>Latest updates across your teams</p></div><button className="more-button" aria-label="Activity options"><MoreHorizontal size={18} /></button></div><div className="activity-list"><ActivityRow initials="JS" color="peach" title={<>Jamie Smith <span>closed a deal with</span></>} detail="Aperture Labs · $24,500" time="12 min ago" /><ActivityRow initials="OR" color="lavender" title={<>Olivia Rhye <span>submitted a leave request</span></>} detail="Oct 28 – 30 · 3 days" time="48 min ago" /><ActivityRow initials="PB" color="mint" title={<>Phoenix Baker <span>completed a milestone</span></>} detail="Mobile app v2 · Sprint 08" time="2 hrs ago" /><ActivityRow initials="LM" color="blue" title={<>Lana Miller <span>created a purchase order</span></>} detail="PO-2024-126 · $4,280" time="3 hrs ago" /></div><button className="text-link">View all activity <ArrowRight size={14} /></button></section></div>
            <div className="lower-grid"><RecordsPanel title="Recent opportunities" subtitle="Keep an eye on your active pipeline" rows={recordData.crm ?? []} query={query} setQuery={setQuery} compact onEdit={(record) => openEdit('crm', record)} /><ApprovalPanel approvals={approvals} onOpen={setSelectedApproval} /></div>
            <section className="workflow-strip"><div className="workflow-heading"><div><span className="workflow-icon"><Activity size={16} /></span><div><h2>Connected workflows</h2><p>One system. Every team in sync.</p></div></div><button className="text-link">Explore workflows <ArrowRight size={14} /></button></div><div className="workflow-items"><Workflow icon={BriefcaseBusiness} title="Lead to cash" path="CRM → Finance" status="3 deals in progress" tint="violet" onClick={() => navigateToModule('crm', 'Pipeline')} /><Workflow icon={Users} title="Employee to project" path="People → Work" status="12 team allocations" tint="green" onClick={() => navigateToModule('hrms', 'People')} /><Workflow icon={ShoppingCart} title="Purchase to pay" path="Procurement → Finance" status="2 awaiting approval" tint="blue" onClick={() => navigateToModule('procurement', 'Purchase requests')} /></div></section>
          </> : <>
            <div className="module-overview"><div className="module-welcome"><div className="module-welcome-icon"><active.icon size={20} /></div><div><b>{activeSubmodule || currentSubs[0] || active.label}</b><span>{moduleDescription(activeModule)}</span></div><button className="button-secondary" onClick={() => openCreate(activeModule)}><Plus size={15} /> Add {activeModule === 'crm' ? 'lead' : activeModule === 'hrms' ? 'employee' : activeModule === 'work' ? 'project' : activeModule === 'finance' ? 'invoice' : activeModule === 'procurement' ? 'request' : 'location'}</button></div><div className="metric-grid module-metrics">{metrics.slice(0, 3).map((m, i) => <div className="module-stat" key={m.label}><span>{(activeModule === 'hrms' ? ['Team members', 'On leave', 'Open roles'] : activeModule === 'work' ? ['Active projects', 'Tasks in progress', 'At risk'] : activeModule === 'finance' ? ['Total revenue', 'Outstanding', 'Paid this month'] : activeModule === 'procurement' ? ['Open requests', 'Awaiting approval', 'Active vendors'] : activeModule === 'organization' ? ['Team members', 'Departments', 'Locations'] : ['Pipeline value', 'Open deals', 'Win rate'])[i]}</span><b>{(activeModule === 'hrms' ? ['248', '12', '8'] : activeModule === 'work' ? ['24', '86', '3'] : activeModule === 'finance' ? ['$482.6k', '$64.2k', '$128.4k'] : activeModule === 'procurement' ? ['18', '3', '42'] : activeModule === 'organization' ? ['407', '12', '4'] : ['$1.24m', '86', '32%'])[i]}</b><small><ArrowUpRight size={12} /> {m.change} this month</small></div>)}</div></div>
            <ModuleWorkflow key={activeModule} moduleId={activeModule} activeSubmodule={activeSubmodule} role={role} onNavigate={navigateToModule} />
            <RecordsPanel title={sectionTitle} subtitle={`A clear view of everything across ${active.label.toLowerCase()}.`} rows={rows} query={query} setQuery={setQuery} onAdd={() => openCreate(activeModule)} onEdit={(record) => openEdit(activeModule, record)} />
            <div className="lower-grid module-lower"><ApprovalPanel approvals={approvals} onOpen={setSelectedApproval} /><section className="panel module-insight"><div className="panel-heading"><div><h2>Module activity</h2><p>Recent updates from your team</p></div><MoreHorizontal size={18} /></div><div className="activity-list"><ActivityRow initials="JS" color="peach" title={<>Jamie Smith <span>updated a record</span></>} detail={`${active.label} · Updated a moment ago`} time="12 min ago" /><ActivityRow initials="OR" color="lavender" title={<>Olivia Rhye <span>added a note</span></>} detail={`${activeSubmodule || active.label} · Team update`} time="1 hr ago" /><ActivityRow initials="PB" color="mint" title={<>Phoenix Baker <span>completed an action</span></>} detail="Northstar Group · Completed" time="2 hrs ago" /></div></section></div>
          </>}
          <footer className="page-footer"><span>© 2024 Nexora, Inc.</span><div><span className="status-dot" />All systems operational</div><button>Help center</button><button>Privacy</button></footer>
          </>}
        </div>
      </main>
      {searchOpen && <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Global search" onClick={(e) => { if (e.target === e.currentTarget) setSearchOpen(false) }}><div className="search-modal"><div className="search-field"><Search size={18} /><input autoFocus placeholder="Search people, deals, invoices..." value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') setSearchOpen(false) }} /><kbd>ESC</kbd><button aria-label="Close search" onClick={() => setSearchOpen(false)}><X size={16} /></button></div><div className="search-results"><span className="nav-caption">{query ? 'MATCHING RECORDS' : 'QUICK ACCESS'}</span>{(query ? modules.filter((m) => m.label.toLowerCase().includes(query.toLowerCase())) : modules.slice(0, 5)).map((m) => { const Icon = m.icon; return <button key={m.id} onClick={() => { switchModule(m.id); setSearchOpen(false) }}><Icon size={16} /><span>{m.label}</span><ArrowRight size={14} /></button> })}{query && rows.slice(0, 3).map((row) => <button key={row.name} onClick={() => setSearchOpen(false)}><div className={`avatar avatar-${row.tone}`}>{row.initials}</div><span>{row.name}</span><small>{row.status}</small></button>)}<div className="search-hint"><span><kbd>↑</kbd><kbd>↓</kbd> to navigate</span><span><kbd>↵</kbd> to select</span></div></div></div></div>}
      {recordDialog && <RecordDialog key={`${recordDialog.mode}-${recordDialog.moduleId}-${recordDialog.record?.id ?? 'new'}`} mode={recordDialog.mode} moduleId={recordDialog.moduleId} record={recordDialog.record} modules={visibleModules} moduleChooser={recordDialog.moduleChooser} onClose={() => setRecordDialog(null)} onSave={saveRecord} onRequestDelete={requestDelete} onDelete={deleteRecord} onModuleChange={(moduleId) => setRecordDialog((current) => current ? { ...current, moduleId } : current)} />}
    </div>
  )
}

function moduleDescription(id: string) { return ({ organization: 'Manage your company structure, teams, and access in one place.', crm: 'Build lasting customer relationships and grow your pipeline.', hrms: 'Everything your people need to do their best work.', work: 'Plan, track, and deliver your team’s best work.', finance: 'Stay on top of every dollar, invoice, and expense.', procurement: 'Manage vendors, purchasing, and inventory with confidence.' } as Record<string, string>)[id] ?? 'Your organization at a glance.' }
function MiniChart({ values, tint }: { values: number[]; tint: string }) { return <div className={`mini-chart ${tint}`} aria-hidden="true">{values.map((value, i) => <span key={i} style={{ height: `${value}%` }} />)}</div> }
function RevenueChart() { const data = [32, 43, 39, 58, 48, 67, 54, 76, 62, 82, 70, 92]; const points = data.map((y, i) => `${(i / (data.length - 1)) * 100},${100 - y}`).join(' '); return <div className="chart-wrap"><div className="chart-y-labels"><span>$500k</span><span>$375k</span><span>$250k</span><span>$125k</span><span>$0</span></div><div className="chart-area"><div className="chart-gridlines"><i /><i /><i /><i /><i /></div><svg className="revenue-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="Revenue increased from January to December"><defs><linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="var(--chart-fill)" stopOpacity=".32" /><stop offset="100%" stopColor="var(--chart-fill)" stopOpacity="0" /></linearGradient></defs><polygon points={`0,100 ${points} 100,100`} fill="url(#areaFill)" /><polyline points={points} fill="none" stroke="var(--chart-line)" strokeWidth=".8" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" /><circle cx="100" cy="8" r="1.7" fill="var(--chart-line)" vectorEffect="non-scaling-stroke" /></svg><div className="chart-x-labels"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div></div></div> }
function ActivityRow({ initials, color, title, detail, time }: { initials: string; color: string; title: React.ReactNode; detail: string; time: string }) { return <div className="activity-row"><div className={`avatar avatar-${color}`}>{initials}</div><div className="activity-copy"><div>{title}</div><small>{detail}</small><time>{time}</time></div></div> }
function RecordsPanel({ title, subtitle, rows, query, setQuery, compact = false, onAdd, onEdit }: { title: string; subtitle: string; rows: ErpRecord[]; query: string; setQuery: (value: string) => void; compact?: boolean; onAdd?: () => void; onEdit: (record: ErpRecord) => void }) { return <section className={`panel records-panel ${compact ? 'compact-records' : ''}`}><div className="panel-heading records-heading"><div><h2>{title}</h2><p>{subtitle}</p></div><div className="table-actions"><div className="table-search"><Search size={14} /><input placeholder="Search" aria-label={`Search ${title}`} value={query} onChange={(e) => setQuery(e.target.value)} /></div><button className="button-secondary filter-button" onClick={() => setQuery(query ? '' : 'Active')}><Filter size={14} /><span>Filter</span></button>{onAdd && <button className="button-secondary export-button" onClick={onAdd}><Plus size={14} /> New</button>}</div></div><div className="records-table-wrap"><table className="records-table"><thead><tr><th><input type="checkbox" aria-label="Select all rows" /></th><th>{compact ? 'OPPORTUNITY' : 'NAME'} <ArrowDownRight size={12} /></th><th>{compact ? 'OWNER' : 'DETAILS'}</th><th>{compact ? 'VALUE' : 'TYPE / VALUE'}</th><th>STATUS</th><th /></tr></thead><tbody>{rows.length ? rows.map((row) => <tr key={row.id}><td><input type="checkbox" aria-label={`Select ${row.name}`} /></td><td><button type="button" className="record-name record-name-button" onClick={() => onEdit(row)}><span className={`avatar avatar-${row.tone}`}>{row.initials}</span><b>{row.name}</b></button></td><td>{row.detail}</td><td>{row.amount}</td><td><span className={`status-pill status-${row.status.toLowerCase().replaceAll(' ', '-')}`}><i />{row.status}</span></td><td><button type="button" className="more-button row-more" aria-label={`Edit ${row.name}`} onClick={() => onEdit(row)}><MoreHorizontal size={17} /></button></td></tr>) : <tr><td colSpan={6} className="empty-row">No records match your search.</td></tr>}</tbody></table></div><div className="table-footer"><span>Showing <b>{rows.length}</b> of <b>{Math.max(rows.length, compact ? 24 : 128)}</b> results</span><div><button disabled>Previous</button><button>Next <ArrowRight size={13} /></button></div></div></section> }
function ApprovalPanel({ approvals, onOpen }: { approvals: ApprovalRecord[]; onOpen: (approval: ApprovalRecord) => void }) {
  return (
    <section className="panel approval-panel">
      <div className="panel-heading">
        <div><h2>Needs your attention <span className="approval-count">{approvals.length}</span></h2><p>Items waiting for your review</p></div>
        <button type="button" className="more-button" aria-label="More approval options"><MoreHorizontal size={18} /></button>
      </div>
      <div className="approval-list">
        {approvals.length ? approvals.map((item) => <article className="approval-item" key={item.requestId}>
          <div className={`approval-avatar approval-${item.color}`}>{item.initials}</div>
          <div className="approval-copy">
            <div className="approval-item-title"><button type="button" className="approval-title-button" onClick={() => onOpen(item)}>{item.title}</button><span className={`approval-type-chip approval-chip-${item.color}`}>{item.type}</span></div>
            <span className="approval-item-detail">{item.detail}</span>
            <div className="approval-item-meta"><span>{item.requestId}</span><span>Due {item.dueDate}</span></div>
          </div>
          <div className="approval-actions"><strong>{item.amount}</strong><button type="button" className="approval-review-button" aria-label={`Review ${item.title}`} onClick={() => onOpen(item)}>Review <ArrowRight size={12} /></button></div>
        </article>) : <div className="approvals-empty"><span><Check size={17} /></span><b>You’re all caught up</b><small>New approvals will show up here.</small></div>}
      </div>
      {approvals.length > 0 && <button type="button" className="text-link" onClick={() => onOpen(approvals[0])}>Review all approvals <ArrowRight size={14} /></button>}
    </section>
  )
}
function Workflow({ icon: Icon, title, path, status, tint, onClick }: { icon: typeof BriefcaseBusiness; title: string; path: string; status: string; tint: string; onClick: () => void }) { return <button className="workflow-card" onClick={onClick}><div className={`workflow-card-icon workflow-${tint}`}><Icon size={17} /></div><div><b>{title}</b><span>{path}</span></div><div className="workflow-status"><i />{status}</div><ArrowRight className="workflow-arrow" size={15} /></button> }
