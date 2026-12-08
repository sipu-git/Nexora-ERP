-- CreateEnum
CREATE TYPE "InternalOrderStatus" AS ENUM ('OPEN', 'CLOSED', 'SETTLED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "BudgetStatus" AS ENUM ('DRAFT', 'APPROVED', 'CLOSED');

-- CreateEnum
CREATE TYPE "AllocationMethod" AS ENUM ('PERCENTAGE');

-- CreateEnum
CREATE TYPE "AllocationRunStatus" AS ENUM ('DRAFT', 'POSTED', 'CANCELLED');

-- AlterTable
ALTER TABLE "journal_lines" ADD COLUMN     "cost_center_id" UUID,
ADD COLUMN     "internal_order_id" UUID,
ADD COLUMN     "profit_center_id" UUID,
ADD COLUMN     "profitability_segment_id" UUID;

-- CreateTable
CREATE TABLE "budgets" (
    "id" UUID NOT NULL,
    "company_id" UUID NOT NULL,
    "code" VARCHAR(40) NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "status" "BudgetStatus" NOT NULL DEFAULT 'DRAFT',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "budgets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "budget_lines" (
    "id" UUID NOT NULL,
    "budget_id" UUID NOT NULL,
    "fiscal_period_id" UUID NOT NULL,
    "account_id" UUID NOT NULL,
    "cost_center_id" UUID,
    "profit_center_id" UUID,
    "internal_order_id" UUID,
    "planned_amount" DECIMAL(19,4) NOT NULL,

    CONSTRAINT "budget_lines_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "allocation_rules" (
    "id" UUID NOT NULL,
    "company_id" UUID NOT NULL,
    "sender_cost_center_id" UUID NOT NULL,
    "code" VARCHAR(40) NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "method" "AllocationMethod" NOT NULL DEFAULT 'PERCENTAGE',
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "allocation_rules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "allocation_rule_lines" (
    "id" UUID NOT NULL,
    "allocation_rule_id" UUID NOT NULL,
    "receiver_cost_center_id" UUID NOT NULL,
    "percentage" DECIMAL(5,2) NOT NULL,

    CONSTRAINT "allocation_rule_lines_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cost_allocation_runs" (
    "id" UUID NOT NULL,
    "company_id" UUID NOT NULL,
    "allocation_rule_id" UUID NOT NULL,
    "fiscal_period_id" UUID NOT NULL,
    "run_number" VARCHAR(40) NOT NULL,
    "status" "AllocationRunStatus" NOT NULL DEFAULT 'DRAFT',
    "total_amount" DECIMAL(19,4) NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cost_allocation_runs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cost_allocation_entries" (
    "id" UUID NOT NULL,
    "cost_allocation_run_id" UUID NOT NULL,
    "sender_cost_center_id" UUID NOT NULL,
    "receiver_cost_center_id" UUID NOT NULL,
    "account_id" UUID NOT NULL,
    "amount" DECIMAL(19,4) NOT NULL,

    CONSTRAINT "cost_allocation_entries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cost_centers" (
    "id" UUID NOT NULL,
    "company_id" UUID NOT NULL,
    "profit_center_id" UUID,
    "code" VARCHAR(40) NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "description" VARCHAR(300),
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cost_centers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "internal_orders" (
    "id" UUID NOT NULL,
    "company_id" UUID NOT NULL,
    "cost_center_id" UUID,
    "profit_center_id" UUID,
    "order_number" VARCHAR(40) NOT NULL,
    "name" VARCHAR(160) NOT NULL,
    "status" "InternalOrderStatus" NOT NULL DEFAULT 'OPEN',
    "planned_start" DATE,
    "due_date" DATE,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "internal_orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "profit_centers" (
    "id" UUID NOT NULL,
    "company_id" UUID NOT NULL,
    "code" VARCHAR(40) NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "profit_centers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "profitability_segments" (
    "id" UUID NOT NULL,
    "company_id" UUID NOT NULL,
    "material_id" UUID,
    "customer_id" UUID,
    "code" VARCHAR(50) NOT NULL,
    "name" VARCHAR(160) NOT NULL,
    "region" VARCHAR(80),
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "profitability_segments_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "budgets_company_id_code_key" ON "budgets"("company_id", "code");

-- CreateIndex
CREATE INDEX "budget_lines_budget_id_fiscal_period_id_idx" ON "budget_lines"("budget_id", "fiscal_period_id");

-- CreateIndex
CREATE UNIQUE INDEX "allocation_rules_company_id_code_key" ON "allocation_rules"("company_id", "code");

-- CreateIndex
CREATE UNIQUE INDEX "allocation_rule_lines_allocation_rule_id_receiver_cost_cent_key" ON "allocation_rule_lines"("allocation_rule_id", "receiver_cost_center_id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_allocation_runs_company_id_run_number_key" ON "cost_allocation_runs"("company_id", "run_number");

-- CreateIndex
CREATE INDEX "cost_allocation_entries_cost_allocation_run_id_idx" ON "cost_allocation_entries"("cost_allocation_run_id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_centers_company_id_code_key" ON "cost_centers"("company_id", "code");

-- CreateIndex
CREATE UNIQUE INDEX "internal_orders_company_id_order_number_key" ON "internal_orders"("company_id", "order_number");

-- CreateIndex
CREATE UNIQUE INDEX "profit_centers_company_id_code_key" ON "profit_centers"("company_id", "code");

-- CreateIndex
CREATE UNIQUE INDEX "profitability_segments_company_id_code_key" ON "profitability_segments"("company_id", "code");

-- CreateIndex
CREATE INDEX "journal_lines_cost_center_id_idx" ON "journal_lines"("cost_center_id");

-- CreateIndex
CREATE INDEX "journal_lines_profit_center_id_idx" ON "journal_lines"("profit_center_id");

-- CreateIndex
CREATE INDEX "journal_lines_internal_order_id_idx" ON "journal_lines"("internal_order_id");

-- CreateIndex
CREATE INDEX "journal_lines_profitability_segment_id_idx" ON "journal_lines"("profitability_segment_id");

-- AddForeignKey
ALTER TABLE "budgets" ADD CONSTRAINT "budgets_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "budget_lines" ADD CONSTRAINT "budget_lines_budget_id_fkey" FOREIGN KEY ("budget_id") REFERENCES "budgets"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "budget_lines" ADD CONSTRAINT "budget_lines_fiscal_period_id_fkey" FOREIGN KEY ("fiscal_period_id") REFERENCES "fiscal_periods"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "budget_lines" ADD CONSTRAINT "budget_lines_account_id_fkey" FOREIGN KEY ("account_id") REFERENCES "accounts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "budget_lines" ADD CONSTRAINT "budget_lines_cost_center_id_fkey" FOREIGN KEY ("cost_center_id") REFERENCES "cost_centers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "budget_lines" ADD CONSTRAINT "budget_lines_profit_center_id_fkey" FOREIGN KEY ("profit_center_id") REFERENCES "profit_centers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "budget_lines" ADD CONSTRAINT "budget_lines_internal_order_id_fkey" FOREIGN KEY ("internal_order_id") REFERENCES "internal_orders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "allocation_rules" ADD CONSTRAINT "allocation_rules_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "allocation_rules" ADD CONSTRAINT "allocation_rules_sender_cost_center_id_fkey" FOREIGN KEY ("sender_cost_center_id") REFERENCES "cost_centers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "allocation_rule_lines" ADD CONSTRAINT "allocation_rule_lines_allocation_rule_id_fkey" FOREIGN KEY ("allocation_rule_id") REFERENCES "allocation_rules"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "allocation_rule_lines" ADD CONSTRAINT "allocation_rule_lines_receiver_cost_center_id_fkey" FOREIGN KEY ("receiver_cost_center_id") REFERENCES "cost_centers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_allocation_runs" ADD CONSTRAINT "cost_allocation_runs_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_allocation_runs" ADD CONSTRAINT "cost_allocation_runs_allocation_rule_id_fkey" FOREIGN KEY ("allocation_rule_id") REFERENCES "allocation_rules"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_allocation_runs" ADD CONSTRAINT "cost_allocation_runs_fiscal_period_id_fkey" FOREIGN KEY ("fiscal_period_id") REFERENCES "fiscal_periods"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_allocation_entries" ADD CONSTRAINT "cost_allocation_entries_cost_allocation_run_id_fkey" FOREIGN KEY ("cost_allocation_run_id") REFERENCES "cost_allocation_runs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_allocation_entries" ADD CONSTRAINT "cost_allocation_entries_sender_cost_center_id_fkey" FOREIGN KEY ("sender_cost_center_id") REFERENCES "cost_centers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_allocation_entries" ADD CONSTRAINT "cost_allocation_entries_receiver_cost_center_id_fkey" FOREIGN KEY ("receiver_cost_center_id") REFERENCES "cost_centers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_allocation_entries" ADD CONSTRAINT "cost_allocation_entries_account_id_fkey" FOREIGN KEY ("account_id") REFERENCES "accounts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_centers" ADD CONSTRAINT "cost_centers_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_centers" ADD CONSTRAINT "cost_centers_profit_center_id_fkey" FOREIGN KEY ("profit_center_id") REFERENCES "profit_centers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "journal_lines" ADD CONSTRAINT "journal_lines_cost_center_id_fkey" FOREIGN KEY ("cost_center_id") REFERENCES "cost_centers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "journal_lines" ADD CONSTRAINT "journal_lines_profit_center_id_fkey" FOREIGN KEY ("profit_center_id") REFERENCES "profit_centers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "journal_lines" ADD CONSTRAINT "journal_lines_internal_order_id_fkey" FOREIGN KEY ("internal_order_id") REFERENCES "internal_orders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "journal_lines" ADD CONSTRAINT "journal_lines_profitability_segment_id_fkey" FOREIGN KEY ("profitability_segment_id") REFERENCES "profitability_segments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "internal_orders" ADD CONSTRAINT "internal_orders_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "internal_orders" ADD CONSTRAINT "internal_orders_cost_center_id_fkey" FOREIGN KEY ("cost_center_id") REFERENCES "cost_centers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "internal_orders" ADD CONSTRAINT "internal_orders_profit_center_id_fkey" FOREIGN KEY ("profit_center_id") REFERENCES "profit_centers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "profit_centers" ADD CONSTRAINT "profit_centers_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "profitability_segments" ADD CONSTRAINT "profitability_segments_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "profitability_segments" ADD CONSTRAINT "profitability_segments_material_id_fkey" FOREIGN KEY ("material_id") REFERENCES "materials"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "profitability_segments" ADD CONSTRAINT "profitability_segments_customer_id_fkey" FOREIGN KEY ("customer_id") REFERENCES "business_partners"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
