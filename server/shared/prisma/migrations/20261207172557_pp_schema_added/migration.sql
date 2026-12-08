-- CreateEnum
CREATE TYPE "ProductionMasterStatus" AS ENUM ('DRAFT', 'ACTIVE', 'INACTIVE');

-- CreateEnum
CREATE TYPE "ProductionOrderStatus" AS ENUM ('DRAFT', 'PLANNED', 'RELEASED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "MaterialReservationStatus" AS ENUM ('RESERVED', 'PARTIALLY_ISSUED', 'ISSUED', 'RELEASED');

-- CreateEnum
CREATE TYPE "ProductionConfirmationStatus" AS ENUM ('POSTED', 'REVERSED');

-- AlterTable
ALTER TABLE "stock_movements" ADD COLUMN     "production_confirmation_id" UUID,
ADD COLUMN     "production_order_component_id" UUID;

-- CreateTable
CREATE TABLE "bill_of_materials" (
    "id" UUID NOT NULL,
    "company_id" UUID NOT NULL,
    "finished_material_id" UUID NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,
    "output_quantity" DECIMAL(19,4) NOT NULL DEFAULT 1,
    "status" "ProductionMasterStatus" NOT NULL DEFAULT 'DRAFT',
    "effective_from" DATE,
    "effective_to" DATE,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "bill_of_materials_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bill_of_material_components" (
    "id" UUID NOT NULL,
    "bill_of_materials_id" UUID NOT NULL,
    "component_material_id" UUID NOT NULL,
    "line_number" INTEGER NOT NULL,
    "quantity" DECIMAL(19,4) NOT NULL,
    "scrap_percent" DECIMAL(5,2) NOT NULL DEFAULT 0,

    CONSTRAINT "bill_of_material_components_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "material_reservations" (
    "id" UUID NOT NULL,
    "production_order_component_id" UUID NOT NULL,
    "warehouse_id" UUID NOT NULL,
    "quantity" DECIMAL(19,4) NOT NULL,
    "status" "MaterialReservationStatus" NOT NULL DEFAULT 'RESERVED',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "released_at" TIMESTAMPTZ(6),

    CONSTRAINT "material_reservations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "production_confirmations" (
    "id" UUID NOT NULL,
    "production_order_id" UUID NOT NULL,
    "routing_operation_id" UUID,
    "confirmation_number" INTEGER NOT NULL,
    "confirmed_quantity" DECIMAL(19,4) NOT NULL,
    "scrap_quantity" DECIMAL(19,4) NOT NULL DEFAULT 0,
    "labor_minutes" DECIMAL(10,2),
    "status" "ProductionConfirmationStatus" NOT NULL DEFAULT 'POSTED',
    "confirmed_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "note" VARCHAR(300),

    CONSTRAINT "production_confirmations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "production_orders" (
    "id" UUID NOT NULL,
    "company_id" UUID NOT NULL,
    "finished_material_id" UUID NOT NULL,
    "bill_of_materials_id" UUID NOT NULL,
    "routing_id" UUID,
    "output_warehouse_id" UUID NOT NULL,
    "order_number" VARCHAR(40) NOT NULL,
    "status" "ProductionOrderStatus" NOT NULL DEFAULT 'DRAFT',
    "planned_quantity" DECIMAL(19,4) NOT NULL,
    "completed_quantity" DECIMAL(19,4) NOT NULL DEFAULT 0,
    "scrap_quantity" DECIMAL(19,4) NOT NULL DEFAULT 0,
    "planned_start" DATE,
    "due_date" DATE,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "production_orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "production_order_components" (
    "id" UUID NOT NULL,
    "production_order_id" UUID NOT NULL,
    "component_material_id" UUID NOT NULL,
    "bill_of_material_component_id" UUID,
    "line_number" INTEGER NOT NULL,
    "required_quantity" DECIMAL(19,4) NOT NULL,
    "issued_quantity" DECIMAL(19,4) NOT NULL DEFAULT 0,

    CONSTRAINT "production_order_components_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "routings" (
    "id" UUID NOT NULL,
    "company_id" UUID NOT NULL,
    "material_id" UUID NOT NULL,
    "code" VARCHAR(40) NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,
    "status" "ProductionMasterStatus" NOT NULL DEFAULT 'DRAFT',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "routings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "routing_operations" (
    "id" UUID NOT NULL,
    "routing_id" UUID NOT NULL,
    "operation_number" INTEGER NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "work_center" VARCHAR(80),
    "planned_minutes" DECIMAL(10,2),

    CONSTRAINT "routing_operations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "bill_of_materials_company_id_finished_material_id_version_key" ON "bill_of_materials"("company_id", "finished_material_id", "version");

-- CreateIndex
CREATE UNIQUE INDEX "bill_of_material_components_bill_of_materials_id_line_numbe_key" ON "bill_of_material_components"("bill_of_materials_id", "line_number");

-- CreateIndex
CREATE INDEX "material_reservations_warehouse_id_status_idx" ON "material_reservations"("warehouse_id", "status");

-- CreateIndex
CREATE UNIQUE INDEX "production_confirmations_production_order_id_confirmation_n_key" ON "production_confirmations"("production_order_id", "confirmation_number");

-- CreateIndex
CREATE INDEX "production_orders_company_id_status_due_date_idx" ON "production_orders"("company_id", "status", "due_date");

-- CreateIndex
CREATE UNIQUE INDEX "production_orders_company_id_order_number_key" ON "production_orders"("company_id", "order_number");

-- CreateIndex
CREATE UNIQUE INDEX "production_order_components_production_order_id_line_number_key" ON "production_order_components"("production_order_id", "line_number");

-- CreateIndex
CREATE UNIQUE INDEX "routings_company_id_code_version_key" ON "routings"("company_id", "code", "version");

-- CreateIndex
CREATE UNIQUE INDEX "routing_operations_routing_id_operation_number_key" ON "routing_operations"("routing_id", "operation_number");

-- CreateIndex
CREATE INDEX "stock_movements_production_order_component_id_idx" ON "stock_movements"("production_order_component_id");

-- CreateIndex
CREATE INDEX "stock_movements_production_confirmation_id_idx" ON "stock_movements"("production_confirmation_id");

-- AddForeignKey
ALTER TABLE "bill_of_materials" ADD CONSTRAINT "bill_of_materials_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bill_of_materials" ADD CONSTRAINT "bill_of_materials_finished_material_id_fkey" FOREIGN KEY ("finished_material_id") REFERENCES "materials"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bill_of_material_components" ADD CONSTRAINT "bill_of_material_components_bill_of_materials_id_fkey" FOREIGN KEY ("bill_of_materials_id") REFERENCES "bill_of_materials"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bill_of_material_components" ADD CONSTRAINT "bill_of_material_components_component_material_id_fkey" FOREIGN KEY ("component_material_id") REFERENCES "materials"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "material_reservations" ADD CONSTRAINT "material_reservations_production_order_component_id_fkey" FOREIGN KEY ("production_order_component_id") REFERENCES "production_order_components"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "material_reservations" ADD CONSTRAINT "material_reservations_warehouse_id_fkey" FOREIGN KEY ("warehouse_id") REFERENCES "warehouses"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_confirmations" ADD CONSTRAINT "production_confirmations_production_order_id_fkey" FOREIGN KEY ("production_order_id") REFERENCES "production_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_confirmations" ADD CONSTRAINT "production_confirmations_routing_operation_id_fkey" FOREIGN KEY ("routing_operation_id") REFERENCES "routing_operations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_orders" ADD CONSTRAINT "production_orders_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_orders" ADD CONSTRAINT "production_orders_finished_material_id_fkey" FOREIGN KEY ("finished_material_id") REFERENCES "materials"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_orders" ADD CONSTRAINT "production_orders_bill_of_materials_id_fkey" FOREIGN KEY ("bill_of_materials_id") REFERENCES "bill_of_materials"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_orders" ADD CONSTRAINT "production_orders_routing_id_fkey" FOREIGN KEY ("routing_id") REFERENCES "routings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_orders" ADD CONSTRAINT "production_orders_output_warehouse_id_fkey" FOREIGN KEY ("output_warehouse_id") REFERENCES "warehouses"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_order_components" ADD CONSTRAINT "production_order_components_production_order_id_fkey" FOREIGN KEY ("production_order_id") REFERENCES "production_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_order_components" ADD CONSTRAINT "production_order_components_component_material_id_fkey" FOREIGN KEY ("component_material_id") REFERENCES "materials"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_order_components" ADD CONSTRAINT "production_order_components_bill_of_material_component_id_fkey" FOREIGN KEY ("bill_of_material_component_id") REFERENCES "bill_of_material_components"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "routings" ADD CONSTRAINT "routings_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "routings" ADD CONSTRAINT "routings_material_id_fkey" FOREIGN KEY ("material_id") REFERENCES "materials"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "routing_operations" ADD CONSTRAINT "routing_operations_routing_id_fkey" FOREIGN KEY ("routing_id") REFERENCES "routings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stock_movements" ADD CONSTRAINT "stock_movements_production_order_component_id_fkey" FOREIGN KEY ("production_order_component_id") REFERENCES "production_order_components"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stock_movements" ADD CONSTRAINT "stock_movements_production_confirmation_id_fkey" FOREIGN KEY ("production_confirmation_id") REFERENCES "production_confirmations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
