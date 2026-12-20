import type { SchemaModule } from '@/features/core/module-management/types/schema-types'

export const materialManagementSchemaModule: SchemaModule = {
  "id": "material-management",
  "label": "Material management",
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
}
