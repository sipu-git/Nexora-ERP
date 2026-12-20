'use client'

import { useMemo, useState } from 'react'
import { AlertTriangle, Plus, Save, Trash2 } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  getEnumOptions,
  getFieldLabel,
  getFormFields,
  getRecordTitle,
  getRelationOptions,
} from '../utils/entity-presentation'
import { createMockRecordId, type EntityRecord, type MockDataset, type RecordValue } from '../data/mock-data'
import type { SchemaEntity, SchemaField } from '../types/schema-types'

export type DialogMode = 'create' | 'edit' | 'delete' | 'bulk-delete'

type SchemaRecordDialogProps = {
  mode: DialogMode
  entity: SchemaEntity
  moduleLabel: string
  record: EntityRecord | null
  bulkCount?: number
  dataset: MockDataset
  onClose: () => void
  onSave: (record: EntityRecord) => void
  onConfirmDelete: () => void
}

const LONG_TEXT_FIELDS = new Set(['description', 'note', 'notes', 'details', 'reason', 'address'])

const NATIVE_SELECT_CLASS =
  'h-8 w-full rounded-lg border border-input bg-background px-2.5 text-xs text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30'

function toDateInputValue(value: RecordValue | undefined): string {
  if (typeof value !== 'string' || !value) return ''
  const parsed = Date.parse(value)
  if (Number.isNaN(parsed)) return ''
  return new Date(parsed).toISOString().slice(0, 10)
}

function buildInitialValues(fields: SchemaField[], record: EntityRecord | null, dataset: MockDataset): Record<string, string | boolean> {
  const values: Record<string, string | boolean> = {}
  for (const field of fields) {
    const existing = record?.[field.name]
    if (field.type === 'boolean') {
      values[field.name] = typeof existing === 'boolean' ? existing : field.name === 'isActive' || field.name === 'isPaid'
      continue
    }
    if (field.type === 'datetime') {
      values[field.name] = record ? toDateInputValue(existing) : !field.optional ? '2026-12-19' : ''
      continue
    }
    if (field.type === 'enum') {
      const options = getEnumOptions(field.enumName)
      values[field.name] = typeof existing === 'string' && existing ? existing : !field.optional ? options[0]?.value ?? '' : ''
      continue
    }
    if (field.relation) {
      const options = getRelationOptions(field.relation.targetModel, dataset)
      values[field.name] = typeof existing === 'string' && existing ? existing : !field.optional ? options[0]?.value ?? '' : ''
      continue
    }
    if (existing !== null && existing !== undefined) {
      values[field.name] = String(existing)
    } else if (!record && field.name === 'currencyCode') {
      values[field.name] = 'USD'
    } else {
      values[field.name] = ''
    }
  }
  return values
}

export function SchemaRecordDialog({
  mode,
  entity,
  moduleLabel,
  record,
  bulkCount = 0,
  dataset,
  onClose,
  onSave,
  onConfirmDelete,
}: SchemaRecordDialogProps) {
  const formFields = useMemo(() => getFormFields(entity), [entity])
  const [values, setValues] = useState<Record<string, string | boolean>>(() =>
    buildInitialValues(formFields, record, dataset)
  )
  const [errors, setErrors] = useState<Record<string, string>>({})

  const updateValue = (name: string, next: string | boolean) => {
    setValues((current) => ({ ...current, [name]: next }))
    if (errors[name]) {
      setErrors((current) => {
        const copy = { ...current }
        delete copy[name]
        return copy
      })
    }
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    const payload: EntityRecord = {}

    if (entity.fields.some((f) => f.isId)) {
      payload.id = typeof record?.id === 'string' && record.id ? record.id : createMockRecordId()
    }

    for (const field of entity.fields) {
      if (field.isId) continue
      if (field.name === 'createdAt') {
        payload.createdAt = typeof record?.createdAt === 'string' ? record.createdAt : new Date().toISOString()
        continue
      }
      if (field.isUpdatedAt) {
        payload.updatedAt = new Date().toISOString()
        continue
      }
      if (field.name === 'avatarPath') {
        payload.avatarPath = record?.avatarPath ?? null
        continue
      }
      if (field.name === 'requestedByUserId') {
        payload.requestedByUserId = record?.requestedByUserId ?? dataset.UserProfile?.[0]?.id ?? null
        continue
      }

      const raw = values[field.name]
      const label = getFieldLabel(field.name)

      if (field.type === 'boolean') {
        payload[field.name] = Boolean(raw)
        continue
      }

      const str = typeof raw === 'string' ? raw.trim() : ''
      if (!str) {
        if (!field.optional) {
          nextErrors[field.name] = `${label} is required.`
        } else {
          payload[field.name] = null
        }
        continue
      }

      if (field.type === 'datetime') {
        const parsed = Date.parse(`${str}T09:00:00.000Z`)
        if (Number.isNaN(parsed)) {
          nextErrors[field.name] = `Enter a valid date for ${label.toLowerCase()}.`
        } else {
          payload[field.name] = new Date(parsed).toISOString()
        }
        continue
      }

      if (['int', 'decimal', 'float', 'bigint'].includes(field.type)) {
        const num = Number(str)
        if (Number.isNaN(num)) {
          nextErrors[field.name] = `Enter a valid number for ${label.toLowerCase()}.`
        } else if (field.type === 'int' && !Number.isInteger(num)) {
          nextErrors[field.name] = `${label} must be a whole number.`
        } else {
          payload[field.name] = num
        }
        continue
      }

      if (field.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str)) {
        nextErrors[field.name] = 'Enter a valid email address.'
        continue
      }

      payload[field.name] = str
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onSave(payload)
  }

  const isDelete = mode === 'delete' || mode === 'bulk-delete'
  const recordTitle = record ? getRecordTitle(record, entity, dataset) : ''
  const title =
    mode === 'create'
      ? `New ${entity.label}`
      : mode === 'edit'
        ? `Edit ${entity.label}`
        : mode === 'bulk-delete'
          ? `Delete ${bulkCount} ${entity.label} records`
          : `Delete ${entity.label}`

  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent>
        <DialogHeader className="flex-row items-start gap-3">
          <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${isDelete ? 'bg-destructive/15 text-destructive' : 'bg-accent text-accent-foreground'}`}>
            {isDelete ? <AlertTriangle className="size-4" /> : mode === 'edit' ? <Save className="size-4" /> : <Plus className="size-4" />}
          </span>
          <div className="flex flex-col gap-0.5">
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>
              {isDelete
                ? 'This only removes records from your local preview session.'
                : `${moduleLabel} · Local preview record`}
            </DialogDescription>
          </div>
        </DialogHeader>

        {isDelete ? (
          <>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {mode === 'bulk-delete' ? (
                <>
                  Are you sure you want to remove <strong className="text-foreground">{bulkCount}</strong> selected{' '}
                  {entity.label.toLowerCase()} records from this preview workspace? This action cannot be undone.
                </>
              ) : (
                <>
                  Are you sure you want to remove <strong className="text-foreground">{recordTitle}</strong> from this preview workspace?
                  This action cannot be undone.
                </>
              )}
            </p>
            <DialogFooter>
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={onConfirmDelete}>
                <Trash2 className="size-3.5" /> {mode === 'bulk-delete' ? `Delete ${bulkCount} records` : 'Delete record'}
              </Button>
            </DialogFooter>
          </>
        ) : (
          <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
            {Object.keys(errors).length > 0 && (
              <Alert variant="destructive">
                <AlertTriangle className="size-4" />
                <AlertDescription>
                  Please fix {Object.keys(errors).length} highlighted field
                  {Object.keys(errors).length === 1 ? '' : 's'} before saving.
                </AlertDescription>
              </Alert>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {formFields.map((field) => {
                const id = `field-${field.name}`
                const label = getFieldLabel(field.name)
                const error = errors[field.name]
                const val = values[field.name]
                const isWide = LONG_TEXT_FIELDS.has(field.name) || field.type === 'boolean'

                if (field.type === 'boolean') {
                  return (
                    <div key={field.name} className="sm:col-span-2 flex items-center gap-2 py-1">
                      <Checkbox
                        id={id}
                        checked={Boolean(val)}
                        onCheckedChange={(checked) => updateValue(field.name, Boolean(checked))}
                      />
                      <Label htmlFor={id} className="font-medium cursor-pointer">
                        {label}
                      </Label>
                    </div>
                  )
                }

                if (field.relation) {
                  const options = getRelationOptions(field.relation.targetModel, dataset)
                  return (
                    <div key={field.name} className="flex flex-col gap-1.5">
                      <Label htmlFor={id}>
                        {label} {!field.optional && <span className="text-destructive" aria-hidden="true">*</span>}
                      </Label>
                      <select
                        id={id}
                        className={NATIVE_SELECT_CLASS}
                        value={typeof val === 'string' ? val : ''}
                        aria-invalid={!!error}
                        aria-describedby={error ? `${id}-error` : undefined}
                        onChange={(event) => updateValue(field.name, event.target.value)}
                      >
                        {field.optional && <option value="">None</option>}
                        {options.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {error && (
                        <small id={`${id}-error`} className="text-[11px] text-destructive" role="alert">
                          {error}
                        </small>
                      )}
                    </div>
                  )
                }

                if (field.type === 'enum') {
                  const options = getEnumOptions(field.enumName)
                  return (
                    <div key={field.name} className="flex flex-col gap-1.5">
                      <Label htmlFor={id}>
                        {label} {!field.optional && <span className="text-destructive" aria-hidden="true">*</span>}
                      </Label>
                      <select
                        id={id}
                        className={NATIVE_SELECT_CLASS}
                        value={typeof val === 'string' ? val : ''}
                        aria-invalid={!!error}
                        aria-describedby={error ? `${id}-error` : undefined}
                        onChange={(event) => updateValue(field.name, event.target.value)}
                      >
                        {field.optional && <option value="">Not specified</option>}
                        {options.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {error && (
                        <small id={`${id}-error`} className="text-[11px] text-destructive" role="alert">
                          {error}
                        </small>
                      )}
                    </div>
                  )
                }

                if (LONG_TEXT_FIELDS.has(field.name)) {
                  return (
                    <div key={field.name} className={`flex flex-col gap-1.5 ${isWide ? 'sm:col-span-2' : ''}`}>
                      <Label htmlFor={id}>
                        {label} {!field.optional && <span className="text-destructive" aria-hidden="true">*</span>}
                      </Label>
                      <Textarea
                        id={id}
                        rows={2}
                        value={typeof val === 'string' ? val : ''}
                        aria-invalid={!!error}
                        aria-describedby={error ? `${id}-error` : undefined}
                        placeholder={`Enter ${label.toLowerCase()}`}
                        onChange={(event) => updateValue(field.name, event.target.value)}
                      />
                      {error && (
                        <small id={`${id}-error`} className="text-[11px] text-destructive" role="alert">
                          {error}
                        </small>
                      )}
                    </div>
                  )
                }

                const inputType =
                  field.type === 'datetime'
                    ? 'date'
                    : ['int', 'decimal', 'float', 'bigint'].includes(field.type)
                      ? 'number'
                      : field.name === 'email'
                        ? 'email'
                        : field.name === 'phone'
                          ? 'tel'
                          : 'text'

                return (
                  <div key={field.name} className="flex flex-col gap-1.5">
                    <Label htmlFor={id}>
                      {label} {!field.optional && <span className="text-destructive" aria-hidden="true">*</span>}
                    </Label>
                    <Input
                      id={id}
                      type={inputType}
                      step={field.type === 'decimal' || field.type === 'float' ? 'any' : field.type === 'int' ? '1' : undefined}
                      value={typeof val === 'string' ? val : ''}
                      aria-invalid={!!error}
                      aria-describedby={error ? `${id}-error` : undefined}
                      placeholder={inputType === 'date' ? undefined : `Enter ${label.toLowerCase()}`}
                      onChange={(event) => updateValue(field.name, event.target.value)}
                    />
                    {error && (
                      <small id={`${id}-error`} className="text-[11px] text-destructive" role="alert">
                        {error}
                      </small>
                    )}
                  </div>
                )
              })}
            </div>

            <DialogFooter>
              <Button variant="outline" type="button" onClick={onClose}>
                Cancel
              </Button>
              <Button variant="default" type="submit">
                {mode === 'edit' ? (
                  <>
                    <Save className="size-3.5" /> Save changes
                  </>
                ) : (
                  <>
                    <Plus className="size-3.5" /> Create {entity.label}
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
