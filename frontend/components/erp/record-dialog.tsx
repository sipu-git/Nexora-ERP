'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Plus, Save, Trash2, X } from 'lucide-react'
import type { Module } from './erp-types'

export type ErpRecord = {
  id: string
  name: string
  detail: string
  amount: string
  status: string
  initials: string
  tone: string
}

export type RecordDialogMode = 'create' | 'edit' | 'delete'

type Props = {
  mode: RecordDialogMode
  moduleId: string
  record: ErpRecord | null
  modules: Module[]
  moduleChooser?: boolean
  onClose: () => void
  onSave: (moduleId: string, record: ErpRecord) => void
  onRequestDelete: (moduleId: string, record: ErpRecord) => void
  onDelete: (moduleId: string, recordId: string) => void
  onModuleChange?: (moduleId: string) => void
}

const entityNames: Record<string, string> = {
  organization: 'location', crm: 'lead', hrms: 'employee', work: 'project', finance: 'invoice', procurement: 'purchase request',
}
const detailLabels: Record<string, string> = {
  organization: 'Location and region', crm: 'Company and owner', hrms: 'Role and department', work: 'Team and scope', finance: 'Customer and due date', procurement: 'Vendor and delivery details',
}
const amountLabels: Record<string, string> = {
  organization: 'Team size', crm: 'Opportunity value', hrms: 'Employment type', work: 'Completion', finance: 'Invoice amount', procurement: 'Request total',
}
const statuses: Record<string, string[]> = {
  organization: ['Active', 'Planning', 'Archived'],
  crm: ['Discovery', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'],
  hrms: ['Active', 'Onboarding', 'On leave', 'Offboarding'],
  work: ['On track', 'In progress', 'At risk', 'Completed'],
  finance: ['Draft', 'Pending', 'Paid', 'Overdue', 'Cancelled'],
  procurement: ['Draft', 'Awaiting approval', 'In review', 'Ordered', 'Received', 'Cancelled'],
}

export function RecordDialog({ mode, moduleId, record, modules, moduleChooser = false, onClose, onSave, onRequestDelete, onDelete, onModuleChange }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [name, setName] = useState(record?.name ?? '')
  const [detail, setDetail] = useState(record?.detail ?? '')
  const [amount, setAmount] = useState(record?.amount === '—' ? '' : record?.amount ?? '')
  const [status, setStatus] = useState(record?.status ?? (statuses[moduleId]?.[0] ?? 'New'))
  const [error, setError] = useState('')
  const entity = entityNames[moduleId] ?? 'record'
  const moduleLabel = modules.find((item) => item.id === moduleId)?.label ?? 'Workspace'

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim()) {
      setError('Enter a name to continue.')
      return
    }
    const cleanName = name.trim()
    const initials = cleanName.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
    onSave(moduleId, {
      id: record?.id ?? crypto.randomUUID(),
      name: cleanName,
      detail: detail.trim() || 'No additional details',
      amount: amount.trim() || '—',
      status,
      initials: initials || 'NR',
      tone: record?.tone ?? 'violet',
    })
  }

  const title = mode === 'create' ? `Create ${entity}` : mode === 'edit' ? `Edit ${entity}` : `Delete ${entity}`

  return (
    <dialog ref={dialogRef} className="record-dialog" aria-labelledby="record-dialog-title" onCancel={(event) => { event.preventDefault(); onClose() }} onClick={(event) => { if (event.target === dialogRef.current) onClose() }}>
      <div className="record-dialog-card">
        <header className="record-dialog-header">
          <span className="record-dialog-icon">{mode === 'delete' ? <Trash2 size={17} /> : mode === 'edit' ? <Save size={17} /> : <Plus size={17} />}</span>
          <div><h2 id="record-dialog-title">{title}</h2><p>{mode === 'delete' ? 'This action removes the record from this workspace.' : mode === 'edit' ? `Update the ${entity} details in ${moduleLabel}.` : `Add a new ${entity} to ${moduleLabel}.`}</p></div>
          <button className="record-dialog-close" type="button" aria-label="Close form" onClick={onClose}><X size={17} /></button>
        </header>
        {mode === 'delete' ? (
          <div className="record-delete-content">
            <p>Are you sure you want to delete <b>{record?.name}</b>? This cannot be undone.</p>
            <div className="record-delete-summary"><span className={`avatar avatar-${record?.tone ?? 'violet'}`}>{record?.initials}</span><div><b>{record?.name}</b><small>{record?.detail}</small></div><strong>{record?.amount}</strong></div>
            <div className="record-dialog-actions"><button className="button-secondary" type="button" onClick={onClose}>Keep record</button><button className="record-danger-button" type="button" onClick={() => record && onDelete(moduleId, record.id)}><Trash2 size={14} /> Delete record</button></div>
          </div>
        ) : (
          <form className="record-form" onSubmit={submit}>
            {moduleChooser && <label className="record-field"><span>Management module</span><select value={moduleId} onChange={(event) => onModuleChange?.(event.target.value)}>{modules.filter((item) => item.id !== 'overview').map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>}
            <label className="record-field"><span>{moduleId === 'crm' ? 'Lead or company name' : moduleId === 'hrms' ? 'Employee name' : moduleId === 'work' ? 'Project name' : moduleId === 'finance' ? 'Invoice number' : moduleId === 'procurement' ? 'Request title' : 'Location name'} <i>*</i></span><input autoFocus required value={name} onChange={(event) => { setName(event.target.value); setError('') }} placeholder={moduleId === 'crm' ? 'e.g. Acme Corporation' : moduleId === 'hrms' ? 'e.g. Jordan Lee' : moduleId === 'work' ? 'e.g. Website redesign' : moduleId === 'finance' ? 'e.g. INV-2024-105' : moduleId === 'procurement' ? 'e.g. New laptops' : 'e.g. London office'} /></label>
            <label className="record-field"><span>{detailLabels[moduleId] ?? 'Details'}</span><input value={detail} onChange={(event) => setDetail(event.target.value)} placeholder={moduleId === 'crm' ? 'Account type · Owner' : moduleId === 'hrms' ? 'Job title · Team' : moduleId === 'work' ? 'Department · Contributors' : moduleId === 'finance' ? 'Customer · Due date' : moduleId === 'procurement' ? 'Vendor · Items' : 'City · Country'} /></label>
            <div className="record-field-grid"><label className="record-field"><span>{amountLabels[moduleId] ?? 'Value'}</span><input value={amount} onChange={(event) => setAmount(event.target.value)} placeholder={moduleId === 'work' ? 'e.g. 40%' : moduleId === 'organization' ? 'e.g. 24 people' : moduleId === 'hrms' ? 'e.g. Full-time' : 'e.g. $12,500'} /></label><label className="record-field"><span>Status</span><select value={status} onChange={(event) => setStatus(event.target.value)}>{(statuses[moduleId] ?? ['New', 'Active', 'In review']).map((option) => <option key={option}>{option}</option>)}</select></label></div>
            {error && <p className="record-form-error" role="alert">{error}</p>}
            <div className="record-dialog-actions"><button className="button-secondary" type="button" onClick={onClose}>Cancel</button>{mode === 'edit' && record && <button className="record-delete-link" type="button" onClick={() => onRequestDelete(moduleId, record)}>Delete record</button>}<button className="button-primary" type="submit">{mode === 'edit' ? <><Save size={14} /> Save changes</> : <><Plus size={14} /> Create {entity}</>}</button></div>
          </form>
        )}
      </div>
    </dialog>
  )
}
