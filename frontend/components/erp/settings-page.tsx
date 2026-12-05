'use client'

import { ArrowRight, Check, Moon, Palette, RotateCcw, Sun, UserRound } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '@/lib/hooks'
import { setAccent, setColorMode } from '@/lib/theme-slice'

type Props = { onOpenProfile: () => void }

export function SettingsPage({ onOpenProfile }: Props) {
  const dispatch = useAppDispatch()
  const { accent, mode } = useAppSelector((state) => state.theme)

  return (
    <div className="settings-page">
      <div className="page-heading settings-heading"><div><div className="eyebrow"><span className="eyebrow-dot" />WORKSPACE PREFERENCES</div><h1>Settings</h1><p>Manage appearance and account preferences for your workspace.</p></div><button className="button-secondary" onClick={onOpenProfile}><UserRound size={15} /> Open profile <ArrowRight size={13} /></button></div>
      <div className="settings-layout">
        <nav className="panel settings-nav" aria-label="Settings sections"><span className="nav-caption">PREFERENCES</span><button className="settings-nav-item settings-nav-active"><Palette size={15} /> Appearance</button><button className="settings-nav-item" onClick={onOpenProfile}><UserRound size={15} /> Profile & account <ArrowRight size={13} /></button><div className="settings-nav-note"><span className="settings-nav-dot" />Workspace defaults<span>Changes apply to this browser session.</span></div></nav>
        <div className="settings-content">
          <section className="panel settings-card" aria-labelledby="color-mode-heading"><div className="settings-card-heading"><span className="settings-card-icon"><Sun size={16} /></span><div><h2 id="color-mode-heading">Color mode</h2><p>Choose the appearance that works best for you.</p></div></div><div className="settings-mode-options" role="group" aria-label="Color mode">
            <button type="button" className={`settings-mode-option ${mode === 'light' ? 'settings-mode-selected' : ''}`} onClick={() => dispatch(setColorMode('light'))} aria-pressed={mode === 'light'}><span className="settings-mode-icon"><Sun size={17} /></span><span className="settings-mode-copy"><b>Light</b><small>Bright surfaces for daytime use.</small></span>{mode === 'light' && <Check className="settings-mode-check" size={15} />}</button>
            <button type="button" className={`settings-mode-option ${mode === 'dark' ? 'settings-mode-selected' : ''}`} onClick={() => dispatch(setColorMode('dark'))} aria-pressed={mode === 'dark'}><span className="settings-mode-icon"><Moon size={17} /></span><span className="settings-mode-copy"><b>Dark</b><small>Dim surfaces for low-light work.</small></span>{mode === 'dark' && <Check className="settings-mode-check" size={15} />}</button>
          </div></section>
          <section className="panel settings-card" aria-labelledby="accent-heading"><div className="settings-card-heading"><span className="settings-card-icon"><Palette size={16} /></span><div><h2 id="accent-heading">Accent color</h2><p>One accent color is used throughout the workspace for navigation, actions, and charts.</p></div></div><div className="accent-setting-row"><label className="accent-picker-label" htmlFor="workspace-accent"><span className="accent-color-preview" style={{ background: accent }} /><span><b>Workspace accent</b><small>Pick one color for interactive emphasis.</small></span></label><div className="accent-input-wrap"><input id="workspace-accent" type="color" value={accent} onChange={(event) => dispatch(setAccent(event.target.value))} aria-label="Choose workspace accent color" /><code>{accent.toUpperCase()}</code><button type="button" className="accent-reset" onClick={() => dispatch(setAccent('#6956d9'))} aria-label="Reset accent color"><RotateCcw size={13} /></button></div></div><div className="accent-preview"><span>Preview</span><button className="accent-preview-primary" type="button">Primary action</button><span className="accent-preview-link">Navigation highlight</span></div></section>
        </div>
      </div>
    </div>
  )
}
