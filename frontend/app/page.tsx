import { ErpShell } from '@/components/erp/erp-shell'

type PageProps = { searchParams: Promise<{ module?: string; submodule?: string }> }

export default async function Page({ searchParams }: PageProps) {
  const { module, submodule } = await searchParams
  return <ErpShell initialModule={module} initialSubmodule={submodule} />
}
