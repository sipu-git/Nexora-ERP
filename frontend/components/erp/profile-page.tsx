'use client'

import { useState, type FormEvent } from 'react'
import { ArrowLeft, Check, MapPin, ShieldCheck, UserRound } from 'lucide-react'

type Props = { onBack: () => void }
type Profile = { name: string; title: string; email: string; phone: string; department: string; location: string }

const initialProfile: Profile = {
  name: 'Alex Morgan',
  title: 'Operations Director',
  email: 'alex@northstar.co',
  phone: '+1 (415) 555-0184',
  department: 'Operations',
  location: 'San Francisco, United States',
}

export function ProfilePage({ onBack }: Props) {
  const [profile, setProfile] = useState(initialProfile)
  const [saved, setSaved] = useState(false)
  const updateField = (field: keyof Profile, value: string) => {
    setProfile((current) => ({ ...current, [field]: value }))
    setSaved(false)
  }
  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaved(true)
  }

  return (
    <div className="profile-page">
      <div className="profile-breadcrumb"><button type="button" onClick={onBack}><ArrowLeft size={14} /> Back to settings</button><span>/</span><span>Profile</span></div>
      <div className="page-heading profile-heading"><div><div className="eyebrow"><span className="eyebrow-dot" />YOUR ACCOUNT</div><h1>Profile</h1><p>Manage your personal details and workspace information.</p></div>{saved && <span className="profile-saved"><Check size={14} /> Changes saved</span>}</div>
      <div className="profile-layout">
        <section className="panel profile-card"><div className="profile-identity"><div className="profile-large-avatar">{profile.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</div><div><h2>{profile.name}</h2><p>{profile.title}</p><span className="profile-role"><ShieldCheck size={12} /> Workspace administrator</span></div></div><div className="profile-card-divider"/><div className="profile-fact"><span><MapPin size={14} /> Location</span><b>{profile.location}</b></div><div className="profile-fact"><span><UserRound size={14} /> Department</span><b>{profile.department}</b></div></section>
        <form className="panel profile-form" onSubmit={saveProfile}><div className="settings-card-heading"><span className="settings-card-icon"><UserRound size={16} /></span><div><h2>Personal information</h2><p>Update the details used across your workspace.</p></div></div><div className="profile-fields"><label className="record-field"><span>Full name</span><input required value={profile.name} onChange={(event) => updateField('name', event.target.value)} /></label><label className="record-field"><span>Job title</span><input required value={profile.title} onChange={(event) => updateField('title', event.target.value)} /></label><label className="record-field"><span>Work email</span><input type="email" required value={profile.email} onChange={(event) => updateField('email', event.target.value)} /></label><label className="record-field"><span>Phone</span><input value={profile.phone} onChange={(event) => updateField('phone', event.target.value)} /></label><label className="record-field"><span>Department</span><input required value={profile.department} onChange={(event) => updateField('department', event.target.value)} /></label><label className="record-field"><span>Location</span><input required value={profile.location} onChange={(event) => updateField('location', event.target.value)} /></label></div><div className="profile-form-footer"><span>Profile updates are local to this preview.</span><button className="button-primary" type="submit"><Check size={14} /> Save profile</button></div></form>
      </div>
    </div>
  )
}
