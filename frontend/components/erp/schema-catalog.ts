// Internal metadata generated from server/shared/prisma. Do not render raw field names, types, or IDs in the UI.
// Run `node scripts/generate-schema-catalog.mjs` from frontend.
export type SchemaRelation = { targetModel: string; targetField: string }
export type SchemaField = {
  name: string
  type: 'string' | 'int' | 'bigint' | 'float' | 'decimal' | 'boolean' | 'datetime' | 'json' | 'bytes' | 'enum'
  enumName?: string
  optional: boolean
  default: boolean
  isId: boolean
  isUpdatedAt: boolean
  relation?: SchemaRelation
}
export type SchemaEntity = { id: string; name: string; label: string; source: string; fields: SchemaField[] }
export type SchemaModule = { id: string; label: string; description: string; entities: SchemaEntity[] }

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

export const schemaModules: SchemaModule[] = [
  {
    "id": "auth",
    "label": "auth",
    "description": "Users, roles, permissions, and tenant structure",
    "entities": [
      {
        "id": "userProfile",
        "name": "UserProfile",
        "label": "User Profile",
        "source": "auth",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "displayName",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "avatarPath",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "updatedAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": true
          }
        ]
      },
      {
        "id": "organizationRoleAssignment",
        "name": "OrganizationRoleAssignment",
        "label": "Organization Role Assignment",
        "source": "member-role",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "organizationId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Role",
              "targetField": "organizationId"
            }
          },
          {
            "name": "organizationMemberId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "OrganizationMember",
              "targetField": "id"
            }
          },
          {
            "name": "roleId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Role",
              "targetField": "id"
            }
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "companyRoleAssignment",
        "name": "CompanyRoleAssignment",
        "label": "Company Role Assignment",
        "source": "member-role",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "organizationId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Role",
              "targetField": "organizationId"
            }
          },
          {
            "name": "companyMemberId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "CompanyMember",
              "targetField": "id"
            }
          },
          {
            "name": "roleId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Role",
              "targetField": "id"
            }
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "organizationMember",
        "name": "OrganizationMember",
        "label": "Organization Member",
        "source": "organization-member",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "organizationId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Organization",
              "targetField": "id"
            }
          },
          {
            "name": "userId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "UserProfile",
              "targetField": "id"
            }
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "MembershipStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "updatedAt",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": true
          }
        ]
      },
      {
        "id": "companyMember",
        "name": "CompanyMember",
        "label": "Company Member",
        "source": "organization-member",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "organizationId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "OrganizationMember",
              "targetField": "organizationId"
            }
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "organizationMemberId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "OrganizationMember",
              "targetField": "id"
            }
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "MembershipStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "organization",
        "name": "Organization",
        "label": "Organization",
        "source": "organization",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "slug",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "OrganizationStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "updatedAt",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": true
          }
        ]
      },
      {
        "id": "permission",
        "name": "Permission",
        "label": "Permission",
        "source": "permission",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "module",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "rolePermission",
        "name": "RolePermission",
        "label": "Role Permission",
        "source": "role-permission",
        "fields": [
          {
            "name": "roleId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Role",
              "targetField": "id"
            }
          },
          {
            "name": "permissionId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Permission",
              "targetField": "id"
            }
          }
        ]
      },
      {
        "id": "role",
        "name": "Role",
        "label": "Role",
        "source": "role",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "organizationId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Organization",
              "targetField": "id"
            }
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "scope",
            "type": "enum",
            "enumName": "AccessScope",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "updatedAt",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": true
          }
        ]
      }
    ]
  },
  {
    "id": "finance-accounting",
    "label": "finance-accounting",
    "description": "General ledger, receivables, payables, and banking",
    "entities": [
      {
        "id": "supplierInvoice",
        "name": "SupplierInvoice",
        "label": "Supplier Invoice",
        "source": "accounts-payable",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "supplierId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BusinessPartner",
              "targetField": "id"
            }
          },
          {
            "name": "journalEntryId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "JournalEntry",
              "targetField": "id"
            }
          },
          {
            "name": "invoiceNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "supplierInvoiceNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "invoiceDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "dueDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "InvoiceStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "currencyCode",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "totalAmount",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "supplierInvoiceLine",
        "name": "SupplierInvoiceLine",
        "label": "Supplier Invoice Line",
        "source": "accounts-payable",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "supplierInvoiceId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "SupplierInvoice",
              "targetField": "id"
            }
          },
          {
            "name": "accountId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Account",
              "targetField": "id"
            }
          },
          {
            "name": "lineNumber",
            "type": "int",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "amount",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "taxAmount",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "supplierPayment",
        "name": "SupplierPayment",
        "label": "Supplier Payment",
        "source": "accounts-payable",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "supplierInvoiceId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "SupplierInvoice",
              "targetField": "id"
            }
          },
          {
            "name": "journalEntryId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "JournalEntry",
              "targetField": "id"
            }
          },
          {
            "name": "bankAccountId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BankAccount",
              "targetField": "id"
            }
          },
          {
            "name": "paymentNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "paymentDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "method",
            "type": "enum",
            "enumName": "PaymentMethod",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "SettlementStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "amount",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "customerInvoice",
        "name": "CustomerInvoice",
        "label": "Customer Invoice",
        "source": "accounts-receivable",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "customerId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BusinessPartner",
              "targetField": "id"
            }
          },
          {
            "name": "salesOrderId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "SalesOrder",
              "targetField": "id"
            }
          },
          {
            "name": "journalEntryId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "JournalEntry",
              "targetField": "id"
            }
          },
          {
            "name": "invoiceNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "invoiceDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "dueDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "InvoiceStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "currencyCode",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "totalAmount",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "customerInvoiceLine",
        "name": "CustomerInvoiceLine",
        "label": "Customer Invoice Line",
        "source": "accounts-receivable",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "customerInvoiceId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "CustomerInvoice",
              "targetField": "id"
            }
          },
          {
            "name": "accountId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Account",
              "targetField": "id"
            }
          },
          {
            "name": "lineNumber",
            "type": "int",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "amount",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "taxAmount",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "customerReceipt",
        "name": "CustomerReceipt",
        "label": "Customer Receipt",
        "source": "accounts-receivable",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "customerInvoiceId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "CustomerInvoice",
              "targetField": "id"
            }
          },
          {
            "name": "journalEntryId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "JournalEntry",
              "targetField": "id"
            }
          },
          {
            "name": "bankAccountId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BankAccount",
              "targetField": "id"
            }
          },
          {
            "name": "receiptNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "receiptDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "method",
            "type": "enum",
            "enumName": "PaymentMethod",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "SettlementStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "amount",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "bankAccount",
        "name": "BankAccount",
        "label": "Bank Account",
        "source": "bank-management",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "accountId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Account",
              "targetField": "id"
            }
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "bankName",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "lastFourDigits",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "currencyCode",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isActive",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "bankTransaction",
        "name": "BankTransaction",
        "label": "Bank Transaction",
        "source": "bank-management",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "bankAccountId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BankAccount",
              "targetField": "id"
            }
          },
          {
            "name": "journalEntryId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "JournalEntry",
              "targetField": "id"
            }
          },
          {
            "name": "reconciliationId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BankReconciliation",
              "targetField": "id"
            }
          },
          {
            "name": "transactionDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "type",
            "type": "enum",
            "enumName": "BankTransactionType",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "amount",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isReconciled",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "bankReconciliation",
        "name": "BankReconciliation",
        "label": "Bank Reconciliation",
        "source": "bank-management",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "bankAccountId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BankAccount",
              "targetField": "id"
            }
          },
          {
            "name": "statementDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "statementBalance",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "ReconciliationStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "completedAt",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "chartOfAccounts",
        "name": "ChartOfAccounts",
        "label": "Chart Of Accounts",
        "source": "chart-of-accounts",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "account",
        "name": "Account",
        "label": "Account",
        "source": "chart-of-accounts",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "chartOfAccountsId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "ChartOfAccounts",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "type",
            "type": "enum",
            "enumName": "AccountType",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "normalBalance",
            "type": "enum",
            "enumName": "NormalBalance",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isActive",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "fiscalPeriod",
        "name": "FiscalPeriod",
        "label": "Fiscal Period",
        "source": "general-ledger",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "startsOn",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "endsOn",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "PeriodStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "journalEntry",
        "name": "JournalEntry",
        "label": "Journal Entry",
        "source": "general-ledger",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "fiscalPeriodId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "FiscalPeriod",
              "targetField": "id"
            }
          },
          {
            "name": "entryNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "entryDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "type",
            "type": "enum",
            "enumName": "JournalType",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "JournalStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "currencyCode",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "postedAt",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "journalLine",
        "name": "JournalLine",
        "label": "Journal Line",
        "source": "general-ledger",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "journalEntryId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "JournalEntry",
              "targetField": "id"
            }
          },
          {
            "name": "accountId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Account",
              "targetField": "id"
            }
          },
          {
            "name": "costCenterId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "CostCenter",
              "targetField": "id"
            }
          },
          {
            "name": "profitCenterId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "ProfitCenter",
              "targetField": "id"
            }
          },
          {
            "name": "internalOrderId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "InternalOrder",
              "targetField": "id"
            }
          },
          {
            "name": "profitabilitySegmentId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "ProfitabilitySegment",
              "targetField": "id"
            }
          },
          {
            "name": "wbsElementId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "WbsElement",
              "targetField": "id"
            }
          },
          {
            "name": "lineNumber",
            "type": "int",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "debit",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "credit",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      }
    ]
  },
  {
    "id": "hcm",
    "label": "hcm",
    "description": "Employee lifecycle, attendance, leave, payroll, and recruiting",
    "entities": [
      {
        "id": "workLocation",
        "name": "WorkLocation",
        "label": "Work Location",
        "source": "attendance",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "address",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "latitude",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "longitude",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "radiusMeters",
            "type": "int",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isActive",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "attendanceEvent",
        "name": "AttendanceEvent",
        "label": "Attendance Event",
        "source": "attendance",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "employeeId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Employee",
              "targetField": "id"
            }
          },
          {
            "name": "workLocationId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "WorkLocation",
              "targetField": "id"
            }
          },
          {
            "name": "eventType",
            "type": "enum",
            "enumName": "AttendanceEventType",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "occurredAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "latitude",
            "type": "decimal",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "longitude",
            "type": "decimal",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "accuracyMeters",
            "type": "decimal",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "distanceFromLocation",
            "type": "decimal",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "verificationStatus",
            "type": "enum",
            "enumName": "AttendanceVerificationStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "note",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "department",
        "name": "Department",
        "label": "Department",
        "source": "department",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isActive",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "employee",
        "name": "Employee",
        "label": "Employee",
        "source": "employee",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "departmentId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Department",
              "targetField": "id"
            }
          },
          {
            "name": "userProfileId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "UserProfile",
              "targetField": "id"
            }
          },
          {
            "name": "employeeNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "firstName",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "lastName",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "email",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "phone",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "hireDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "EmployeeStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "leaveType",
        "name": "LeaveType",
        "label": "Leave Type",
        "source": "leave",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isPaid",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isActive",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "leaveRequest",
        "name": "LeaveRequest",
        "label": "Leave Request",
        "source": "leave",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "employeeId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Employee",
              "targetField": "id"
            }
          },
          {
            "name": "leaveTypeId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "LeaveType",
              "targetField": "id"
            }
          },
          {
            "name": "startsOn",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "endsOn",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "reason",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "LeaveRequestStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "reviewedAt",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "onboardingTask",
        "name": "OnboardingTask",
        "label": "Onboarding Task",
        "source": "onboarding",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "employeeId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Employee",
              "targetField": "id"
            }
          },
          {
            "name": "title",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "dueAt",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "completedAt",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "OnboardingTaskStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "payrollRun",
        "name": "PayrollRun",
        "label": "Payroll Run",
        "source": "payroll",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "periodStart",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "periodEnd",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "PayrollRunStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "payrollLine",
        "name": "PayrollLine",
        "label": "Payroll Line",
        "source": "payroll",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "payrollRunId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "PayrollRun",
              "targetField": "id"
            }
          },
          {
            "name": "employeeId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Employee",
              "targetField": "id"
            }
          },
          {
            "name": "grossPay",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "deductions",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "netPay",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "currencyCode",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "jobOpening",
        "name": "JobOpening",
        "label": "Job Opening",
        "source": "recruitment",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "departmentId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Department",
              "targetField": "id"
            }
          },
          {
            "name": "title",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "JobOpeningStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "openedAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "closedAt",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "applicant",
        "name": "Applicant",
        "label": "Applicant",
        "source": "recruitment",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "fullName",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "email",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "phone",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "jobApplication",
        "name": "JobApplication",
        "label": "Job Application",
        "source": "recruitment",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "jobOpeningId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "JobOpening",
              "targetField": "id"
            }
          },
          {
            "name": "applicantId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Applicant",
              "targetField": "id"
            }
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "JobApplicationStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "appliedAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      }
    ]
  },
  {
    "id": "management-controlling",
    "label": "management-controlling",
    "description": "Cost centers, budgets, allocations, and profitability",
    "entities": [
      {
        "id": "budget",
        "name": "Budget",
        "label": "Budget",
        "source": "budget",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "BudgetStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "budgetLine",
        "name": "BudgetLine",
        "label": "Budget Line",
        "source": "budget",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "budgetId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Budget",
              "targetField": "id"
            }
          },
          {
            "name": "fiscalPeriodId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "FiscalPeriod",
              "targetField": "id"
            }
          },
          {
            "name": "accountId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Account",
              "targetField": "id"
            }
          },
          {
            "name": "costCenterId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "CostCenter",
              "targetField": "id"
            }
          },
          {
            "name": "profitCenterId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "ProfitCenter",
              "targetField": "id"
            }
          },
          {
            "name": "internalOrderId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "InternalOrder",
              "targetField": "id"
            }
          },
          {
            "name": "plannedAmount",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "allocationRule",
        "name": "AllocationRule",
        "label": "Allocation Rule",
        "source": "cost-allocation",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "senderCostCenterId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "CostCenter",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "method",
            "type": "enum",
            "enumName": "AllocationMethod",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isActive",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "allocationRuleLine",
        "name": "AllocationRuleLine",
        "label": "Allocation Rule Line",
        "source": "cost-allocation",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "allocationRuleId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "AllocationRule",
              "targetField": "id"
            }
          },
          {
            "name": "receiverCostCenterId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "CostCenter",
              "targetField": "id"
            }
          },
          {
            "name": "percentage",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "costAllocationRun",
        "name": "CostAllocationRun",
        "label": "Cost Allocation Run",
        "source": "cost-allocation",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "allocationRuleId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "AllocationRule",
              "targetField": "id"
            }
          },
          {
            "name": "fiscalPeriodId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "FiscalPeriod",
              "targetField": "id"
            }
          },
          {
            "name": "runNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "AllocationRunStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "totalAmount",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "costAllocationEntry",
        "name": "CostAllocationEntry",
        "label": "Cost Allocation Entry",
        "source": "cost-allocation",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "costAllocationRunId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "CostAllocationRun",
              "targetField": "id"
            }
          },
          {
            "name": "senderCostCenterId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "CostCenter",
              "targetField": "id"
            }
          },
          {
            "name": "receiverCostCenterId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "CostCenter",
              "targetField": "id"
            }
          },
          {
            "name": "accountId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Account",
              "targetField": "id"
            }
          },
          {
            "name": "amount",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "costCenter",
        "name": "CostCenter",
        "label": "Cost Center",
        "source": "cost-center",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "profitCenterId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "ProfitCenter",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isActive",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "internalOrder",
        "name": "InternalOrder",
        "label": "Internal Order",
        "source": "internal-order",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "costCenterId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "CostCenter",
              "targetField": "id"
            }
          },
          {
            "name": "profitCenterId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "ProfitCenter",
              "targetField": "id"
            }
          },
          {
            "name": "orderNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "InternalOrderStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "plannedStart",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "dueDate",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "profitCenter",
        "name": "ProfitCenter",
        "label": "Profit Center",
        "source": "profit-center",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isActive",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "profitabilitySegment",
        "name": "ProfitabilitySegment",
        "label": "Profitability Segment",
        "source": "profitability",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "materialId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Material",
              "targetField": "id"
            }
          },
          {
            "name": "customerId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BusinessPartner",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "region",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isActive",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      }
    ]
  },
  {
    "id": "material-management",
    "label": "material-management",
    "description": "Purchasing, inventory, materials, and receipts",
    "entities": [
      {
        "id": "goodsReceipt",
        "name": "GoodsReceipt",
        "label": "Goods Receipt",
        "source": "goods-receipt",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "purchaseOrderId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "PurchaseOrder",
              "targetField": "id"
            }
          },
          {
            "name": "receiptNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "receivedAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "GoodsReceiptStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "goodsReceiptLine",
        "name": "GoodsReceiptLine",
        "label": "Goods Receipt Line",
        "source": "goods-receipt",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "goodsReceiptId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "GoodsReceipt",
              "targetField": "id"
            }
          },
          {
            "name": "purchaseOrderLineId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "PurchaseOrderLine",
              "targetField": "id"
            }
          },
          {
            "name": "warehouseId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Warehouse",
              "targetField": "id"
            }
          },
          {
            "name": "lineNumber",
            "type": "int",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "quantity",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "materialReservation",
        "name": "MaterialReservation",
        "label": "Material Reservation",
        "source": "material-reservation",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "productionOrderComponentId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "ProductionOrderComponent",
              "targetField": "id"
            }
          },
          {
            "name": "warehouseId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Warehouse",
              "targetField": "id"
            }
          },
          {
            "name": "quantity",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "MaterialReservationStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "releasedAt",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "unitOfMeasure",
        "name": "UnitOfMeasure",
        "label": "Unit Of Measure",
        "source": "materials",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "material",
        "name": "Material",
        "label": "Material",
        "source": "materials",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "unitId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "UnitOfMeasure",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "type",
            "type": "enum",
            "enumName": "MaterialType",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "minStock",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isActive",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "updatedAt",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": true
          }
        ]
      },
      {
        "id": "purchaseOrder",
        "name": "PurchaseOrder",
        "label": "Purchase Order",
        "source": "purchase-order",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "supplierId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BusinessPartner",
              "targetField": "id"
            }
          },
          {
            "name": "orderNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "orderDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "expectedDate",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "PurchaseOrderStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "currencyCode",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "purchaseOrderLine",
        "name": "PurchaseOrderLine",
        "label": "Purchase Order Line",
        "source": "purchase-order",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "purchaseOrderId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "PurchaseOrder",
              "targetField": "id"
            }
          },
          {
            "name": "materialId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Material",
              "targetField": "id"
            }
          },
          {
            "name": "requisitionLineId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "PurchaseRequisitionLine",
              "targetField": "id"
            }
          },
          {
            "name": "lineNumber",
            "type": "int",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "quantity",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "receivedQuantity",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "unitPrice",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "purchaseRequisition",
        "name": "PurchaseRequisition",
        "label": "Purchase Requisition",
        "source": "purchase-requisition",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "requisitionNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "requestedByUserId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "neededBy",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "RequisitionStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "purchaseRequisitionLine",
        "name": "PurchaseRequisitionLine",
        "label": "Purchase Requisition Line",
        "source": "purchase-requisition",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "purchaseRequisitionId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "PurchaseRequisition",
              "targetField": "id"
            }
          },
          {
            "name": "materialId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Material",
              "targetField": "id"
            }
          },
          {
            "name": "lineNumber",
            "type": "int",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "quantity",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "note",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "warehouse",
        "name": "Warehouse",
        "label": "Warehouse",
        "source": "warehouse-inventory",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isActive",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "stockMovement",
        "name": "StockMovement",
        "label": "Stock Movement",
        "source": "warehouse-inventory",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "materialId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Material",
              "targetField": "id"
            }
          },
          {
            "name": "warehouseId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Warehouse",
              "targetField": "id"
            }
          },
          {
            "name": "goodsReceiptLineId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "GoodsReceiptLine",
              "targetField": "id"
            }
          },
          {
            "name": "productionOrderComponentId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "ProductionOrderComponent",
              "targetField": "id"
            }
          },
          {
            "name": "productionConfirmationId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "ProductionConfirmation",
              "targetField": "id"
            }
          },
          {
            "name": "type",
            "type": "enum",
            "enumName": "StockMovementType",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "quantity",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "unitCost",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "occurredAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "referenceNumber",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "note",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      }
    ]
  },
  {
    "id": "production-planning",
    "label": "production-planning",
    "description": "BOMs, routings, orders, and confirmations",
    "entities": [
      {
        "id": "billOfMaterials",
        "name": "BillOfMaterials",
        "label": "Bill Of Materials",
        "source": "bill-of-materials",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "finishedMaterialId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Material",
              "targetField": "id"
            }
          },
          {
            "name": "version",
            "type": "int",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "outputQuantity",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "ProductionMasterStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "effectiveFrom",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "effectiveTo",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "billOfMaterialComponent",
        "name": "BillOfMaterialComponent",
        "label": "Bill Of Material Component",
        "source": "bill-of-materials",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "billOfMaterialsId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BillOfMaterials",
              "targetField": "id"
            }
          },
          {
            "name": "componentMaterialId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Material",
              "targetField": "id"
            }
          },
          {
            "name": "lineNumber",
            "type": "int",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "quantity",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "scrapPercent",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "productionConfirmation",
        "name": "ProductionConfirmation",
        "label": "Production Confirmation",
        "source": "production-confirmation",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "productionOrderId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "ProductionOrder",
              "targetField": "id"
            }
          },
          {
            "name": "routingOperationId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "RoutingOperation",
              "targetField": "id"
            }
          },
          {
            "name": "confirmationNumber",
            "type": "int",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "confirmedQuantity",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "scrapQuantity",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "laborMinutes",
            "type": "decimal",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "ProductionConfirmationStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "confirmedAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "note",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "productionOrder",
        "name": "ProductionOrder",
        "label": "Production Order",
        "source": "production-order",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "finishedMaterialId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Material",
              "targetField": "id"
            }
          },
          {
            "name": "billOfMaterialsId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BillOfMaterials",
              "targetField": "id"
            }
          },
          {
            "name": "routingId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Routing",
              "targetField": "id"
            }
          },
          {
            "name": "outputWarehouseId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Warehouse",
              "targetField": "id"
            }
          },
          {
            "name": "orderNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "ProductionOrderStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "plannedQuantity",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "completedQuantity",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "scrapQuantity",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "plannedStart",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "dueDate",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "productionOrderComponent",
        "name": "ProductionOrderComponent",
        "label": "Production Order Component",
        "source": "production-order",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "productionOrderId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "ProductionOrder",
              "targetField": "id"
            }
          },
          {
            "name": "componentMaterialId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Material",
              "targetField": "id"
            }
          },
          {
            "name": "billOfMaterialComponentId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BillOfMaterialComponent",
              "targetField": "id"
            }
          },
          {
            "name": "lineNumber",
            "type": "int",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "requiredQuantity",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "issuedQuantity",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "routing",
        "name": "Routing",
        "label": "Routing",
        "source": "routing",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "materialId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Material",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "version",
            "type": "int",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "ProductionMasterStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "routingOperation",
        "name": "RoutingOperation",
        "label": "Routing Operation",
        "source": "routing",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "routingId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Routing",
              "targetField": "id"
            }
          },
          {
            "name": "operationNumber",
            "type": "int",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "workCenter",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "plannedMinutes",
            "type": "decimal",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      }
    ]
  },
  {
    "id": "project-management",
    "label": "project-management",
    "description": "Projects, work breakdown, time, budgets, and settlement",
    "entities": [
      {
        "id": "projectActivity",
        "name": "ProjectActivity",
        "label": "Project Activity",
        "source": "activity",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "projectId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Project",
              "targetField": "id"
            }
          },
          {
            "name": "wbsElementId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "WbsElement",
              "targetField": "id"
            }
          },
          {
            "name": "assignedEmployeeId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Employee",
              "targetField": "id"
            }
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "ProjectActivityStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "plannedHours",
            "type": "decimal",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "plannedStart",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "plannedEnd",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "projectTimeEntry",
        "name": "ProjectTimeEntry",
        "label": "Project Time Entry",
        "source": "activity",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "activityId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "ProjectActivity",
              "targetField": "id"
            }
          },
          {
            "name": "employeeId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Employee",
              "targetField": "id"
            }
          },
          {
            "name": "workDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "hours",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "note",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "TimeEntryStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "submittedAt",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "projectBudget",
        "name": "ProjectBudget",
        "label": "Project Budget",
        "source": "project-budget",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "projectId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Project",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "ProjectBudgetStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "currencyCode",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "projectBudgetLine",
        "name": "ProjectBudgetLine",
        "label": "Project Budget Line",
        "source": "project-budget",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "projectBudgetId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "ProjectBudget",
              "targetField": "id"
            }
          },
          {
            "name": "wbsElementId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "WbsElement",
              "targetField": "id"
            }
          },
          {
            "name": "fiscalPeriodId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "FiscalPeriod",
              "targetField": "id"
            }
          },
          {
            "name": "description",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "plannedAmount",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "project",
        "name": "Project",
        "label": "Project",
        "source": "project",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "customerId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BusinessPartner",
              "targetField": "id"
            }
          },
          {
            "name": "projectManagerId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Employee",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "ProjectStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "plannedStart",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "plannedEnd",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "updatedAt",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": true
          }
        ]
      },
      {
        "id": "projectMember",
        "name": "ProjectMember",
        "label": "Project Member",
        "source": "project",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "projectId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Project",
              "targetField": "id"
            }
          },
          {
            "name": "employeeId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Employee",
              "targetField": "id"
            }
          },
          {
            "name": "role",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "joinedAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "projectSettlement",
        "name": "ProjectSettlement",
        "label": "Project Settlement",
        "source": "settlement",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "projectId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Project",
              "targetField": "id"
            }
          },
          {
            "name": "wbsElementId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "WbsElement",
              "targetField": "id"
            }
          },
          {
            "name": "journalEntryId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "JournalEntry",
              "targetField": "id"
            }
          },
          {
            "name": "targetType",
            "type": "enum",
            "enumName": "ProjectSettlementTargetType",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "targetReference",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "settlementDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "amount",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "ProjectSettlementStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "wbsElement",
        "name": "WbsElement",
        "label": "Wbs Element",
        "source": "wbs",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "projectId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Project",
              "targetField": "id"
            }
          },
          {
            "name": "parentId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "WbsElement",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "WbsStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "plannedStart",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "plannedEnd",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      }
    ]
  },
  {
    "id": "sales-distribution",
    "label": "sales-distribution",
    "description": "CRM, quotations, and sales orders",
    "entities": [
      {
        "id": "lead",
        "name": "Lead",
        "label": "Lead",
        "source": "sales-crm",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "assignedEmployeeId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Employee",
              "targetField": "id"
            }
          },
          {
            "name": "convertedBusinessPartnerId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BusinessPartner",
              "targetField": "id"
            }
          },
          {
            "name": "firstName",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "lastName",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "companyName",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "email",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "phone",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "source",
            "type": "enum",
            "enumName": "LeadSource",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "LeadStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "notes",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "updatedAt",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": true
          }
        ]
      },
      {
        "id": "customerContact",
        "name": "CustomerContact",
        "label": "Customer Contact",
        "source": "sales-crm",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "businessPartnerId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BusinessPartner",
              "targetField": "id"
            }
          },
          {
            "name": "firstName",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "lastName",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "title",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "email",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "phone",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isPrimary",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "opportunity",
        "name": "Opportunity",
        "label": "Opportunity",
        "source": "sales-crm",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "leadId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Lead",
              "targetField": "id"
            }
          },
          {
            "name": "customerId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BusinessPartner",
              "targetField": "id"
            }
          },
          {
            "name": "ownerEmployeeId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Employee",
              "targetField": "id"
            }
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "stage",
            "type": "enum",
            "enumName": "OpportunityStage",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "expectedAmount",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "probabilityPercent",
            "type": "int",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "expectedCloseDate",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "updatedAt",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": true
          }
        ]
      },
      {
        "id": "salesActivity",
        "name": "SalesActivity",
        "label": "Sales Activity",
        "source": "sales-crm",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "leadId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Lead",
              "targetField": "id"
            }
          },
          {
            "name": "opportunityId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Opportunity",
              "targetField": "id"
            }
          },
          {
            "name": "assignedEmployeeId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Employee",
              "targetField": "id"
            }
          },
          {
            "name": "type",
            "type": "enum",
            "enumName": "SalesActivityType",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "SalesActivityStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "subject",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "details",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "dueAt",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "completedAt",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "quotation",
        "name": "Quotation",
        "label": "Quotation",
        "source": "sales-documents",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "customerId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BusinessPartner",
              "targetField": "id"
            }
          },
          {
            "name": "opportunityId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Opportunity",
              "targetField": "id"
            }
          },
          {
            "name": "quoteNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "QuotationStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "quoteDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "validUntil",
            "type": "datetime",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "currencyCode",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "totalAmount",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "quotationLine",
        "name": "QuotationLine",
        "label": "Quotation Line",
        "source": "sales-documents",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "quotationId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Quotation",
              "targetField": "id"
            }
          },
          {
            "name": "materialId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Material",
              "targetField": "id"
            }
          },
          {
            "name": "lineNumber",
            "type": "int",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "quantity",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "unitPrice",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "lineTotal",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "salesOrder",
        "name": "SalesOrder",
        "label": "Sales Order",
        "source": "sales-documents",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "customerId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "BusinessPartner",
              "targetField": "id"
            }
          },
          {
            "name": "opportunityId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Opportunity",
              "targetField": "id"
            }
          },
          {
            "name": "quotationId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Quotation",
              "targetField": "id"
            }
          },
          {
            "name": "orderNumber",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "status",
            "type": "enum",
            "enumName": "SalesOrderStatus",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "orderDate",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "currencyCode",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "totalAmount",
            "type": "decimal",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      },
      {
        "id": "salesOrderLine",
        "name": "SalesOrderLine",
        "label": "Sales Order Line",
        "source": "sales-documents",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "salesOrderId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "SalesOrder",
              "targetField": "id"
            }
          },
          {
            "name": "materialId",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Material",
              "targetField": "id"
            }
          },
          {
            "name": "lineNumber",
            "type": "int",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "description",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "quantity",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "unitPrice",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "lineTotal",
            "type": "decimal",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      }
    ]
  },
  {
    "id": "shared",
    "label": "shared",
    "description": "Shared company and business partner records",
    "entities": [
      {
        "id": "company",
        "name": "Company",
        "label": "Company",
        "source": "company",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "organizationId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Organization",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "slug",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "location",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "updatedAt",
            "type": "datetime",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": true
          }
        ]
      },
      {
        "id": "businessPartner",
        "name": "BusinessPartner",
        "label": "Business Partner",
        "source": "finance-master-data",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "optional": false,
            "default": true,
            "isId": true,
            "isUpdatedAt": false
          },
          {
            "name": "companyId",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false,
            "relation": {
              "targetModel": "Company",
              "targetField": "id"
            }
          },
          {
            "name": "code",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "name",
            "type": "string",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "type",
            "type": "enum",
            "enumName": "PartnerType",
            "optional": false,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "email",
            "type": "string",
            "optional": true,
            "default": false,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "isActive",
            "type": "boolean",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          },
          {
            "name": "createdAt",
            "type": "datetime",
            "optional": false,
            "default": true,
            "isId": false,
            "isUpdatedAt": false
          }
        ]
      }
    ]
  }
]
