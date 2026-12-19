import { SchemaWorkspace } from '@/components/erp/schema-workspace'

type PageProps = { searchParams: Promise<{ module?: string; submodule?: string }> }

export default async function Page({ searchParams }: PageProps) {
  await searchParams
  return <SchemaWorkspace />
}
