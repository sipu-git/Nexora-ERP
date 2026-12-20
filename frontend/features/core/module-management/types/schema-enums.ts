export const schemaEnums: Record<string, readonly string[]> = {
  "MembershipStatus": [
    "INVITED",
    "ACTIVE",
    "SUSPENDED",
    "REMOVED"
  ],
  "AccessScope": [
    "ORGANIZATION",
    "COMPANY"
  ],
  "OrganizationStatus": [
    "ACTIVE",
    "SUSPENDED",
    "CLOSED"
  ],
  "AccountType": [
    "ASSET",
    "LIABILITY",
    "EQUITY",
    "REVENUE",
    "EXPENSE"
  ],
  "NormalBalance": [
    "DEBIT",
    "CREDIT"
  ],
  "PeriodStatus": [
    "OPEN",
    "CLOSED"
  ],
  "JournalStatus": [
    "DRAFT",
    "POSTED",
    "REVERSED"
  ],
  "JournalType": [
    "MANUAL",
    "SUPPLIER_INVOICE",
    "CUSTOMER_INVOICE",
    "SUPPLIER_PAYMENT",
    "CUSTOMER_RECEIPT"
  ],
  "InvoiceStatus": [
    "DRAFT",
    "POSTED",
    "PARTIALLY_PAID",
    "PAID",
    "VOID"
  ],
  "PartnerType": [
    "CUSTOMER",
    "SUPPLIER",
    "BOTH"
  ],
  "PaymentMethod": [
    "BANK_TRANSFER",
    "CASH",
    "CHECK",
    "CARD",
    "OTHER"
  ],
  "SettlementStatus": [
    "DRAFT",
    "POSTED",
    "VOID"
  ],
  "BankTransactionType": [
    "MONEY_IN",
    "MONEY_OUT"
  ],
  "ReconciliationStatus": [
    "IN_PROGRESS",
    "COMPLETED"
  ],
  "EmployeeStatus": [
    "ACTIVE",
    "ON_LEAVE",
    "INACTIVE"
  ],
  "AttendanceEventType": [
    "CHECK_IN",
    "CHECK_OUT"
  ],
  "AttendanceVerificationStatus": [
    "VERIFIED",
    "OUTSIDE_GEOFENCE",
    "LOCATION_UNAVAILABLE",
    "REVIEW_REQUIRED"
  ],
  "LeaveRequestStatus": [
    "PENDING",
    "APPROVED",
    "REJECTED",
    "CANCELLED"
  ],
  "PayrollRunStatus": [
    "DRAFT",
    "APPROVED",
    "PAID",
    "CANCELLED"
  ],
  "JobOpeningStatus": [
    "OPEN",
    "PAUSED",
    "CLOSED"
  ],
  "JobApplicationStatus": [
    "APPLIED",
    "SCREENING",
    "INTERVIEW",
    "OFFERED",
    "HIRED",
    "REJECTED",
    "WITHDRAWN"
  ],
  "OnboardingTaskStatus": [
    "PENDING",
    "COMPLETED",
    "SKIPPED"
  ],
  "InternalOrderStatus": [
    "OPEN",
    "CLOSED",
    "SETTLED",
    "CANCELLED"
  ],
  "BudgetStatus": [
    "DRAFT",
    "APPROVED",
    "CLOSED"
  ],
  "AllocationMethod": [
    "PERCENTAGE"
  ],
  "AllocationRunStatus": [
    "DRAFT",
    "POSTED",
    "CANCELLED"
  ],
  "MaterialType": [
    "STOCKED",
    "CONSUMABLE",
    "SERVICE"
  ],
  "RequisitionStatus": [
    "DRAFT",
    "SUBMITTED",
    "APPROVED",
    "REJECTED",
    "CONVERTED",
    "CANCELLED"
  ],
  "PurchaseOrderStatus": [
    "DRAFT",
    "SENT",
    "PARTIALLY_RECEIVED",
    "RECEIVED",
    "CANCELLED"
  ],
  "GoodsReceiptStatus": [
    "DRAFT",
    "POSTED",
    "CANCELLED"
  ],
  "StockMovementType": [
    "RECEIPT",
    "ISSUE",
    "ADJUSTMENT_IN",
    "ADJUSTMENT_OUT"
  ],
  "ProductionMasterStatus": [
    "DRAFT",
    "ACTIVE",
    "INACTIVE"
  ],
  "ProductionOrderStatus": [
    "DRAFT",
    "PLANNED",
    "RELEASED",
    "IN_PROGRESS",
    "COMPLETED",
    "CANCELLED"
  ],
  "MaterialReservationStatus": [
    "RESERVED",
    "PARTIALLY_ISSUED",
    "ISSUED",
    "RELEASED"
  ],
  "ProductionConfirmationStatus": [
    "POSTED",
    "REVERSED"
  ],
  "ProjectStatus": [
    "PLANNED",
    "ACTIVE",
    "ON_HOLD",
    "COMPLETED",
    "CANCELLED"
  ],
  "WbsStatus": [
    "PLANNED",
    "ACTIVE",
    "COMPLETED",
    "CANCELLED"
  ],
  "ProjectActivityStatus": [
    "PLANNED",
    "IN_PROGRESS",
    "COMPLETED",
    "CANCELLED"
  ],
  "ProjectBudgetStatus": [
    "DRAFT",
    "APPROVED",
    "CLOSED"
  ],
  "TimeEntryStatus": [
    "DRAFT",
    "SUBMITTED",
    "APPROVED",
    "REJECTED"
  ],
  "ProjectSettlementStatus": [
    "DRAFT",
    "POSTED",
    "CANCELLED"
  ],
  "ProjectSettlementTargetType": [
    "CUSTOMER",
    "ASSET",
    "COST_CENTER",
    "INTERNAL_ORDER"
  ],
  "LeadStatus": [
    "NEW",
    "CONTACTED",
    "QUALIFIED",
    "DISQUALIFIED",
    "CONVERTED"
  ],
  "LeadSource": [
    "WEBSITE",
    "REFERRAL",
    "CAMPAIGN",
    "SOCIAL_MEDIA",
    "PARTNER",
    "OTHER"
  ],
  "OpportunityStage": [
    "PROSPECTING",
    "QUALIFICATION",
    "PROPOSAL",
    "NEGOTIATION",
    "WON",
    "LOST"
  ],
  "SalesActivityType": [
    "CALL",
    "EMAIL",
    "MEETING",
    "TASK"
  ],
  "SalesActivityStatus": [
    "PLANNED",
    "COMPLETED",
    "CANCELLED"
  ],
  "QuotationStatus": [
    "DRAFT",
    "SENT",
    "ACCEPTED",
    "REJECTED",
    "EXPIRED"
  ],
  "SalesOrderStatus": [
    "DRAFT",
    "CONFIRMED",
    "PROCESSING",
    "COMPLETED",
    "CANCELLED"
  ]
}
