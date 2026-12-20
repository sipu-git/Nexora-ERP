import { authSchemaModule } from '@/features/core/authentication/types/schema-catalog'
import { financeAccountingSchemaModule } from '@/features/finance-accounting/types/schema-catalog'
import { hcmSchemaModule } from '@/features/hcm-management/types/schema-catalog'
import { managementControllingSchemaModule } from '@/features/management-controlling/types/schema-catalog'
import { materialManagementSchemaModule } from '@/features/material-management/types/schema-catalog'
import { productionPlanningSchemaModule } from '@/features/production-planning/types/schema-catalog'
import { projectManagementSchemaModule } from '@/features/project-management/types/schema-catalog'
import { salesDistributionSchemaModule } from '@/features/sales-distribution/types/schema-catalog'
import { sharedSchemaModule } from '@/features/shared/master-data/types/schema-catalog'
import { schemaEnums } from '../types/schema-enums'
import type { SchemaModule } from '../types/schema-types'

export { schemaEnums }
export type { SchemaEntity, SchemaField, SchemaModule, SchemaRelation } from '../types/schema-types'

export const schemaModules: SchemaModule[] = [
  authSchemaModule,
  financeAccountingSchemaModule,
  hcmSchemaModule,
  managementControllingSchemaModule,
  materialManagementSchemaModule,
  productionPlanningSchemaModule,
  projectManagementSchemaModule,
  salesDistributionSchemaModule,
  sharedSchemaModule,
]
