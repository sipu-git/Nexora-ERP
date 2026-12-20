// Domain-specific, user-facing presentation logic for the ERP workspace.
// Keeps internal schema field names, table names, types, database IDs,
// and foreign-key UUIDs strictly hidden from rendered UI.

import type { EntityRecord, MockDataset } from '../data/mock-data'
import { schemaEnums } from '../api/schema-catalog'
import type { SchemaEntity, SchemaField } from '../types/schema-types'

export type StatusTone = 'success' | 'warning' | 'info' | 'danger' | 'violet' | 'neutral'

export type DisplayItem = {
  key: string
  label: string
  value: string
  isStatus?: boolean
  tone?: StatusTone
}

export type ColumnDef = {
  key: string
  label: string
  kind: 'primary' | 'text' | 'number' | 'currency' | 'date' | 'status' | 'boolean'
  getValue: (row: EntityRecord, dataset: MockDataset) => string
  getSortValue: (row: EntityRecord, dataset: MockDataset) => string | number
  getTone?: (row: EntityRecord) => StatusTone
}

/** Explicit user-friendly labels for all scalar, enum, and relation fields across the ERP. */
const FIELD_LABELS: Record<string, string> = {
  // Common
  name: 'Name',
  displayName: 'Display name',
  avatarPath: 'Avatar',
  slug: 'Workspace handle',
  code: 'Code',
  title: 'Title',
  description: 'Description',
  note: 'Note',
  notes: 'Notes',
  details: 'Details',
  subject: 'Subject',
  reason: 'Reason',
  status: 'Status',
  stage: 'Stage',
  type: 'Type',
  module: 'Area',
  scope: 'Access scope',
  email: 'Email address',
  phone: 'Phone number',
  address: 'Address',
  location: 'Location',
  region: 'Region',
  role: 'Role',
  isActive: 'Active',
  isPaid: 'Paid leave',
  isPrimary: 'Primary contact',
  isReconciled: 'Reconciled',
  currencyCode: 'Currency',
  method: 'Method',
  source: 'Source',
  version: 'Version',
  percentage: 'Allocation %',
  probabilityPercent: 'Win probability',
  lineNumber: 'Line',
  operationNumber: 'Operation #',
  confirmationNumber: 'Confirmation #',
  workCenter: 'Work center',
  plannedMinutes: 'Planned minutes',
  laborMinutes: 'Labor minutes',
  hours: 'Hours',
  plannedHours: 'Planned hours',
  quantity: 'Quantity',
  requiredQuantity: 'Required qty',
  issuedQuantity: 'Issued qty',
  receivedQuantity: 'Received qty',
  plannedQuantity: 'Planned qty',
  completedQuantity: 'Completed qty',
  confirmedQuantity: 'Confirmed qty',
  scrapQuantity: 'Scrap qty',
  outputQuantity: 'Output qty',
  scrapPercent: 'Scrap %',
  minStock: 'Minimum stock',
  amount: 'Amount',
  totalAmount: 'Total amount',
  expectedAmount: 'Expected value',
  taxAmount: 'Tax amount',
  plannedAmount: 'Planned amount',
  unitPrice: 'Unit price',
  unitCost: 'Unit cost',
  lineTotal: 'Line total',
  debit: 'Debit',
  credit: 'Credit',
  grossPay: 'Gross pay',
  deductions: 'Deductions',
  netPay: 'Net pay',
  statementBalance: 'Statement balance',
  bankName: 'Bank name',
  lastFourDigits: 'Account ending',
  normalBalance: 'Normal balance',
  firstName: 'First name',
  lastName: 'Last name',
  fullName: 'Full name',
  companyName: 'Company name',
  employeeNumber: 'Employee number',
  invoiceNumber: 'Invoice number',
  supplierInvoiceNumber: 'Vendor invoice #',
  paymentNumber: 'Payment number',
  receiptNumber: 'Receipt number',
  entryNumber: 'Entry number',
  orderNumber: 'Order number',
  quoteNumber: 'Quote number',
  requisitionNumber: 'Requisition number',
  runNumber: 'Run number',
  referenceNumber: 'Reference',
  targetType: 'Target type',
  targetReference: 'Target reference',
  eventType: 'Event',
  verificationStatus: 'Verification',
  latitude: 'Latitude',
  longitude: 'Longitude',
  radiusMeters: 'Radius (m)',
  accuracyMeters: 'Accuracy (m)',
  distanceFromLocation: 'Distance (m)',
  // Dates
  hireDate: 'Hire date',
  invoiceDate: 'Invoice date',
  dueDate: 'Due date',
  paymentDate: 'Payment date',
  receiptDate: 'Receipt date',
  entryDate: 'Entry date',
  orderDate: 'Order date',
  quoteDate: 'Quote date',
  validUntil: 'Valid until',
  expectedDate: 'Expected date',
  expectedCloseDate: 'Expected close',
  neededBy: 'Needed by',
  statementDate: 'Statement date',
  transactionDate: 'Transaction date',
  settlementDate: 'Settlement date',
  workDate: 'Work date',
  startsOn: 'Start date',
  endsOn: 'End date',
  periodStart: 'Period start',
  periodEnd: 'Period end',
  effectiveFrom: 'Effective from',
  effectiveTo: 'Effective to',
  plannedStart: 'Planned start',
  plannedEnd: 'Planned end',
  occurredAt: 'Occurred on',
  receivedAt: 'Received on',
  confirmedAt: 'Confirmed on',
  postedAt: 'Posted on',
  completedAt: 'Completed on',
  releasedAt: 'Released on',
  reviewedAt: 'Reviewed on',
  submittedAt: 'Submitted on',
  appliedAt: 'Applied on',
  joinedAt: 'Joined on',
  openedAt: 'Opened on',
  closedAt: 'Closed on',
  dueAt: 'Due on',
  // Relationships (rendered as friendly names of linked records)
  organizationId: 'Organization',
  companyId: 'Company',
  userId: 'User',
  userProfileId: 'User profile',
  organizationMemberId: 'Organization member',
  companyMemberId: 'Company member',
  roleId: 'Role',
  permissionId: 'Permission',
  departmentId: 'Department',
  workLocationId: 'Work location',
  employeeId: 'Employee',
  assignedEmployeeId: 'Assigned to',
  ownerEmployeeId: 'Owner',
  projectManagerId: 'Project manager',
  leaveTypeId: 'Leave type',
  payrollRunId: 'Payroll run',
  jobOpeningId: 'Job opening',
  applicantId: 'Applicant',
  chartOfAccountsId: 'Chart of accounts',
  accountId: 'Account',
  fiscalPeriodId: 'Fiscal period',
  journalEntryId: 'Journal entry',
  bankAccountId: 'Bank account',
  reconciliationId: 'Reconciliation',
  supplierId: 'Supplier',
  customerId: 'Customer',
  businessPartnerId: 'Business partner',
  convertedBusinessPartnerId: 'Converted customer',
  supplierInvoiceId: 'Supplier invoice',
  customerInvoiceId: 'Customer invoice',
  costCenterId: 'Cost center',
  senderCostCenterId: 'Sender cost center',
  receiverCostCenterId: 'Receiver cost center',
  profitCenterId: 'Profit center',
  internalOrderId: 'Internal order',
  profitabilitySegmentId: 'Profitability segment',
  budgetId: 'Budget',
  allocationRuleId: 'Allocation rule',
  costAllocationRunId: 'Allocation run',
  unitId: 'Unit of measure',
  materialId: 'Material',
  finishedMaterialId: 'Finished material',
  componentMaterialId: 'Component material',
  warehouseId: 'Warehouse',
  outputWarehouseId: 'Output warehouse',
  purchaseRequisitionId: 'Requisition',
  requisitionLineId: 'Requisition line',
  purchaseOrderId: 'Purchase order',
  purchaseOrderLineId: 'Purchase order line',
  goodsReceiptId: 'Goods receipt',
  goodsReceiptLineId: 'Goods receipt line',
  billOfMaterialsId: 'Bill of materials',
  billOfMaterialComponentId: 'BOM component',
  routingId: 'Routing',
  routingOperationId: 'Operation',
  productionOrderId: 'Production order',
  productionOrderComponentId: 'Order component',
  productionConfirmationId: 'Confirmation',
  projectId: 'Project',
  wbsElementId: 'Work breakdown item',
  parentId: 'Parent item',
  activityId: 'Activity',
  projectBudgetId: 'Project budget',
  leadId: 'Lead',
  opportunityId: 'Opportunity',
  quotationId: 'Quotation',
  salesOrderId: 'Sales order',
  requestedByUserId: 'Requested by',
}

/** Friendly descriptions for each ERP model view. */
const MODEL_DESCRIPTIONS: Record<string, string> = {
  UserProfile: 'Directory of user profiles participating in the workspace.',
  Organization: 'Top-level tenant organizations and operating status.',
  Role: 'Role definitions scoped to organizations or individual companies.',
  Permission: 'Access capabilities grouped by business domain.',
  RolePermission: 'Active permission grants attached to workspace roles.',
  OrganizationMember: 'People linked to each organization and membership state.',
  CompanyMember: 'Company-level access assignments for organization members.',
  OrganizationRoleAssignment: 'Roles granted at the organization level.',
  CompanyRoleAssignment: 'Roles granted within specific operating companies.',
  Company: 'Legal entities and operating locations across your organization.',
  BusinessPartner: 'Customers, suppliers, and dual-role trading partners.',
  Department: 'Organizational teams used for staffing and reporting.',
  WorkLocation: 'Authorized offices and plants for attendance tracking.',
  Employee: 'Staff directory, department assignments, and employment status.',
  AttendanceEvent: 'Check-in and check-out events with location verification.',
  LeaveType: 'Approved categories for paid and unpaid time off.',
  LeaveRequest: 'Employee time-off submissions and review progress.',
  OnboardingTask: 'Checklist items guiding new-hire readiness.',
  PayrollRun: 'Scheduled payroll cycles across operating companies.',
  PayrollLine: 'Individual gross pay, deductions, and net disbursements.',
  JobOpening: 'Active and closed recruiting requisitions by department.',
  Applicant: 'Prospective candidates in the hiring pipeline.',
  JobApplication: 'Candidate applications linked to open positions.',
  ChartOfAccounts: 'Structured account hierarchies for statutory reporting.',
  Account: 'General ledger accounts classified by type and balance.',
  FiscalPeriod: 'Open and closed accounting periods for journal posting.',
  JournalEntry: 'Double-entry accounting journals across ledger workflows.',
  JournalLine: 'Debit and credit postings with cost and project tags.',
  BankAccount: 'Operating and reserve bank accounts linked to the ledger.',
  BankReconciliation: 'Statement balances reconciled against recorded activity.',
  BankTransaction: 'Incoming and outgoing bank cash movements.',
  SupplierInvoice: 'Vendor bills tracked from draft through settlement.',
  SupplierInvoiceLine: 'Expense and tax breakdown on supplier invoices.',
  SupplierPayment: 'Outgoing payments settling supplier obligations.',
  CustomerInvoice: 'Customer billing documents and collection status.',
  CustomerInvoiceLine: 'Revenue and tax line items billed to customers.',
  CustomerReceipt: 'Incoming customer payments applied to open invoices.',
  ProfitCenter: 'Revenue-generating divisions monitored for margin.',
  CostCenter: 'Operational departments tracking overhead and spend.',
  InternalOrder: 'Temporary initiatives and capital or compliance tracking.',
  Budget: 'Company operating budgets and approval status.',
  BudgetLine: 'Planned amounts by period, account, and cost object.',
  AllocationRule: 'Rules governing internal overhead cost distribution.',
  AllocationRuleLine: 'Percentage splits to receiving cost centers.',
  CostAllocationRun: 'Executed or draft overhead allocation batches.',
  CostAllocationEntry: 'Sender-to-receiver internal cost allocation postings.',
  ProfitabilitySegment: 'Product, customer, and regional margin segments.',
  UnitOfMeasure: 'Standard counting and weight units for inventory.',
  Material: 'Stocked products, consumables, and service items.',
  Warehouse: 'Physical storage locations for raw and finished goods.',
  PurchaseRequisition: 'Internal purchase requests awaiting sourcing.',
  PurchaseRequisitionLine: 'Requested materials and quantities per requisition.',
  PurchaseOrder: 'Approved supplier commitments and receipt tracking.',
  PurchaseOrderLine: 'Ordered quantities, receipts, and unit pricing.',
  GoodsReceipt: 'Incoming shipment records matched to purchase orders.',
  GoodsReceiptLine: 'Received item quantities allocated to warehouses.',
  MaterialReservation: 'Inventory reserved for scheduled production builds.',
  StockMovement: 'Ledger of material receipts, issues, and adjustments.',
  BillOfMaterials: 'Structured component recipes for manufactured items.',
  BillOfMaterialComponent: 'Component quantities and scrap allowances.',
  Routing: 'Manufacturing process sequences by finished item.',
  RoutingOperation: 'Work-center steps and planned operation durations.',
  ProductionOrder: 'Scheduled manufacturing runs from plan to completion.',
  ProductionOrderComponent: 'Required and issued components per production order.',
  ProductionConfirmation: 'Recorded output, scrap, and labor confirmations.',
  Project: 'Customer engagements and internal delivery initiatives.',
  ProjectMember: 'Team members and roles assigned to projects.',
  WbsElement: 'Work breakdown structure hierarchy for delivery tracking.',
  ProjectActivity: 'Scheduled tasks, assignees, and planned hours.',
  ProjectTimeEntry: 'Logged work hours submitted for project approval.',
  ProjectBudget: 'Baseline and draft cost plans for active projects.',
  ProjectBudgetLine: 'Planned spend distributed by work package and period.',
  ProjectSettlement: 'Cost settlements from projects to target accounts.',
  Lead: 'Inbound prospects qualified before opportunity creation.',
  CustomerContact: 'Key commercial contacts at partner organizations.',
  Opportunity: 'Active sales deals tracked across pipeline stages.',
  SalesActivity: 'Calls, emails, meetings, and follow-up tasks.',
  Quotation: 'Formal commercial offers sent to customers.',
  QuotationLine: 'Quoted items, quantities, and unit pricing.',
  SalesOrder: 'Confirmed customer orders queued for fulfillment.',
  SalesOrderLine: 'Ordered products, quantities, and line totals.',
}

const CURRENCY_FIELDS = new Set([
  'amount',
  'totalAmount',
  'taxAmount',
  'plannedAmount',
  'unitPrice',
  'unitCost',
  'lineTotal',
  'debit',
  'credit',
  'grossPay',
  'deductions',
  'netPay',
  'statementBalance',
  'expectedAmount',
])

const HIDDEN_TECHNICAL_FIELDS = new Set(['id', 'createdAt', 'updatedAt', 'avatarPath'])

export function getFieldLabel(fieldName: string): string {
  return FIELD_LABELS[fieldName] ?? 'Detail'
}

export function getModelDescription(entity: SchemaEntity, moduleDescription: string): string {
  return MODEL_DESCRIPTIONS[entity.name] ?? moduleDescription
}

export function formatEnumLabel(value: unknown): string {
  if (typeof value !== 'string' || !value.trim()) return '—'
  return value
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function getStatusTone(value: unknown): StatusTone {
  if (typeof value !== 'string') return 'neutral'
  const v = value.toUpperCase()
  if (['ACTIVE', 'APPROVED', 'PAID', 'POSTED', 'COMPLETED', 'RECEIVED', 'WON', 'ACCEPTED', 'HIRED', 'VERIFIED', 'OPEN', 'CONFIRMED', 'CONVERTED'].includes(v)) {
    return 'success'
  }
  if (['PENDING', 'DRAFT', 'INVITED', 'IN_PROGRESS', 'PARTIALLY_PAID', 'PARTIALLY_RECEIVED', 'SUBMITTED', 'PROPOSAL', 'SENT', 'RESERVED', 'ON_LEAVE', 'ON_HOLD', 'REVIEW_REQUIRED', 'PROCESSING', 'SCREENING'].includes(v)) {
    return 'warning'
  }
  if (['QUALIFICATION', 'QUALIFIED', 'INTERVIEW', 'OFFERED', 'PLANNED', 'NEW', 'PROSPECTING', 'NEGOTIATION', 'RELEASED', 'CHECK_IN', 'CHECK_OUT'].includes(v)) {
    return 'info'
  }
  if (['SUSPENDED', 'CLOSED', 'REJECTED', 'CANCELLED', 'LOST', 'REMOVED', 'REVERSED', 'OUTSIDE_GEOFENCE', 'LOCATION_UNAVAILABLE', 'WITHDRAWN', 'INACTIVE', 'SKIPPED'].includes(v)) {
    return 'danger'
  }
  return 'violet'
}

export function formatDate(value: unknown): string {
  if (typeof value !== 'string' || !value) return '—'
  const parsed = Date.parse(value)
  if (Number.isNaN(parsed)) return '—'
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(parsed))
}

export function formatCurrency(value: unknown, currencyCode = 'USD'): string {
  if (typeof value !== 'number' || Number.isNaN(value)) return '—'
  const code = typeof currencyCode === 'string' && /^[A-Z]{3}$/.test(currencyCode) ? currencyCode : 'USD'
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: code, maximumFractionDigits: value % 1 === 0 ? 0 : 2 }).format(value)
  } catch {
    return `$${value.toLocaleString('en-US')}`
  }
}

export function formatNumber(value: unknown): string {
  if (typeof value !== 'number' || Number.isNaN(value)) return '—'
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value)
}

function getRowCurrency(row: EntityRecord): string {
  return typeof row.currencyCode === 'string' && /^[A-Z]{3}$/.test(row.currencyCode) ? row.currencyCode : 'USD'
}

/** Produce a friendly human title for any record without ever exposing raw IDs. */
export function getRecordTitle(row: EntityRecord, entity: SchemaEntity, dataset?: MockDataset): string {
  if (typeof row.firstName === 'string' && typeof row.lastName === 'string') {
    return `${row.firstName} ${row.lastName}`.trim()
  }
  const preferredKeys = [
    'name',
    'displayName',
    'fullName',
    'title',
    'subject',
    'invoiceNumber',
    'orderNumber',
    'quoteNumber',
    'requisitionNumber',
    'receiptNumber',
    'paymentNumber',
    'entryNumber',
    'runNumber',
    'employeeNumber',
    'code',
    'description',
  ]
  for (const key of preferredKeys) {
    const val = row[key]
    if (typeof val === 'string' && val.trim()) return val.trim()
  }
  if (typeof row.confirmationNumber === 'number') return `Confirmation #${row.confirmationNumber}`
  if (typeof row.lineNumber === 'number') {
    return typeof row.description === 'string' && row.description
      ? row.description
      : `Line ${row.lineNumber}`
  }
  if (dataset && entity.name === 'RolePermission') {
    const role = resolveRelatedLabel('Role', row.roleId, dataset)
    const perm = resolveRelatedLabel('Permission', row.permissionId, dataset)
    return `${role} · ${perm}`
  }
  if (dataset) {
    if (row.employeeId) return resolveRelatedLabel('Employee', row.employeeId, dataset)
    if (row.materialId) return resolveRelatedLabel('Material', row.materialId, dataset)
    if (row.componentMaterialId) return resolveRelatedLabel('Material', row.componentMaterialId, dataset)
    if (row.bankAccountId) return resolveRelatedLabel('BankAccount', row.bankAccountId, dataset)
    if (row.projectId) return resolveRelatedLabel('Project', row.projectId, dataset)
    if (row.organizationMemberId) return resolveRelatedLabel('OrganizationMember', row.organizationMemberId, dataset)
    if (row.companyMemberId) return resolveRelatedLabel('CompanyMember', row.companyMemberId, dataset)
    if (row.userId) return resolveRelatedLabel('UserProfile', row.userId, dataset)
    if (row.applicantId) return resolveRelatedLabel('Applicant', row.applicantId, dataset)
    if (row.accountId) return resolveRelatedLabel('Account', row.accountId, dataset)
    if (row.allocationRuleId) return resolveRelatedLabel('AllocationRule', row.allocationRuleId, dataset)
    if (row.receiverCostCenterId) return resolveRelatedLabel('CostCenter', row.receiverCostCenterId, dataset)
  }
  if (typeof row.version === 'number') return `Version ${row.version}`
  return `${entity.label} record`
}

/** Resolve a foreign-key UUID to the target record's human-friendly title. */
export function resolveRelatedLabel(targetModel: string, value: unknown, dataset: MockDataset): string {
  if (typeof value !== 'string' || !value) return '—'
  const rows = dataset[targetModel]
  if (!rows) return 'Linked record'
  const found = rows.find((item) => item.id === value)
  if (!found) return 'Linked record'
  if (typeof found.firstName === 'string' && typeof found.lastName === 'string') {
    return `${found.firstName} ${found.lastName}`.trim()
  }
  for (const key of ['name', 'displayName', 'fullName', 'title', 'subject', 'orderNumber', 'invoiceNumber', 'quoteNumber', 'requisitionNumber', 'receiptNumber', 'entryNumber', 'runNumber', 'code']) {
    if (typeof found[key] === 'string' && found[key]) return String(found[key])
  }
  if (found.userId && targetModel === 'OrganizationMember') {
    return resolveRelatedLabel('UserProfile', found.userId, dataset)
  }
  if (found.organizationMemberId && targetModel === 'CompanyMember') {
    return resolveRelatedLabel('OrganizationMember', found.organizationMemberId, dataset)
  }
  if (found.finishedMaterialId && targetModel === 'BillOfMaterials') {
    return `${resolveRelatedLabel('Material', found.finishedMaterialId, dataset)} (v${String(found.version ?? 1)})`
  }
  if (typeof found.lineNumber === 'number') return `Line ${found.lineNumber}`
  if (typeof found.confirmationNumber === 'number') return `Confirmation #${found.confirmationNumber}`
  return 'Linked record'
}

export function formatFieldValue(field: SchemaField, row: EntityRecord, dataset: MockDataset): string {
  const value = row[field.name]
  if (value === null || value === undefined || value === '') return '—'
  if (field.relation) return resolveRelatedLabel(field.relation.targetModel, value, dataset)
  if (field.type === 'boolean') return value ? 'Yes' : 'No'
  if (field.type === 'enum') return formatEnumLabel(value)
  if (field.type === 'datetime') return formatDate(value)
  if (['decimal', 'int', 'float', 'bigint'].includes(field.type)) {
    if (CURRENCY_FIELDS.has(field.name)) return formatCurrency(value, getRowCurrency(row))
    if (field.name === 'probabilityPercent' || field.name === 'percentage' || field.name === 'scrapPercent') {
      return `${formatNumber(value)}%`
    }
    return formatNumber(value)
  }
  return String(value)
}

export function isStatusLikeField(field: SchemaField): boolean {
  return field.type === 'enum' && /status|stage|verification/i.test(field.name)
}

export function getPrimaryStatusField(entity: SchemaEntity): SchemaField | undefined {
  return (
    entity.fields.find((f) => f.type === 'enum' && /^(status|stage|verificationStatus)$/i.test(f.name)) ??
    entity.fields.find((f) => f.type === 'enum')
  )
}

/** Build safe, domain-specific table columns for any entity (max 5 data columns + actions). */
export function getTableColumns(entity: SchemaEntity): ColumnDef[] {
  const columns: ColumnDef[] = [
    {
      key: '__primary__',
      label: entity.label,
      kind: 'primary',
      getValue: (row, ds) => getRecordTitle(row, entity, ds),
      getSortValue: (row, ds) => getRecordTitle(row, entity, ds).toLowerCase(),
    },
  ]

  const candidates = entity.fields.filter(
    (f) =>
      !HIDDEN_TECHNICAL_FIELDS.has(f.name) &&
      f.name !== 'name' &&
      f.name !== 'displayName' &&
      f.name !== 'fullName' &&
      f.name !== 'firstName' &&
      f.name !== 'lastName' &&
      f.name !== 'title' &&
      f.name !== 'currencyCode'
  )

  const used = new Set<string>()
  const pick = (predicate: (f: SchemaField) => boolean) => {
    const found = candidates.find((f) => !used.has(f.name) && predicate(f))
    if (found) used.add(found.name)
    return found
  }

  // Prefer: secondary context (relation or descriptive string), metric (currency/number), date, status
  const secondary =
    pick((f) => f.relation !== undefined && f.name !== 'organizationId' && f.name !== 'companyId') ??
    pick((f) => f.type === 'string' && /email|description|code|region|location|role|module|workCenter|bankName|subject|targetReference/i.test(f.name)) ??
    pick((f) => f.relation !== undefined)

  const metric =
    pick((f) => CURRENCY_FIELDS.has(f.name)) ??
    pick((f) => ['decimal', 'int', 'float'].includes(f.type))

  const dateCol = pick((f) => f.type === 'datetime')
  const statusCol = pick((f) => isStatusLikeField(f)) ?? pick((f) => f.type === 'enum') ?? pick((f) => f.name === 'isActive' || f.name === 'isReconciled' || f.name === 'isPaid')

  const makeCol = (field: SchemaField): ColumnDef => {
    const kind: ColumnDef['kind'] = isStatusLikeField(field)
      ? 'status'
      : field.type === 'boolean'
        ? 'boolean'
        : field.type === 'datetime'
          ? 'date'
          : CURRENCY_FIELDS.has(field.name)
            ? 'currency'
            : ['decimal', 'int', 'float'].includes(field.type)
              ? 'number'
              : 'text'
    return {
      key: field.name,
      label: getFieldLabel(field.name),
      kind,
      getValue: (row, ds) => formatFieldValue(field, row, ds),
      getSortValue: (row, ds) => {
        const raw = row[field.name]
        if (typeof raw === 'number') return raw
        if (typeof raw === 'boolean') return raw ? 1 : 0
        if (field.type === 'datetime' && typeof raw === 'string') return Date.parse(raw) || 0
        return formatFieldValue(field, row, ds).toLowerCase()
      },
      getTone: isStatusLikeField(field) ? (row) => getStatusTone(row[field.name]) : undefined,
    }
  }

  if (secondary) columns.push(makeCol(secondary))
  if (metric) columns.push(makeCol(metric))
  if (dateCol) columns.push(makeCol(dateCol))
  if (statusCol) columns.push(makeCol(statusCol))

  return columns
}

/** Build safe user-facing details list for the Record Details Drawer (no IDs, no raw keys, no raw object dump). */
export function getDetailItems(entity: SchemaEntity, row: EntityRecord, dataset: MockDataset): DisplayItem[] {
  return entity.fields
    .filter((f) => !HIDDEN_TECHNICAL_FIELDS.has(f.name) && f.name !== 'requestedByUserId')
    .map((f) => {
      const status = isStatusLikeField(f)
      return {
        key: f.name,
        label: getFieldLabel(f.name),
        value: formatFieldValue(f, row, dataset),
        isStatus: status,
        tone: status ? getStatusTone(row[f.name]) : undefined,
      }
    })
}

/** Safe text string used ONLY for client-side search (never contains IDs, FKs, or JSON keys). */
export function getSearchText(entity: SchemaEntity, row: EntityRecord, dataset: MockDataset): string {
  const parts: string[] = [getRecordTitle(row, entity, dataset)]
  for (const field of entity.fields) {
    if (HIDDEN_TECHNICAL_FIELDS.has(field.name)) continue
    parts.push(formatFieldValue(field, row, dataset))
  }
  return parts.join(' ').toLowerCase()
}

/** Fields editable in Create / Edit forms (hides internal IDs and auto timestamps). */
export function getFormFields(entity: SchemaEntity): SchemaField[] {
  return entity.fields.filter(
    (f) => !f.isId && !f.isUpdatedAt && f.name !== 'createdAt' && f.name !== 'avatarPath' && f.name !== 'requestedByUserId'
  )
}

/** Options for enum dropdowns with human-friendly labels. */
export function getEnumOptions(enumName: string | undefined): { value: string; label: string }[] {
  if (!enumName) return []
  const values = schemaEnums[enumName] ?? []
  return values.map((v) => ({ value: v, label: formatEnumLabel(v) }))
}

/** Safe options for foreign-key selectors showing friendly target names. */
export function getRelationOptions(targetModel: string, dataset: MockDataset): { value: string; label: string }[] {
  const rows = dataset[targetModel] ?? []
  return rows
    .filter((row) => typeof row.id === 'string' && row.id.length > 0)
    .map((row) => ({
      value: String(row.id),
      label: resolveRelatedLabel(targetModel, row.id, dataset),
    }))
}

/** Export visible user-facing rows as a safe CSV download (no raw IDs, FKs, or internal field names). */
export function exportRecordsToCsv(
  entity: SchemaEntity,
  rows: EntityRecord[],
  dataset: MockDataset,
  columns: ColumnDef[]
): void {
  const escape = (val: string) => `"${val.replaceAll('"', '""')}"`
  const header = columns.map((col) => escape(col.label)).join(',')
  const body = rows.map((row) => columns.map((col) => escape(col.getValue(row, dataset))).join(','))
  const csv = [header, ...body].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${entity.source}-preview.csv`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
