import type { SchemaModule } from '@/features/core/module-management/types/schema-types'

export const projectManagementSchemaModule: SchemaModule = {
  "id": "project-management",
  "label": "Project management",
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
}
