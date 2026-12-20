import type { SchemaModule } from '@/features/core/module-management/types/schema-types'

export const salesDistributionSchemaModule: SchemaModule = {
  "id": "sales-distribution",
  "label": "Sales & distribution",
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
}
