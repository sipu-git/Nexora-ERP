'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useAppDispatch, useAppSelector } from '@/lib/hooks'
import { setAccent, setColorMode } from '@/lib/theme-slice'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Separator } from '@/components/ui/separator'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  exportRecordsToCsv,
  formatEnumLabel,
  getEnumOptions,
  getModelDescription,
  getPrimaryStatusField,
  getRecordTitle,
  getSearchText,
  getStatusTone,
  getTableColumns,
} from './entity-presentation'
import { getRecordKey, initialMockData, type EntityRecord, type MockDataset } from './mock-data'
import { RecordDrawer } from './record-drawer'
import { schemaModules, type SchemaEntity, type SchemaModule } from './schema-catalog'
import { SchemaRecordDialog, type DialogMode } from './schema-record-dialog'
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Download,
  Eye,
  LayoutDashboard,
  Menu,
  Moon,
  Pencil,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Sun,
  Table2,
  Trash2,
  X,
} from 'lucide-react'

const ACCENT_PALETTE = ['#6956d9', '#176b87', '#16836b', '#bd5d35', '#bf4775', '#425a9c']
const PAGE_SIZE = 5

const MODULE_FRIENDLY_TITLES: Record<string, string> = {
  auth: 'Access & organization',
  shared: 'Master data',
  'sales-distribution': 'Sales & distribution',
  hcm: 'Human capital',
  'project-management': 'Project management',
  'finance-accounting': 'Finance & accounting',
  'material-management': 'Material management',
  'production-planning': 'Production planning',
  'management-controlling': 'Management controlling',
}

type ToastMessage = { id: number; tone: 'success' | 'info'; text: string }

type DialogState = {
  mode: DialogMode
  record: EntityRecord | null
}

function getInitials(title: string): string {
  const parts = title.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  return title.slice(0, 2).toUpperCase() || 'NR'
}

export function SchemaWorkspace() {
  const dispatch = useAppDispatch()
  const { accent, mode } = useAppSelector((state) => state.theme)

  const [dataset, setDataset] = useState<MockDataset>(initialMockData)
  const [activeModuleId, setActiveModuleId] = useState('overview')
  const [activeEntityId, setActiveEntityId] = useState(schemaModules[0].entities[0].id)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [sortKey, setSortKey] = useState<string>('__primary__')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [page, setPage] = useState(1)
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set())
  const [expandedModules, setExpandedModules] = useState(true)
  const [mobileNav, setMobileNav] = useState(false)
  const [drawerRecord, setDrawerRecord] = useState<EntityRecord | null>(null)
  const [dialogState, setDialogState] = useState<DialogState | null>(null)
  const [toast, setToast] = useState<ToastMessage | null>(null)

  const isOverview = activeModuleId === 'overview'
  const activeModule: SchemaModule =
    schemaModules.find((item) => item.id === activeModuleId) ?? schemaModules[0]
  const activeEntity: SchemaEntity =
    activeModule.entities.find((item) => item.id === activeEntityId) ?? activeModule.entities[0]

  const sourceSiblings = useMemo(
    () => activeModule.entities.filter((item) => item.source === activeEntity.source),
    [activeModule, activeEntity]
  )

  const columns = useMemo(() => getTableColumns(activeEntity), [activeEntity])
  const statusField = useMemo(() => getPrimaryStatusField(activeEntity), [activeEntity])
  const statusOptions = useMemo(
    () => (statusField?.enumName ? getEnumOptions(statusField.enumName) : []),
    [statusField]
  )

  const rawRecords = useMemo(
    () => dataset[activeEntity.name] ?? [],
    [dataset, activeEntity.name]
  )

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase()
    const matching = rawRecords.filter((row) => {
      if (statusField && statusFilter !== 'ALL' && row[statusField.name] !== statusFilter) {
        return false
      }
      if (!query) return true
      return getSearchText(activeEntity, row, dataset).includes(query)
    })

    const sortColumn = columns.find((col) => col.key === sortKey) ?? columns[0]
    if (!sortColumn) return matching

    return [...matching].sort((a, b) => {
      const valA = sortColumn.getSortValue(a, dataset)
      const valB = sortColumn.getSortValue(b, dataset)
      const cmp =
        typeof valA === 'number' && typeof valB === 'number'
          ? valA - valB
          : String(valA).localeCompare(String(valB), undefined, { numeric: true })
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [rawRecords, search, statusField, statusFilter, activeEntity, dataset, columns, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pagedRecords = useMemo(
    () => filteredRecords.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredRecords, safePage]
  )

  const pagedKeys = useMemo(
    () => pagedRecords.map((row, idx) => getRecordKey(activeEntity, row, (safePage - 1) * PAGE_SIZE + idx)),
    [pagedRecords, activeEntity, safePage]
  )

  const allOnPageSelected = pagedKeys.length > 0 && pagedKeys.every((k) => selectedKeys.has(k))

  // Summary metrics for overview & active module
  const overviewStats = useMemo(() => {
    const totalModels = schemaModules.reduce((sum, mod) => sum + mod.entities.length, 0)
    const totalRecords = Object.values(dataset).reduce((sum, list) => sum + list.length, 0)
    const totalFiles = schemaModules.reduce(
      (sum, mod) => sum + new Set(mod.entities.map((e) => e.source)).size,
      0
    )
    return { totalModels, totalRecords, totalFiles }
  }, [dataset])

  const activeModuleRecordCount = useMemo(
    () => activeModule.entities.reduce((sum, entity) => sum + (dataset[entity.name]?.length ?? 0), 0),
    [activeModule, dataset]
  )

  const activeStatusSummary = useMemo(() => {
    if (!statusField) return null
    const counts = new Map<string, number>()
    for (const row of rawRecords) {
      const val = row[statusField.name]
      if (typeof val === 'string') counts.set(val, (counts.get(val) ?? 0) + 1)
    }
    const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]
    return top ? { label: formatEnumLabel(top[0]), count: top[1] } : null
  }, [rawRecords, statusField])

  // Auto-dismiss toast notifications
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 3500)
    return () => window.clearTimeout(timer)
  }, [toast])

  // Close mobile nav on Escape
  useEffect(() => {
    if (!mobileNav) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileNav(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileNav])

  const pushToast = (text: string, tone: ToastMessage['tone'] = 'success') => {
    setToast({ id: Date.now(), tone, text })
  }

  const resetTableControls = () => {
    setSearch('')
    setStatusFilter('ALL')
    setSortKey('__primary__')
    setSortDir('asc')
    setPage(1)
    setSelectedKeys(new Set())
    setDrawerRecord(null)
  }

  const selectOverview = () => {
    setActiveModuleId('overview')
    resetTableControls()
    setMobileNav(false)
  }

  const selectModule = (item: SchemaModule) => {
    setActiveModuleId(item.id)
    setActiveEntityId(item.entities[0].id)
    resetTableControls()
    setMobileNav(false)
  }

  const selectEntity = (item: SchemaEntity) => {
    setActiveEntityId(item.id)
    resetTableControls()
    setMobileNav(false)
  }

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((dir) => (dir === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const toggleSelectAll = () => {
    setSelectedKeys((current) => {
      const next = new Set(current)
      if (allOnPageSelected) {
        pagedKeys.forEach((k) => next.delete(k))
      } else {
        pagedKeys.forEach((k) => next.add(k))
      }
      return next
    })
  }

  const toggleSelectOne = (key: string) => {
    setSelectedKeys((current) => {
      const next = new Set(current)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const handleSaveRecord = (saved: EntityRecord) => {
    const isEdit = dialogState?.mode === 'edit'
    setDataset((current) => {
      const existing = current[activeEntity.name] ?? []
      if (isEdit && dialogState?.record) {
        const targetKey = getRecordKey(activeEntity, dialogState.record, -1)
        const updated = existing.map((row, idx) =>
          getRecordKey(activeEntity, row, idx) === targetKey ? saved : row
        )
        return { ...current, [activeEntity.name]: updated }
      }
      return { ...current, [activeEntity.name]: [saved, ...existing] }
    })
    if (drawerRecord && isEdit) setDrawerRecord(saved)
    setDialogState(null)
    setPage(1)
    pushToast(isEdit ? `${activeEntity.label} updated.` : `${activeEntity.label} created.`)
  }

  const handleConfirmDelete = () => {
    if (dialogState?.mode === 'bulk-delete') {
      const count = selectedKeys.size
      setDataset((current) => {
        const existing = current[activeEntity.name] ?? []
        const remaining = existing.filter(
          (row, idx) => !selectedKeys.has(getRecordKey(activeEntity, row, idx))
        )
        return { ...current, [activeEntity.name]: remaining }
      })
      setSelectedKeys(new Set())
      setDialogState(null)
      setDrawerRecord(null)
      pushToast(`Removed ${count} ${activeEntity.label.toLowerCase()} records.`)
      return
    }

    if (dialogState?.mode === 'delete' && dialogState.record) {
      const targetKey = getRecordKey(activeEntity, dialogState.record, -1)
      setDataset((current) => {
        const existing = current[activeEntity.name] ?? []
        const remaining = existing.filter(
          (row, idx) => getRecordKey(activeEntity, row, idx) !== targetKey
        )
        return { ...current, [activeEntity.name]: remaining }
      })
      setSelectedKeys((current) => {
        const next = new Set(current)
        next.delete(targetKey)
        return next
      })
      if (drawerRecord && getRecordKey(activeEntity, drawerRecord, -1) === targetKey) {
        setDrawerRecord(null)
      }
      setDialogState(null)
      pushToast(`${activeEntity.label} deleted.`)
    }
  }

  const handleExport = () => {
    const rowsToExport =
      selectedKeys.size > 0
        ? filteredRecords.filter((row, idx) => selectedKeys.has(getRecordKey(activeEntity, row, idx)))
        : filteredRecords
    exportRecordsToCsv(activeEntity, rowsToExport, dataset, columns)
    pushToast(`Exported ${rowsToExport.length} ${activeEntity.label.toLowerCase()} records to CSV.`, 'info')
  }

  const activeFiltersCount = (search.trim() ? 1 : 0) + (statusFilter !== 'ALL' ? 1 : 0)
  const moduleFriendlyTitle = MODULE_FRIENDLY_TITLES[activeModule.id] ?? activeModule.label

  return (
    <div className="schema-app">
      {mobileNav && (
        <button
          type="button"
          className="schema-scrim"
          aria-label="Close navigation"
          onClick={() => setMobileNav(false)}
        />
      )}

      <aside className={`schema-sidebar ${mobileNav ? 'schema-sidebar-open' : ''}`} aria-label="Primary navigation">
        <div className="schema-brand">
          <div className="schema-logo" aria-hidden="true">N</div>
          <span>Nexora</span>
          <small>ERP</small>
          <Button
            variant="ghost"
            size="icon-sm"
            className="schema-mobile-close"
            aria-label="Close navigation"
            onClick={() => setMobileNav(false)}
          >
            <X size={17} />
          </Button>
        </div>

        <div className="schema-tenant">
          <span className="schema-tenant-avatar" aria-hidden="true">N</span>
          <span>
            <b>Northstar Group</b>
            <small>Local preview workspace</small>
          </span>
        </div>

        <div className="schema-nav-label">WORKSPACE</div>
        <button
          type="button"
          className={`schema-overview ${isOverview ? 'selected' : ''}`}
          aria-current={isOverview ? 'page' : undefined}
          onClick={selectOverview}
        >
          <LayoutDashboard size={16} aria-hidden="true" />
          <span>Overview</span>
        </button>

        <div className="schema-nav-label schema-nav-label-row">
          <span>MODULES</span>
          <button
            type="button"
            aria-label={expandedModules ? 'Collapse modules' : 'Expand modules'}
            aria-expanded={expandedModules}
            onClick={() => setExpandedModules((open) => !open)}
          >
            <ChevronDown size={14} className={expandedModules ? '' : 'schema-chevron-collapsed'} />
          </button>
        </div>

        {expandedModules && (
          <nav className="schema-module-list" aria-label="ERP modules">
            {schemaModules.map((item) => {
              const schemaFiles = [...new Set(item.entities.map((sub) => sub.source))]
              const isModuleActive = !isOverview && activeModule.id === item.id
              return (
                <div key={item.id} className="schema-nav-group">
                  <button
                    type="button"
                    onClick={() => selectModule(item)}
                    className={`schema-module-nav ${isModuleActive ? 'active' : ''}`}
                    aria-expanded={isModuleActive}
                  >
                    <span className="schema-module-glyph" aria-hidden="true">
                      {item.label.slice(0, 1).toUpperCase()}
                    </span>
                    <span>{item.label}</span>
                    <small aria-label={`${schemaFiles.length} submodules`}>{schemaFiles.length}</small>
                  </button>
                  {isModuleActive && (
                    <div className="schema-entity-nav" role="group" aria-label={`${item.label} submodules`}>
                      {schemaFiles.map((source) => {
                        const firstInSource = item.entities.find((sub) => sub.source === source)!
                        const isActiveSub = activeEntity.source === source
                        return (
                          <button
                            key={source}
                            type="button"
                            className={isActiveSub ? 'active' : ''}
                            aria-current={isActiveSub ? 'page' : undefined}
                            onClick={() => selectEntity(firstInSource)}
                          >
                            <span>{source}</span>
                            {isActiveSub && <span className="schema-sub-dot" aria-hidden="true" />}
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>
        )}

        <div className="schema-sidebar-bottom">
          <div className="schema-help">
            <CircleHelp size={16} className="schema-help-icon" aria-hidden="true" />
            <span>
              <b>Local preview mode</b>
              <small>Changes stay in this session</small>
            </span>
          </div>

          <Popover>
            <PopoverTrigger
              render={
                <Button variant="ghost" className="schema-utility" />
              }
            >
              <Settings2 size={16} /> Theme &amp; accent
            </PopoverTrigger>
            <PopoverContent side="top" align="start" className="w-64">
              <div className="mb-3 flex items-center justify-between">
                <b className="text-xs font-semibold text-foreground">Appearance</b>
              </div>
              <p className="mb-2 text-[11px] text-muted-foreground">Color mode</p>
              <div className="mb-3 grid grid-cols-2 gap-1.5">
                <Button
                  variant={mode === 'light' ? 'default' : 'outline'}
                  size="xs"
                  onClick={() => dispatch(setColorMode('light'))}
                >
                  <Sun size={13} /> Light
                </Button>
                <Button
                  variant={mode === 'dark' ? 'default' : 'outline'}
                  size="xs"
                  onClick={() => dispatch(setColorMode('dark'))}
                >
                  <Moon size={13} /> Dark
                </Button>
              </div>
              <p className="mb-2 text-[11px] text-muted-foreground">Workspace accent color</p>
              <div className="flex items-center gap-2">
                {ACCENT_PALETTE.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className={`size-6 rounded-full border-2 border-card ring-1 cursor-pointer ${accent === color ? 'ring-2 ring-primary' : 'ring-border'}`}
                    style={{ backgroundColor: color }}
                    aria-label={`Use ${color} accent color`}
                    onClick={() => dispatch(setAccent(color))}
                  />
                ))}
                <label className="size-6 overflow-hidden rounded-full border-2 border-card ring-1 ring-border cursor-pointer" title="Choose a custom accent">
                  <input
                    type="color"
                    value={accent}
                    aria-label="Custom accent color"
                    className="-m-1 size-8 cursor-pointer border-0 p-0"
                    onChange={(event) => dispatch(setAccent(event.target.value))}
                  />
                </label>
              </div>
              <Separator className="my-3" />
              <Link href="/settings" className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary hover:underline">
                Open full settings <ArrowRight size={12} />
              </Link>
            </PopoverContent>
          </Popover>

          <Link href="/profile" className="schema-user">
            <div className="schema-user-avatar" aria-hidden="true">AM</div>
            <span>
              <b>Alex Morgan</b>
              <small>Admin · Northstar</small>
            </span>
            <ChevronRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </aside>

      <main className="schema-main">
        <header className="schema-topbar">
          <div className="schema-crumb">
            <Button
              variant="ghost"
              size="icon-sm"
              className="schema-menu-button"
              aria-label="Open navigation"
              onClick={() => setMobileNav(true)}
            >
              <Menu size={17} />
            </Button>
            <nav aria-label="Breadcrumb" className="schema-breadcrumb-nav">
              <span>Northstar Group</span>
              <span className="schema-crumb-sep" aria-hidden="true">/</span>
              {isOverview ? (
                <strong>Overview</strong>
              ) : (
                <>
                  <button type="button" className="schema-crumb-link" onClick={() => selectModule(activeModule)}>
                    {activeModule.label}
                  </button>
                  <span className="schema-crumb-sep" aria-hidden="true">/</span>
                  <strong>{activeEntity.source}</strong>
                </>
              )}
            </nav>
          </div>

          <div className="schema-top-actions">
            <Badge variant="violet" className="hidden sm:inline-flex">Local demo data</Badge>
            <Separator orientation="vertical" className="hidden h-5 sm:block" />
            <span className="schema-role">
              <ShieldCheck size={14} aria-hidden="true" /> Administrator
            </span>
            <Button
              variant="ghost"
              size="icon"
              aria-label={mode === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
              onClick={() => dispatch(setColorMode(mode === 'light' ? 'dark' : 'light'))}
            >
              {mode === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </Button>
            <Link href="/settings" className="schema-icon-link" aria-label="Workspace settings">
              <Settings2 size={16} />
            </Link>
            <Link href="/profile" className="schema-user-avatar schema-top-avatar" aria-label="Open profile">
              AM
            </Link>
          </div>
        </header>

        <div className="schema-content">
          {toast && (
            <Alert variant={toast.tone === 'info' ? 'info' : 'success'} role="status" aria-live="polite" className="mb-4">
              <CheckCircle2 className="size-4" aria-hidden="true" />
              <AlertDescription>{toast.text}</AlertDescription>
              <Button variant="ghost" size="icon-xs" aria-label="Dismiss notification" onClick={() => setToast(null)}>
                <X size={13} />
              </Button>
            </Alert>
          )}

          <div className="schema-heading">
            <div>
              <div className="schema-eyebrow">
                <span aria-hidden="true" />
                {isOverview ? 'ENTERPRISE WORKSPACE · LOCAL PREVIEW' : `${moduleFriendlyTitle.toUpperCase()} · LOCAL PREVIEW`}
              </div>
              <h1>{isOverview ? 'Business at a glance' : activeEntity.label}</h1>
              <p>
                {isOverview
                  ? 'Explore all operating domains with sample enterprise records stored locally in your browser session.'
                  : getModelDescription(activeEntity, activeModule.description)}
              </p>
            </div>
            {!isOverview && (
              <div className="schema-heading-actions">
                <Button onClick={() => setDialogState({ mode: 'create', record: null })}>
                  <Plus size={15} /> New {activeEntity.label}
                </Button>
              </div>
            )}
          </div>

          {isOverview ? (
            <>
              <section className="schema-stats" aria-label="Workspace summary">
                <Card className="gap-1.5 p-4">
                  <span className="text-[11px] text-muted-foreground">Business modules</span>
                  <b className="text-xl font-semibold tracking-tight text-card-foreground">{schemaModules.length}</b>
                  <small className="flex items-center gap-1.5 text-[11px] text-muted-foreground"><span className="schema-stat-dot" aria-hidden="true" /> Full ERP navigation</small>
                </Card>
                <Card className="gap-1.5 p-4">
                  <span className="text-[11px] text-muted-foreground">Submodule areas</span>
                  <b className="text-xl font-semibold tracking-tight text-card-foreground">{overviewStats.totalFiles}</b>
                  <small className="text-[11px] text-muted-foreground">Structured operational views</small>
                </Card>
                <Card className="gap-1.5 p-4">
                  <span className="text-[11px] text-muted-foreground">Entity views</span>
                  <b className="text-xl font-semibold tracking-tight text-card-foreground">{overviewStats.totalModels}</b>
                  <small className="text-[11px] text-muted-foreground">Create, edit, and filter locally</small>
                </Card>
                <Card className="gap-1.5 p-4">
                  <span className="text-[11px] text-muted-foreground">Preview records</span>
                  <b className="text-xl font-semibold tracking-tight text-card-foreground">{overviewStats.totalRecords.toLocaleString()}</b>
                  <small className="text-[11px] text-muted-foreground">Deterministic demo dataset</small>
                </Card>
              </section>

              <section className="schema-overview-grid" aria-label="Quick links to modules">
                {schemaModules.map((item) => {
                  const subCount = new Set(item.entities.map((e) => e.source)).size
                  const recCount = item.entities.reduce(
                    (sum, entity) => sum + (dataset[entity.name]?.length ?? 0),
                    0
                  )
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="schema-overview-card"
                      onClick={() => selectModule(item)}
                    >
                      <span className="schema-module-glyph" aria-hidden="true">
                        {item.label.slice(0, 1).toUpperCase()}
                      </span>
                      <span className="schema-overview-card-copy">
                        <b>{item.label}</b>
                        <small>{item.description}</small>
                        <em className="schema-overview-sub">{subCount} submodules · {recCount} records</em>
                      </span>
                      <ArrowRight size={15} className="schema-overview-arrow" aria-hidden="true" />
                    </button>
                  )
                })}
              </section>
            </>
          ) : (
            <>
              <section className="schema-stats" aria-label={`${activeEntity.label} summary`}>
                <Card className="gap-1.5 p-4">
                  <span className="text-[11px] text-muted-foreground">{activeEntity.label} records</span>
                  <b className="text-xl font-semibold tracking-tight text-card-foreground">{rawRecords.length}</b>
                  <small className="flex items-center gap-1.5 text-[11px] text-muted-foreground"><span className="schema-stat-dot" aria-hidden="true" /> Active local preview</small>
                </Card>
                <Card className="gap-1.5 p-4">
                  <span className="text-[11px] text-muted-foreground">Filtered results</span>
                  <b className="text-xl font-semibold tracking-tight text-card-foreground">{filteredRecords.length}</b>
                  <small className="text-[11px] text-muted-foreground">{activeFiltersCount > 0 ? `${activeFiltersCount} active filter${activeFiltersCount > 1 ? 's' : ''}` : 'Showing all records'}</small>
                </Card>
                <Card className="gap-1.5 p-4">
                  <span className="text-[11px] text-muted-foreground">Top status</span>
                  <b className="text-base font-semibold tracking-tight text-card-foreground">{activeStatusSummary ? activeStatusSummary.label : 'Preview'}</b>
                  <small className="text-[11px] text-muted-foreground">{activeStatusSummary ? `${activeStatusSummary.count} record${activeStatusSummary.count === 1 ? '' : 's'}` : 'Ready for review'}</small>
                </Card>
                <Card className="gap-1.5 p-4">
                  <span className="text-[11px] text-muted-foreground">Module total</span>
                  <b className="text-xl font-semibold tracking-tight text-card-foreground">{activeModuleRecordCount}</b>
                  <small className="text-[11px] text-muted-foreground">Across {activeModule.entities.length} views in {moduleFriendlyTitle}</small>
                </Card>
              </section>

              <Card className="gap-0 overflow-hidden p-0" aria-label={`${activeEntity.label} records`}>
                <div className="schema-panel-head">
                  <div className="schema-panel-heading-group">
                    <div className="schema-panel-title">
                      <span className="schema-table-icon" aria-hidden="true">
                        <Table2 size={16} />
                      </span>
                      <div>
                        <h2>{activeEntity.label}</h2>
                        <p>
                          {filteredRecords.length} of {rawRecords.length} records · local preview
                        </p>
                      </div>
                    </div>

                    {sourceSiblings.length > 1 && (
                      <label className="schema-model-select">
                        <span>View</span>
                        <select
                          aria-label="Choose record view"
                          value={activeEntity.id}
                          onChange={(event) => {
                            const next = sourceSiblings.find((item) => item.id === event.target.value)
                            if (next) selectEntity(next)
                          }}
                        >
                          {sourceSiblings.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}
                  </div>

                  <div className="schema-toolbar">
                    <div className="relative flex min-w-[190px] items-center">
                      <Search size={14} className="pointer-events-none absolute left-2.5 text-muted-foreground" aria-hidden="true" />
                      <Input
                        placeholder={`Search ${activeEntity.label.toLowerCase()}...`}
                        aria-label={`Search ${activeEntity.label}`}
                        className="pl-8 pr-7"
                        value={search}
                        onChange={(event) => {
                          setSearch(event.target.value)
                          setPage(1)
                        }}
                      />
                      {search && (
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          className="absolute right-1"
                          aria-label="Clear search"
                          onClick={() => {
                            setSearch('')
                            setPage(1)
                          }}
                        >
                          <X size={13} />
                        </Button>
                      )}
                    </div>

                    {statusOptions.length > 0 && statusField && (
                      <select
                        className="schema-status-filter"
                        aria-label={`Filter by ${statusField.enumName ? 'status' : 'category'}`}
                        value={statusFilter}
                        onChange={(event) => {
                          setStatusFilter(event.target.value)
                          setPage(1)
                        }}
                      >
                        <option value="ALL">All statuses</option>
                        {statusOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    )}

                    <Button
                      variant="outline"
                      size="sm"
                      disabled={filteredRecords.length === 0}
                      onClick={handleExport}
                    >
                      <Download size={14} /> Export CSV
                    </Button>
                  </div>
                </div>

                {selectedKeys.size > 0 && (
                  <div className="erp-bulk-bar" role="region" aria-label="Selected record actions">
                    <span>
                      <strong>{selectedKeys.size}</strong> selected
                    </span>
                    <div>
                      <Button variant="outline" size="xs" onClick={handleExport}>
                        <Download size={13} /> Export selected
                      </Button>
                      <Button
                        variant="destructive"
                        size="xs"
                        onClick={() => setDialogState({ mode: 'bulk-delete', record: null })}
                      >
                        <Trash2 size={13} /> Delete selected
                      </Button>
                      <Button variant="ghost" size="xs" onClick={() => setSelectedKeys(new Set())}>
                        Clear
                      </Button>
                    </div>
                  </div>
                )}

                {rawRecords.length === 0 ? (
                  <div className="erp-empty-state">
                    <Table2 size={28} aria-hidden="true" />
                    <h3>No {activeEntity.label.toLowerCase()} records yet</h3>
                    <p>Create your first local preview record to get started.</p>
                    <Button onClick={() => setDialogState({ mode: 'create', record: null })}>
                      <Plus size={14} /> New {activeEntity.label}
                    </Button>
                  </div>
                ) : filteredRecords.length === 0 ? (
                  <div className="erp-empty-state">
                    <Search size={28} aria-hidden="true" />
                    <h3>No matching records</h3>
                    <p>Try adjusting your search query or clearing active filters.</p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSearch('')
                        setStatusFilter('ALL')
                        setPage(1)
                      }}
                    >
                      Clear filters
                    </Button>
                  </div>
                ) : (
                  <>
                    {/* Desktop table */}
                    <div className="hidden md:block border-t border-border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="w-10 pl-4">
                              <Checkbox
                                checked={allOnPageSelected}
                                onCheckedChange={toggleSelectAll}
                                aria-label="Select all records on this page"
                              />
                            </TableHead>
                            {columns.map((col) => {
                              const isSorted = sortKey === col.key
                              return (
                                <TableHead
                                  key={col.key}
                                  aria-sort={isSorted ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                                >
                                  <button
                                    type="button"
                                    className={`schema-sort-btn ${isSorted ? 'is-sorted' : ''}`}
                                    onClick={() => toggleSort(col.key)}
                                  >
                                    <span>{col.label}</span>
                                    {isSorted ? (
                                      sortDir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />
                                    ) : (
                                      <ArrowUpDown size={12} />
                                    )}
                                  </button>
                                </TableHead>
                              )
                            })}
                            <TableHead className="w-28 pr-4 text-right">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {pagedRecords.map((row, idx) => {
                            const rowKey = getRecordKey(activeEntity, row, (safePage - 1) * PAGE_SIZE + idx)
                            const title = getRecordTitle(row, activeEntity, dataset)
                            const isChecked = selectedKeys.has(rowKey)
                            return (
                              <TableRow key={rowKey} data-state={isChecked ? 'selected' : undefined}>
                                <TableCell className="pl-4">
                                  <Checkbox
                                    checked={isChecked}
                                    onCheckedChange={() => toggleSelectOne(rowKey)}
                                    aria-label={`Select ${title}`}
                                  />
                                </TableCell>
                                {columns.map((col) => {
                                  const displayValue = col.getValue(row, dataset)
                                  if (col.kind === 'primary') {
                                    return (
                                      <TableCell key={col.key}>
                                        <button
                                          type="button"
                                          className="schema-record-link"
                                          onClick={() => setDrawerRecord(row)}
                                        >
                                          <span className={`schema-record-avatar color-${idx % 4}`} aria-hidden="true">
                                            {getInitials(title)}
                                          </span>
                                          <span className="schema-record-title-wrap">
                                            <b>{displayValue}</b>
                                          </span>
                                        </button>
                                      </TableCell>
                                    )
                                  }
                                  if (col.kind === 'status' && col.getTone) {
                                    const tone = col.getTone(row)
                                    return (
                                      <TableCell key={col.key}>
                                        <Badge variant={tone}>
                                          <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
                                          {displayValue}
                                        </Badge>
                                      </TableCell>
                                    )
                                  }
                                  return <TableCell key={col.key}>{displayValue}</TableCell>
                                })}
                                <TableCell className="pr-4">
                                  <div className="erp-row-actions">
                                    <Button
                                      variant="ghost"
                                      size="icon-sm"
                                      aria-label={`View ${title}`}
                                      onClick={() => setDrawerRecord(row)}
                                    >
                                      <Eye size={14} />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="icon-sm"
                                      aria-label={`Edit ${title}`}
                                      onClick={() => setDialogState({ mode: 'edit', record: row })}
                                    >
                                      <Pencil size={14} />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="icon-sm"
                                      aria-label={`Delete ${title}`}
                                      onClick={() => setDialogState({ mode: 'delete', record: row })}
                                    >
                                      <Trash2 size={14} />
                                    </Button>
                                  </div>
                                </TableCell>
                              </TableRow>
                            )
                          })}
                        </TableBody>
                      </Table>
                    </div>

                    {/* Mobile card list */}
                    <ul className="flex flex-col divide-y divide-border border-t border-border md:hidden" aria-label={`${activeEntity.label} list`}>
                      {pagedRecords.map((row, idx) => {
                        const rowKey = getRecordKey(activeEntity, row, (safePage - 1) * PAGE_SIZE + idx)
                        const title = getRecordTitle(row, activeEntity, dataset)
                        const statusCol = columns.find((col) => col.kind === 'status')
                        const detailCols = columns.filter((col) => col.kind !== 'primary' && col.kind !== 'status')
                        const isChecked = selectedKeys.has(rowKey)
                        return (
                          <li key={rowKey} className={`flex flex-col gap-3 p-4 ${isChecked ? 'bg-accent/40' : 'bg-card'}`}>
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex min-w-0 items-center gap-2.5">
                                <Checkbox
                                  checked={isChecked}
                                  onCheckedChange={() => toggleSelectOne(rowKey)}
                                  aria-label={`Select ${title}`}
                                />
                                <span className={`schema-record-avatar color-${idx % 4}`} aria-hidden="true">
                                  {getInitials(title)}
                                </span>
                                <b className="truncate text-xs font-semibold text-card-foreground">{title}</b>
                              </div>
                              {statusCol && statusCol.getTone && (
                                <Badge variant={statusCol.getTone(row)}>
                                  <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
                                  {statusCol.getValue(row, dataset)}
                                </Badge>
                              )}
                            </div>
                            {detailCols.length > 0 && (
                              <dl className="grid grid-cols-2 gap-x-3 gap-y-2">
                                {detailCols.map((col) => (
                                  <div key={col.key}>
                                    <dt className="text-[10px] text-muted-foreground">{col.label}</dt>
                                    <dd className="text-[11px] font-medium text-foreground break-words">{col.getValue(row, dataset)}</dd>
                                  </div>
                                ))}
                              </dl>
                            )}
                            <div className="flex flex-wrap items-center gap-1.5">
                              <Button variant="outline" size="xs" onClick={() => setDrawerRecord(row)}>
                                <Eye size={13} /> View
                              </Button>
                              <Button
                                variant="outline"
                                size="xs"
                                onClick={() => setDialogState({ mode: 'edit', record: row })}
                              >
                                <Pencil size={13} /> Edit
                              </Button>
                              <Button
                                variant="destructive"
                                size="xs"
                                onClick={() => setDialogState({ mode: 'delete', record: row })}
                              >
                                <Trash2 size={13} /> Delete
                              </Button>
                            </div>
                          </li>
                        )
                      })}
                    </ul>

                    <div className="schema-table-footer">
                      <span>
                        Showing <b>{(safePage - 1) * PAGE_SIZE + 1}</b>–<b>{Math.min(safePage * PAGE_SIZE, filteredRecords.length)}</b> of{' '}
                        <b>{filteredRecords.length}</b> records <i>·</i> local preview data
                      </span>
                      {totalPages > 1 && (
                        <div className="erp-pagination">
                          <Button
                            variant="outline"
                            size="sm"
                            disabled={safePage <= 1}
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                          >
                            <ChevronLeft size={14} /> Previous
                          </Button>
                          <span className="erp-page-indicator">
                            Page {safePage} of {totalPages}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            disabled={safePage >= totalPages}
                            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                          >
                            Next <ChevronRight size={14} />
                          </Button>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </Card>
            </>
          )}

          <footer className="schema-footer">
            <span>© 2026 Nexora, Inc.</span>
            <span><i aria-hidden="true" /> Local preview workspace</span>
            <Link href="/settings">Settings</Link>
            <Link href="/profile">Profile</Link>
          </footer>
        </div>
      </main>

      {drawerRecord && (
        <RecordDrawer
          entity={activeEntity}
          moduleLabel={activeModule.label}
          record={drawerRecord}
          dataset={dataset}
          onClose={() => setDrawerRecord(null)}
          onEdit={(record) => setDialogState({ mode: 'edit', record })}
          onDelete={(record) => setDialogState({ mode: 'delete', record })}
        />
      )}

      {dialogState && (
        <SchemaRecordDialog
          mode={dialogState.mode}
          entity={activeEntity}
          moduleLabel={activeModule.label}
          record={dialogState.record}
          bulkCount={selectedKeys.size}
          dataset={dataset}
          onClose={() => setDialogState(null)}
          onSave={handleSaveRecord}
          onConfirmDelete={handleConfirmDelete}
        />
      )}
    </div>
  )
}
