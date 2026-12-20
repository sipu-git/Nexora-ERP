import { ModuleManagementPage } from '@/features/core/module-management/pages/module-management-page'
import { AuthGate } from '@/features/core/authentication/components/auth-gate'

type PageProps = { searchParams: Promise<{ module?: string; submodule?: string }> }

export default function Page() {
  return <AuthGate><ModuleManagementPage /></AuthGate>
}
