import type { SchemaModule } from '@/features/core/module-management/types/schema-types'

export const managementControllingSchemaModule: SchemaModule = {
  "id": "management-controlling",
  "label": "Management controlling",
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
}
