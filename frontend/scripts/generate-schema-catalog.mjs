import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const modelsRoot = path.join(root, 'server/shared/prisma/models')
const enumsRoot = path.join(root, 'server/shared/prisma/enums')
const groups = {
  auth: ['Access & organization', 'Users, roles, permissions, and tenant structure'],
  shared: ['Master data', 'Shared company and business partner records'],
  'sales-distribution': ['Sales & distribution', 'CRM, quotations, and sales orders'],
  hcm: ['Human capital', 'Employee lifecycle, attendance, leave, payroll, and recruiting'],
  'project-management': ['Project management', 'Projects, work breakdown, time, budgets, and settlement'],
  'finance-accounting': ['Finance & accounting', 'General ledger, receivables, payables, and banking'],
  'material-management': ['Material management', 'Purchasing, inventory, materials, and receipts'],
  'production-planning': ['Production planning', 'BOMs, routings, orders, and confirmations'],
  'management-controlling': ['Management controlling', 'Cost centers, budgets, allocations, and profitability'],
}
const scalarTypes = new Set(['String', 'Int', 'BigInt', 'Float', 'Decimal', 'Boolean', 'DateTime', 'Json', 'Bytes'])

const enums = {}
for (const dir of (await readdir(enumsRoot, { withFileTypes: true })).filter((item) => item.isDirectory()).sort((a, b) => a.name.localeCompare(b.name))) {
  for (const filename of (await readdir(path.join(enumsRoot, dir.name))).filter((file) => file.endsWith('.prisma')).sort()) {
    const contents = await readFile(path.join(enumsRoot, dir.name, filename), 'utf8')
    for (const match of contents.matchAll(/enum\s+(\w+)\s*\{([\s\S]*?)\}/g)) {
      const values = match[2]
        .split(/\r?\n/)
        .map((line) => line.replace(/\/\/.*$/, '').trim())
        .filter(Boolean)
        .map((line) => line.split(/\s+/)[0])
      if (values.length) enums[match[1]] = values
    }
  }
}

const modules = []
for (const dir of (await readdir(modelsRoot, { withFileTypes: true })).filter((item) => item.isDirectory()).sort((a, b) => a.name.localeCompare(b.name))) {
  const [, description] = groups[dir.name] ?? [dir.name, '']
  const label = dir.name
  const entities = []
  for (const filename of (await readdir(path.join(modelsRoot, dir.name))).filter((file) => file.endsWith('.prisma')).sort()) {
    const contents = await readFile(path.join(modelsRoot, dir.name, filename), 'utf8')
    for (const match of contents.matchAll(/model\s+(\w+)\s*\{([\s\S]*?)\n\}/g)) {
      const [, name, body] = match
      const fields = []
      const relations = {}
      for (const raw of body.split(/\r?\n/)) {
        const line = raw.trim()
        if (!line || line.startsWith('//') || line.startsWith('@@')) continue
        if (line.includes('@relation')) {
          const relMatch = line.match(/^(\w+)\s+(\w+)(\?|\[\])?.*@relation\(.*fields:\s*\[([^\]]+)\].*references:\s*\[([^\]]+)\]/)
          if (relMatch) {
            const fkFields = relMatch[4].split(',').map((s) => s.trim())
            const refFields = relMatch[5].split(',').map((s) => s.trim())
            fkFields.forEach((fk, idx) => {
              relations[fk] = { targetModel: relMatch[2], targetField: refFields[idx] || 'id' }
            })
          }
          continue
        }
        const fieldMatch = line.match(/^(\w+)\s+([\w]+)(\[\])?(\?)?\s*(.*)$/)
        if (!fieldMatch) continue
        const [, field, kind, isList, optional, attrs] = fieldMatch
        if (isList) continue
        if (scalarTypes.has(kind)) {
          fields.push({
            name: field,
            type: kind.toLowerCase(),
            optional: !!optional,
            default: attrs.includes('@default('),
            isId: attrs.includes('@id'),
            isUpdatedAt: attrs.includes('@updatedAt'),
          })
        } else if (enums[kind]) {
          fields.push({
            name: field,
            type: 'enum',
            enumName: kind,
            optional: !!optional,
            default: attrs.includes('@default('),
            isId: false,
            isUpdatedAt: false,
          })
        }
      }
      for (const field of fields) {
        if (relations[field.name]) field.relation = relations[field.name]
      }
      if (fields.length) {
        entities.push({
          id: `${name[0].toLowerCase()}${name.slice(1)}`,
          name,
          label: name.replace(/([a-z0-9])([A-Z])/g, '$1 $2'),
          source: path.basename(filename, '.prisma'),
          fields,
        })
      }
    }
  }
  if (entities.length) modules.push({ id: dir.name, label, description, entities })
}
const output = `// Internal metadata generated from server/shared/prisma. Do not render raw field names, types, or IDs in the UI.\n` +
  `// Run \`node scripts/generate-schema-catalog.mjs\` from frontend.\n` +
  `export type SchemaRelation = { targetModel: string; targetField: string }\n` +
  `export type SchemaField = {\n` +
  `  name: string\n` +
  `  type: 'string' | 'int' | 'bigint' | 'float' | 'decimal' | 'boolean' | 'datetime' | 'json' | 'bytes' | 'enum'\n` +
  `  enumName?: string\n` +
  `  optional: boolean\n` +
  `  default: boolean\n` +
  `  isId: boolean\n` +
  `  isUpdatedAt: boolean\n` +
  `  relation?: SchemaRelation\n` +
  `}\n` +
  `export type SchemaEntity = { id: string; name: string; label: string; source: string; fields: SchemaField[] }\n` +
  `export type SchemaModule = { id: string; label: string; description: string; entities: SchemaEntity[] }\n\n` +
  `export const schemaEnums: Record<string, readonly string[]> = ${JSON.stringify(enums, null, 2)}\n\n` +
  `export const schemaModules: SchemaModule[] = ${JSON.stringify(modules, null, 2)}\n`
await writeFile(path.join(root, 'frontend/components/erp/schema-catalog.ts'), output, 'utf8')
console.log(`Generated ${modules.length} modules, ${modules.reduce((total, item) => total + item.entities.length, 0)} models, and ${Object.keys(enums).length} enums.`)
