'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Check, LogOut, ShieldCheck, UserRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '../hooks/use-auth'
import { useUpdateMyProfile } from '../hooks/use-profile'
import { profileSchema } from '../validation/auth.schemas'

type Props = { onBack: () => void }

export function ProfilePage({ onBack }: Props) {
  const router = useRouter()
  const { viewer, loading, error: authError, signOut } = useAuth()
  const [updateProfile, updateState] = useUpdateMyProfile()
  const [displayName, setDisplayName] = useState('')
  const [avatarPath, setAvatarPath] = useState('')
  const [saved, setSaved] = useState(false)
  const [validationError, setValidationError] = useState<string | null>(null)

  useEffect(() => {
    if (!viewer) return
    setDisplayName(viewer.profile.displayName ?? '')
    setAvatarPath(viewer.profile.avatarPath ?? '')
  }, [viewer])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved(false)
    setValidationError(null)
    const parsed = profileSchema.safeParse({ displayName, avatarPath })
    if (!parsed.success) {
      setValidationError(parsed.error.issues.map((issue) => issue.message).join(' '))
      return
    }
    try {
      await updateProfile({ variables: { input: { displayName: parsed.data.displayName || null, avatarPath: parsed.data.avatarPath || null } } })
      setSaved(true)
    } catch {
      setValidationError('Could not save your profile. Please try again.')
    }
  }

  async function handleSignOut() {
    await signOut()
    router.replace('/login')
  }

  const initials = (displayName || viewer?.identity.email || 'U').split(/\s|@/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase()

  if (loading) return <div className="profile-page p-6 text-sm text-muted-foreground">Loading your account…</div>

  return (
    <div className="profile-page">
      <div className="profile-breadcrumb"><button type="button" onClick={onBack}><ArrowLeft size={14} /> Back to settings</button><span>/</span><span>Profile</span></div>
      <div className="page-heading profile-heading"><div><div className="eyebrow"><span className="eyebrow-dot" />YOUR ACCOUNT</div><h1>Profile</h1><p>Manage your profile and organization access.</p></div>{saved && <span className="profile-saved"><Check size={14} /> Changes saved</span>}</div>
      {(validationError || authError || updateState.error) && <div role="alert" className="mb-4 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">{validationError ?? updateState.error?.message ?? authError}</div>}
      <div className="profile-layout">
        <section className="panel profile-card">
          <div className="profile-identity"><div className="profile-large-avatar">{initials}</div><div><h2>{displayName || 'Your profile'}</h2><p>{viewer?.identity.email ?? 'Email unavailable'}</p><span className="profile-role"><ShieldCheck size={12} /> Signed in with Supabase</span></div></div>
          <div className="profile-card-divider" />
          <div className="profile-fact"><span><UserRound size={14} /> Organizations</span><b>{viewer?.organizationMemberships.length ?? 0}</b></div>
          <div className="mt-4 space-y-2">
            {viewer?.organizationMemberships.map((membership) => <div key={membership.id} className="rounded-lg border border-border px-3 py-2"><div className="flex items-center justify-between gap-3"><b className="text-sm">{membership.organization.name}</b><span className="text-xs text-muted-foreground">{membership.status.toLowerCase()}</span></div><p className="mt-1 text-xs text-muted-foreground">{membership.roles.map((role) => role.name).join(', ') || 'No organization role assigned'}</p></div>)}
          </div>
        </section>
        <form className="panel profile-form" onSubmit={submit}>
          <div className="settings-card-heading"><span className="settings-card-icon"><UserRound size={16} /></span><div><h2>Personal information</h2><p>Update the profile details stored for your account.</p></div></div>
          <div className="profile-fields">
            <div className="record-field"><Label htmlFor="profile-display-name">Display name</Label><Input id="profile-display-name" maxLength={160} value={displayName} onChange={(event) => { setDisplayName(event.target.value); setSaved(false) }} /></div>
            <div className="record-field"><Label htmlFor="profile-email">Sign-in email</Label><Input id="profile-email" type="email" readOnly value={viewer?.identity.email ?? ''} /></div>
            <div className="record-field"><Label htmlFor="profile-avatar-path">Avatar path</Label><Input id="profile-avatar-path" maxLength={2000} value={avatarPath} onChange={(event) => { setAvatarPath(event.target.value); setSaved(false) }} placeholder="Optional image URL" /></div>
          </div>
          <div className="profile-form-footer"><span>Sign-in email is managed by Supabase.</span><Button type="submit" disabled={updateState.loading}><Check size={14} /> {updateState.loading ? 'Saving…' : 'Save profile'}</Button></div>
          <div className="mt-5 border-t border-border pt-4"><Button type="button" variant="outline" onClick={handleSignOut}><LogOut size={14} /> Sign out</Button></div>
        </form>
      </div>
    </div>
  )
}
