'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { Building2, LoaderCircle, Plus, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '../../authentication/hooks/use-auth'
import { useCompanyMembers, useOrganization, useOrganizationMembers, useOrganizationMutations } from '../hooks/use-organization'
import { memberDisplayName } from '../utils/member-display'
import type { MembershipStatus } from '../../authentication/types/auth.types'
import { companyMembershipSchema, existingUserMembershipSchema, organizationFormSchema } from '../validation/organization.schemas'

export function OrganizationPage() {
  const { viewer, loading: authLoading, refreshViewer } = useAuth()
  const [organizationId, setOrganizationId] = useState('')
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [userId, setUserId] = useState('')
  const [companyId, setCompanyId] = useState('')
  const [organizationName, setOrganizationName] = useState('')
  const [organizationSlug, setOrganizationSlug] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const memberships = viewer?.organizationMemberships ?? []

  useEffect(() => {
    if (!organizationId && memberships[0]) setOrganizationId(memberships[0].organizationId)
  }, [memberships, organizationId])

  const { data, loading: membersLoading, error: membersError, refetch } = useOrganizationMembers(organizationId || undefined)
  const { data: organizationData, refetch: refetchOrganization } = useOrganization(organizationId || undefined)
  const { data: companyData, loading: companiesLoading, refetch: refetchCompanies } = useCompanyMembers(organizationId || undefined, companyId || undefined)
  const actions = useOrganizationMutations(organizationId || undefined)

  useEffect(() => {
    if (!organizationData?.organization) return
    setOrganizationName(organizationData.organization.name)
    setOrganizationSlug(organizationData.organization.slug)
  }, [organizationData])

  async function createOrganization(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage(null)
    try {
      const parsed = organizationFormSchema.safeParse({ name, slug })
      if (!parsed.success) {
        setErrorMessage(parsed.error.issues.map((issue) => issue.message).join(' '))
        return
      }
      const result = await actions.createOrganization({ variables: { input: parsed.data } })
      const createdId = result.data?.createOrganization.id
      await refreshViewer()
      if (createdId) setOrganizationId(createdId)
      setName('')
      setSlug('')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not create the organization.')
    }
  }

  async function inviteExistingUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!organizationId) return
    setErrorMessage(null)
    try {
      const parsed = existingUserMembershipSchema.safeParse({ organizationId, userId })
      if (!parsed.success) {
        setErrorMessage(parsed.error.issues.map((issue) => issue.message).join(' '))
        return
      }
      await actions.addExistingUser(parsed.data)
      setUserId('')
      await refetch()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not add this user.')
    }
  }

  async function changeMemberStatus(memberId: string, status: MembershipStatus) {
    if (!organizationId) return
    setErrorMessage(null)
    try {
      await actions.updateOrganizationMemberStatus({ organizationId, memberId, status })
      await refetch()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not update the membership.')
    }
  }

  async function updateOrganization(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!organizationId) return
    setErrorMessage(null)
    try {
      const parsed = organizationFormSchema.safeParse({ name: organizationName, slug: organizationSlug })
      if (!parsed.success) {
        setErrorMessage(parsed.error.issues.map((issue) => issue.message).join(' '))
        return
      }
      await actions.updateOrganization({ organizationId, input: parsed.data })
      await refetchOrganization()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not update the organization.')
    }
  }

  async function addCompanyMembership(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const organizationMemberId = event.currentTarget.elements.namedItem('company-member-org-id')
    if (!organizationId || !(organizationMemberId instanceof HTMLInputElement)) return
    setErrorMessage(null)
    try {
      const parsed = companyMembershipSchema.safeParse({ organizationId, companyId, organizationMemberId: organizationMemberId.value })
      if (!parsed.success) {
        setErrorMessage(parsed.error.issues.map((issue) => issue.message).join(' '))
        return
      }
      await actions.addCompanyMember(parsed.data)
      organizationMemberId.value = ''
      await refetchCompanies()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not add the company membership.')
    }
  }

  async function changeCompanyStatus(memberId: string, status: MembershipStatus) {
    if (!organizationId || !companyId) return
    setErrorMessage(null)
    try {
      await actions.updateCompanyMemberStatus({ organizationId, companyId, memberId, status })
      await refetchCompanies()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not update the company membership.')
    }
  }

  const pageError = errorMessage ?? membersError?.message ?? actions.error?.message

  if (authLoading) return <div className="mx-auto max-w-6xl p-6 text-sm text-muted-foreground">Loading organization access…</div>

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6">
      <header><p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Core · Organization</p><h1 className="mt-2 text-2xl font-semibold tracking-tight">Organizations and members</h1><p className="mt-1 text-sm text-muted-foreground">Create an organization and manage its existing user memberships.</p></header>
      {pageError && <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">{pageError}</div>}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <Card className="self-start">
          <CardHeader><CardTitle className="flex items-center gap-2"><Building2 className="size-4 text-primary" />Create organization</CardTitle><CardDescription>You will become its owner and receive the initial role grants.</CardDescription></CardHeader>
          <CardContent><form className="space-y-3" onSubmit={createOrganization}>
            <div className="space-y-1.5"><Label htmlFor="organization-name">Name</Label><Input id="organization-name" required maxLength={160} value={name} onChange={(event) => setName(event.target.value)} /></div>
            <div className="space-y-1.5"><Label htmlFor="organization-slug">Slug</Label><Input id="organization-slug" required maxLength={100} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={slug} onChange={(event) => setSlug(event.target.value)} placeholder="northstar-group" /></div>
            <Button disabled={actions.loading}><Plus />Create organization</Button>
          </form></CardContent>
        </Card>

        {organizationId && <Card className="self-start"><CardHeader><CardTitle>Organization settings</CardTitle><CardDescription>Update the organization display name and workspace slug.</CardDescription></CardHeader><CardContent><form className="space-y-3" onSubmit={updateOrganization}><div className="space-y-1.5"><Label htmlFor="edit-organization-name">Name</Label><Input id="edit-organization-name" required maxLength={160} value={organizationName} onChange={(event) => setOrganizationName(event.target.value)} /></div><div className="space-y-1.5"><Label htmlFor="edit-organization-slug">Slug</Label><Input id="edit-organization-slug" required maxLength={100} value={organizationSlug} onChange={(event) => setOrganizationSlug(event.target.value)} /></div><Button variant="outline" disabled={actions.loading}>Save organization</Button></form></CardContent></Card>}

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><UserPlus className="size-4 text-primary" />Member access</CardTitle><CardDescription>Membership invitations currently target a registered user profile by Supabase user ID.</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            {memberships.length > 0 && <div className="space-y-1.5"><Label htmlFor="organization-choice">Organization</Label><select id="organization-choice" className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm" value={organizationId} onChange={(event) => setOrganizationId(event.target.value)}>{memberships.map((membership) => <option key={membership.id} value={membership.organizationId}>{membership.organization.name}</option>)}</select></div>}
            {organizationId && <form className="flex flex-col gap-2 sm:flex-row sm:items-end" onSubmit={inviteExistingUser}><div className="min-w-0 flex-1 space-y-1.5"><Label htmlFor="user-id">Registered user ID</Label><Input id="user-id" required value={userId} onChange={(event) => setUserId(event.target.value)} placeholder="Supabase user UUID" /></div><Button disabled={actions.loading}><UserPlus />Add member</Button></form>}
            {!organizationId && <p className="rounded-lg bg-muted px-3 py-3 text-sm text-muted-foreground">Create or join an organization to manage its members.</p>}
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[520px] text-left text-sm"><thead className="bg-muted/60 text-xs text-muted-foreground"><tr><th className="px-3 py-2.5 font-medium">Member</th><th className="px-3 py-2.5 font-medium">Status</th><th className="px-3 py-2.5 font-medium">Roles</th><th className="px-3 py-2.5" /></tr></thead><tbody className="divide-y divide-border">
                {membersLoading ? <tr><td colSpan={4} className="px-3 py-5 text-center text-muted-foreground"><LoaderCircle className="mr-2 inline size-4 animate-spin" />Loading members</td></tr> : data?.organizationMembers.nodes.map((member) => <tr key={member.id}><td className="px-3 py-3"><b>{memberDisplayName(member)}</b><small className="block text-xs text-muted-foreground">{member.userId}</small></td><td className="px-3 py-3">{member.status.toLowerCase()}</td><td className="px-3 py-3">{member.roles.map((role) => role.name).join(', ') || '—'}</td><td className="px-3 py-3 text-right"><select aria-label={`Change ${memberDisplayName(member)} status`} className="h-8 rounded-md border border-input bg-background px-2 text-xs" value={member.status} disabled={actions.loading} onChange={(event) => void changeMemberStatus(member.id, event.target.value as MembershipStatus)}>{(['INVITED', 'ACTIVE', 'SUSPENDED', 'REMOVED'] as MembershipStatus[]).map((status) => <option key={status} value={status}>{status.toLowerCase()}</option>)}</select></td></tr>)}
                {!membersLoading && !data?.organizationMembers.nodes.length && <tr><td colSpan={4} className="px-3 py-5 text-center text-muted-foreground">No members found.</td></tr>}
              </tbody></table>
            </div>
          </CardContent>
        </Card>
      </div>

      {organizationId && <Card><CardHeader><CardTitle>Company memberships</CardTitle><CardDescription>Use a company ID and an active organization member ID to add membership, then manage status below.</CardDescription></CardHeader><CardContent className="space-y-4">
        <form className="grid gap-3 md:grid-cols-3" onSubmit={addCompanyMembership}><div className="space-y-1.5"><Label htmlFor="company-id">Company ID</Label><Input id="company-id" required value={companyId} onChange={(event) => setCompanyId(event.target.value)} /></div><div className="space-y-1.5"><Label htmlFor="company-member-org-id">Organization member ID</Label><Input id="company-member-org-id" name="company-member-org-id" required /></div><div className="flex items-end"><Button disabled={actions.loading || !companyId}><UserPlus />Add company member</Button></div></form>
        {companyId && <div className="overflow-x-auto rounded-lg border border-border"><table className="w-full min-w-[470px] text-left text-sm"><thead className="bg-muted/60 text-xs text-muted-foreground"><tr><th className="px-3 py-2.5 font-medium">Member ID</th><th className="px-3 py-2.5 font-medium">Company</th><th className="px-3 py-2.5 font-medium">Status</th><th className="px-3 py-2.5" /></tr></thead><tbody className="divide-y divide-border">{companiesLoading ? <tr><td colSpan={4} className="px-3 py-4 text-center text-muted-foreground">Loading company members…</td></tr> : companyData?.companyMembers.nodes.map((member) => <tr key={member.id}><td className="px-3 py-3">{member.organizationMemberId}</td><td className="px-3 py-3">{member.company.name}</td><td className="px-3 py-3">{member.status.toLowerCase()}</td><td className="px-3 py-3 text-right"><select aria-label="Change company membership status" className="h-8 rounded-md border border-input bg-background px-2 text-xs" value={member.status} disabled={actions.loading} onChange={(event) => void changeCompanyStatus(member.id, event.target.value as MembershipStatus)}>{(['ACTIVE', 'SUSPENDED', 'REMOVED'] as MembershipStatus[]).map((status) => <option key={status} value={status}>{status.toLowerCase()}</option>)}</select></td></tr>)}{!companiesLoading && !companyData?.companyMembers.nodes.length && <tr><td colSpan={4} className="px-3 py-4 text-center text-muted-foreground">No company members found.</td></tr>}</tbody></table></div>}
      </CardContent></Card>}
    </main>
  )
}
