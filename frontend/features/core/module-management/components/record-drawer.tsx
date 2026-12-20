'use client'

import { Pencil, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { getDetailItems, getRecordTitle } from '../utils/entity-presentation'
import type { EntityRecord, MockDataset } from '../data/mock-data'
import type { SchemaEntity } from '../types/schema-types'

type RecordDrawerProps = {
  entity: SchemaEntity
  moduleLabel: string
  record: EntityRecord
  dataset: MockDataset
  onClose: () => void
  onEdit: (record: EntityRecord) => void
  onDelete: (record: EntityRecord) => void
}

export function RecordDrawer({
  entity,
  moduleLabel,
  record,
  dataset,
  onClose,
  onEdit,
  onDelete,
}: RecordDrawerProps) {
  const title = getRecordTitle(record, entity, dataset)
  const items = getDetailItems(entity, record, dataset)
  const statusItem = items.find((item) => item.isStatus)
  const regularItems = items.filter((item) => !item.isStatus)

  return (
    <Sheet open onOpenChange={(open) => { if (!open) onClose() }}>
      <SheetContent side="right">
        <SheetHeader>
          <Badge variant="violet" className="mb-1">
            {moduleLabel} · Local preview
          </Badge>
          <span className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
            {entity.label}
          </span>
          <SheetTitle className="break-words">{title}</SheetTitle>
          <SheetDescription className="sr-only">
            Details for {title} in {entity.label}.
          </SheetDescription>
          {statusItem && (
            <Badge variant={statusItem.tone ?? 'neutral'} className="mt-1">
              <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
              {statusItem.value}
            </Badge>
          )}
        </SheetHeader>

        <Separator />

        <dl className="flex flex-col divide-y divide-border">
          {regularItems.map((item) => (
            <div key={item.key} className="grid gap-1 py-3">
              <dt className="text-[11px] font-medium text-muted-foreground">{item.label}</dt>
              <dd className="text-xs font-medium text-foreground break-words">{item.value}</dd>
            </div>
          ))}
        </dl>

        <SheetFooter>
          <Button variant="default" onClick={() => onEdit(record)}>
            <Pencil className="size-3.5" /> Edit record
          </Button>
          <Button variant="destructive" onClick={() => onDelete(record)}>
            <Trash2 className="size-3.5" /> Delete
          </Button>
          <Button variant="outline" className="sm:ml-auto w-full sm:w-auto" onClick={onClose}>
            Close
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
