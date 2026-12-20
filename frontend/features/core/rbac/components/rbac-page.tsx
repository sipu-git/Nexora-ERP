'use client'

import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { LoaderCircle, Plus, Save, ShieldCheck, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '../../authentication/hooks/use-auth'
import { useOrganizationMembers } from '../../organization/hooks/use-organization'
import { groupPermissionsByModule } from '../utils/group-permissions'
import { useMyPermissions, usePermissionCatalog, useRbacMutations, useRoles } from '../hooks/use-rbac'
import type { AccessScope, Role } from '../../authentication/types/auth.types'
import { createRoleSchema, permissionSelectionSchema, roleAssignmentSchema, updateRoleSchema } from '../validation/rbac.schemas'

export function RbacPage() {
  const { viewer, loading: authLoading } = useAuth()
  const [organizationId, setOrganizationId] = useState('')
  const [selectedRoleId, setSelectedRoleId] = useState('')
  const [roleName, setRoleName] = useState('')
  const [newRoleName, setNewRoleName] = useState('')
  const [newRoleScope, setNewRoleScope] = useState<AccessScope>('ORGANIZATION')
  const [memberId, setMemberId] = useState('')
  const [companyMemberId, setCompanyMemberId] = useState('')
  const [roleIdToAssign, setRoleIdToAssign] = useState('')
  const [permissionCodes, setPermissionCodes] = useState<string[]>([])
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    const firstMembership = viewer?.organizationMemberships.find((membership) => membership.status === 'ACTIVE')
    if (!organizationId && firstMembership) setOrganizationId(firstMembership.organizationId)
  }, [organizationId, viewer?.organizationMemberships])

  const { data: roleData, loading: rolesLoading, error: rolesError, refetch: refetchRoles } = useRoles(organizationId || undefined)
  const { data: permissionData, loading: permissionsLoading } = usePermissionCatalog(organizationId || undefined)
  const { data: myPermissionData } = useMyPermissions(organizationId || undefined)
  const { data: membersData, refetch: refetchMembers } = useOrganizationMembers(organizationId || undefined)
  const actions = useRbacMutations(organizationId || undefined)
  const roles = roleData?.roles ?? []
  const members = membersData?.organizationMembers.nodes ?? []
  const selectedRole = roles.find((role) => role.id === selectedRoleId) ?? roles[0]
  const groupedPermissions = useMemo(() => groupPermissionsByModule(permissionData?.permissionCatalog ?? []), [permissionData])

  useEffect(() => {
    if (!selectedRole) return
    setSelectedRoleId(selectedRole.id)
    setRoleName(selectedRole.name)
    setPermissionCodes(selectedRole.permissions.map((permission) => permission.code))
  }, [selectedRole])

  async function createRole(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage(null)
    try {
      const parsed = createRoleSchema.safeParse({ name: newRoleName, scope: newRoleScope })
      if (!parsed.success) {
        setErrorMessage(parsed.error.issues.map((issue) => issue.message).join(' '))
        return
      }
      const result = await actions.createRole({ variables: { organizationId, input: { ...parsed.data, permissionCodes: [] } } })
      setNewRoleName('')
      const createdRoleId = result.data?.createRole.id
      await refetchRoles()
      if (createdRoleId) setSelectedRoleId(createdRoleId)
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not create the role.')
    }
  }

  async function saveRole(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedRole) return
    setErrorMessage(null)
    try {
      const parsedName = updateRoleSchema.safeParse({ name: roleName })
      const parsedPermissions = permissionSelectionSchema.safeParse(permissionCodes)
      if (!parsedName.success || !parsedPermissions.success) {
        setErrorMessage([...(!parsedName.success ? parsedName.error.issues : []), ...(!parsedPermissions.success ? parsedPermissions.error.issues : [])].map((issue) => issue.message).join(' '))
        return
      }
      await actions.updateRole({ variables: { organizationId, roleId: selectedRole.id, input: parsedName.data } })
      await actions.setRolePermissions({ variables: { organizationId, roleId: selectedRole.id, permissionCodes: parsedPermissions.data } })
      await refetchRoles()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not save role changes.')
    }
  }

  async function removeRole() {
    if (!selectedRole || !window.confirm(`Delete the ${selectedRole.name} role?`)) return
    setErrorMessage(null)
    try {
      await actions.deleteRole({ variables: { organizationId, roleId: selectedRole.id } })
      setSelectedRoleId('')
      await refetchRoles()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not delete this role.')
    }
  }

  async function assignOrganizationRole(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!memberId || !roleIdToAssign) return
    setErrorMessage(null)
    try {
      const parsed = roleAssignmentSchema.safeParse({ organizationId, memberId, roleId: roleIdToAssign })
      if (!parsed.success) {
        setErrorMessage(parsed.error.issues.map((issue) => issue.message).join(' '))
        return
      }
      await actions.assignOrganizationRole({ variables: { organizationId: parsed.data.organizationId, organizationMemberId: parsed.data.memberId, roleId: parsed.data.roleId } })
      await refetchMembers()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not assign the role.')
    }
  }

  async function revokeOrganizationRole(organizationMemberId: string, roleId: string) {
    setErrorMessage(null)
    try {
      await actions.revokeOrganizationRole({ variables: { organizationId, organizationMemberId, roleId } })
      await refetchMembers()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not revoke the role.')
    }
  }

  async function assignCompanyRole(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!companyMemberId || !roleIdToAssign) return
    const companyMember = members.flatMap((member) => member.companyMemberships).find((item) => item.id === companyMemberId)
    if (!companyMember) return
    setErrorMessage(null)
    try {
      const parsed = roleAssignmentSchema.safeParse({ organizationId, memberId: companyMemberId, roleId: roleIdToAssign })
      if (!parsed.success) {
        setErrorMessage(parsed.error.issues.map((issue) => issue.message).join(' '))
        return
      }
      await actions.assignCompanyRole({ variables: { organizationId: parsed.data.organizationId, companyId: companyMember.companyId, companyMemberId: parsed.data.memberId, roleId: parsed.data.roleId } })
      await refetchMembers()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not assign the company role.')
    }
  }

  async function revokeCompanyRole(companyMemberId: string, role: Role) {
    const companyMember = members.flatMap((member) => member.companyMemberships).find((item) => item.id === companyMemberId)
    if (!companyMember) return
    setErrorMessage(null)
    try {
      await actions.revokeCompanyRole({ variables: { organizationId, companyId: companyMember.companyId, companyMemberId, roleId: role.id } })
      await refetchMembers()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not revoke the company role.')
    }
  }

  function togglePermission(code: string) {
    setPermissionCodes((current) => current.includes(code) ? current.filter((item) => item !== code) : [...current, code])
  }

  if (authLoading) return <div className="mx-auto max-w-6xl p-6 text-sm text-muted-foreground">Loading access controls…</div>
  const pageError = errorMessage ?? rolesError?.message ?? actions.error?.message

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6">
      <header><p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Core · RBAC</p><h1 className="mt-2 text-2xl font-semibold tracking-tight">Roles and permissions</h1><p className="mt-1 text-sm text-muted-foreground">Create scoped roles, grant catalog permissions, and assign them to active members.</p></header>
      {pageError && <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">{pageError}</div>}
      <div className="flex flex-wrap items-end gap-3"><div className="min-w-[240px] space-y-1.5"><Label htmlFor="rbac-organization">Organization</Label><select id="rbac-organization" className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm" value={organizationId} onChange={(event) => { setOrganizationId(event.target.value); setSelectedRoleId('') }}>{viewer?.organizationMemberships.map((membership) => <option key={membership.id} value={membership.organizationId}>{membership.organization.name}</option>)}</select></div><div className="rounded-lg border border-border px-3 py-2 text-xs text-muted-foreground">Your permissions: {myPermissionData?.myPermissions.codes.length ?? 0}</div></div>
      <div className="grid gap-5 xl:grid-cols-[minmax(250px,.75fr)_minmax(0,1.5fr)]">
        <Card className="self-start"><CardHeader><CardTitle className="flex items-center gap-2"><ShieldCheck className="size-4 text-primary" />Organization roles</CardTitle><CardDescription>Choose a role to inspect or update its permission grants.</CardDescription></CardHeader><CardContent className="space-y-2">
          {rolesLoading ? <p className="py-4 text-sm text-muted-foreground"><LoaderCircle className="mr-2 inline size-4 animate-spin" />Loading roles</p> : roles.map((role) => <button type="button" key={role.id} onClick={() => setSelectedRoleId(role.id)} className={`w-full rounded-lg border px-3 py-2.5 text-left ${selectedRole?.id === role.id ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'}`}><span className="flex items-center justify-between gap-2"><b className="text-sm">{role.name}</b><span className="text-[10px] uppercase tracking-wide text-muted-foreground">{role.scope.toLowerCase()}</span></span><small className="mt-1 block text-xs text-muted-foreground">{role.permissions.length} permissions</small></button>)}
          {!rolesLoading && !roles.length && <p className="py-3 text-sm text-muted-foreground">No roles are available.</p>}
          <form className="mt-4 space-y-2 border-t border-border pt-4" onSubmit={createRole}><Label htmlFor="new-role-name">Create role</Label><Input id="new-role-name" required maxLength={100} value={newRoleName} onChange={(event) => setNewRoleName(event.target.value)} placeholder="Role name" /><select className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm" value={newRoleScope} onChange={(event) => setNewRoleScope(event.target.value as AccessScope)}><option value="ORGANIZATION">Organization scope</option><option value="COMPANY">Company scope</option></select><Button type="submit" variant="outline" disabled={!organizationId || actions.loading}><Plus />Create role</Button></form>
        </CardContent></Card>

        <div className="space-y-5">
          <Card><CardHeader><CardTitle>Permission grants</CardTitle><CardDescription>Company scope roles cannot receive organization administration permissions.</CardDescription></CardHeader><CardContent>
            {selectedRole ? <form onSubmit={saveRole} className="space-y-4"><div className="flex flex-wrap items-end gap-2"><div className="min-w-48 flex-1 space-y-1.5"><Label htmlFor="role-name">Role name</Label><Input id="role-name" maxLength={100} value={roleName} onChange={(event) => setRoleName(event.target.value)} /></div><Button disabled={actions.loading}><Save />Save role</Button><Button type="button" variant="destructive" onClick={() => void removeRole()} disabled={actions.loading || selectedRole.name === 'Owner'}><Trash2 />Delete</Button></div>
              {permissionsLoading ? <p className="text-sm text-muted-foreground">Loading permission catalog…</p> : <div className="grid gap-3 md:grid-cols-2">{Object.entries(groupedPermissions).map(([module, permissions]) => <section key={module} className="rounded-lg border border-border p-3"><h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{module}</h3><div className="space-y-2">{permissions.map((permission) => <label key={permission.code} className="flex cursor-pointer items-start gap-2 text-sm"><input type="checkbox" className="mt-0.5 accent-primary" checked={permissionCodes.includes(permission.code)} disabled={selectedRole.scope === 'COMPANY' && permission.code.startsWith('auth.')} onChange={() => togglePermission(permission.code)} /><span><b className="block text-xs font-medium">{permission.code}</b><small className="text-xs text-muted-foreground">{permission.description}</small></span></label>)}</div></section>)}</div>}
            </form> : <p className="text-sm text-muted-foreground">Select a role to view its permissions.</p>}
          </CardContent></Card>

          <Card><CardHeader><CardTitle>Organization role assignments</CardTitle><CardDescription>Assign an organization role to an active member. You can revoke it from the member’s row.</CardDescription></CardHeader><CardContent className="space-y-4">
            <form className="flex flex-col gap-2 sm:flex-row sm:items-end" onSubmit={assignOrganizationRole}><div className="min-w-40 flex-1 space-y-1.5"><Label htmlFor="assignment-member">Active member</Label><select id="assignment-member" className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm" required value={memberId} onChange={(event) => setMemberId(event.target.value)}><option value="">Choose a member</option>{members.filter((member) => member.status === 'ACTIVE').map((member) => <option key={member.id} value={member.id}>{member.user.displayName || member.userId}</option>)}</select></div><div className="min-w-40 flex-1 space-y-1.5"><Label htmlFor="assignment-role">Organization role</Label><select id="assignment-role" className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm" required value={roleIdToAssign} onChange={(event) => setRoleIdToAssign(event.target.value)}><option value="">Choose a role</option>{roles.filter((role) => role.scope === 'ORGANIZATION').map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}</select></div><Button disabled={actions.loading}><Plus />Assign role</Button></form>
            <div className="divide-y divide-border rounded-lg border border-border">{members.filter((member) => member.status === 'ACTIVE').map((member) => <div key={member.id} className="flex flex-wrap items-center justify-between gap-3 px-3 py-2.5"><div><b className="text-sm">{member.user.displayName || member.userId}</b><p className="text-xs text-muted-foreground">{member.roles.map((role) => role.name).join(', ') || 'No roles'}</p></div><div className="flex flex-wrap gap-1">{member.roles.filter((role) => role.scope === 'ORGANIZATION').map((role) => <Button type="button" key={role.id} size="sm" variant="outline" disabled={actions.loading || role.name === 'Owner'} onClick={() => void revokeOrganizationRole(member.id, role.id)}>Revoke {role.name}</Button>)}</div></div>)}</div>
          </CardContent></Card>

          <Card><CardHeader><CardTitle>Company role assignments</CardTitle><CardDescription>Assign a company role to one of the active company memberships in this organization.</CardDescription></CardHeader><CardContent className="space-y-3">
            <form className="flex flex-col gap-2 sm:flex-row sm:items-end" onSubmit={assignCompanyRole}><div className="min-w-40 flex-1 space-y-1.5"><Label htmlFor="company-member">Company membership</Label><select id="company-member" className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm" required value={companyMemberId} onChange={(event) => setCompanyMemberId(event.target.value)}><option value="">Choose membership</option>{members.flatMap((member) => member.companyMemberships.filter((item) => item.status === 'ACTIVE').map((companyMember) => <option key={companyMember.id} value={companyMember.id}>{member.user.displayName || member.userId} · {companyMember.company.name}</option>))}</select></div><div className="min-w-40 flex-1 space-y-1.5"><Label htmlFor="company-role">Company role</Label><select id="company-role" className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm" required value={roleIdToAssign} onChange={(event) => setRoleIdToAssign(event.target.value)}><option value="">Choose a role</option>{roles.filter((role) => role.scope === 'COMPANY').map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}</select></div><Button disabled={actions.loading}><Plus />Assign role</Button></form>
            <div className="space-y-2">{members.flatMap((member) => member.companyMemberships.flatMap((companyMember) => companyMember.roles.map((role) => <div key={`${companyMember.id}-${role.id}`} className="flex items-center justify-between rounded-lg border border-border px-3 py-2"><span className="text-sm">{member.user.displayName || member.userId} · {companyMember.company.name} · {role.name}</span><Button type="button" size="sm" variant="outline" disabled={actions.loading} onClick={() => void revokeCompanyRole(companyMember.id, role)}>Revoke</Button></div>)))}</div>
          </CardContent></Card>
        </div>
      </div>
    </main>
  )
}
