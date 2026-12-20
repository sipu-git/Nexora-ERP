// Internal metadata used by the module workspace. Database field details are not shown directly in the UI.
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
