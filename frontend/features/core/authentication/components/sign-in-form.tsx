'use client'

import { useEffect, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, LoaderCircle, LockKeyhole, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '../hooks/use-auth'
import { getAuthErrorMessage } from '../utils/auth-error'
import { signInSchema, signUpSchema } from '../validation/auth.schemas'

export function SignInForm() {
  const router = useRouter()
  const { session, loading, signIn, signUp, error: sessionError } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [mobile, setMobile] = useState('')
  const [mode, setMode] = useState<'sign-in' | 'sign-up'>('sign-in')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (session && !loading) router.replace('/')
  }, [loading, router, session])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setMessage(null)
    setError(null)
    setFieldErrors({})
    try {
      if (mode === 'sign-in') {
        const parsed = signInSchema.safeParse({ email: email.trim(), password })
        if (!parsed.success) {
          setFieldErrors(Object.fromEntries(parsed.error.issues.map((issue) => [String(issue.path[0]), issue.message])))
          return
        }
        await signIn(parsed.data.email, parsed.data.password)
        router.replace('/')
      } else {
        const parsed = signUpSchema.safeParse({ displayName, email: email.trim(), mobile, password })
        if (!parsed.success) {
          setFieldErrors(Object.fromEntries(parsed.error.issues.map((issue) => [String(issue.path[0]), issue.message])))
          return
        }
        const result = await signUp(parsed.data.displayName,
          parsed.data.email, parsed.data.mobile, parsed.data.password)
        if (result.session) {
          await signIn(parsed.data.email, parsed.data.password)
          router.replace('/')
        } else {
          setMessage('Check your email to confirm your account, then sign in.')
          setMode('sign-in')
        }
      }
    } catch (cause) {
      setError(getAuthErrorMessage(cause))
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-background px-4 py-10 text-foreground">
      <div className="w-full max-w-md">
        <div className="mb-7 flex items-center justify-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"><ShieldCheck className="size-5" /></span>
          <span className="text-xl font-semibold tracking-tight">Nexora <span className="text-muted-foreground">ERP</span></span>
        </div>
        <Card className="gap-0 overflow-hidden p-0 shadow-lg shadow-black/5">
          <CardHeader className="gap-2 border-b border-border px-6 py-6">
            <span className="mb-1 inline-flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground"><LockKeyhole className="size-4" /></span>
            <CardTitle className="text-xl">{mode === 'sign-in' ? 'Welcome back' : 'Create your account'}</CardTitle>
            <CardDescription>{mode === 'sign-in' ? 'Sign in to open your organization workspace.' : 'Create an account with your work email.'}</CardDescription>
          </CardHeader>
          <CardContent className="px-6 py-6">
            <form className="space-y-4" onSubmit={submit}>
              {mode === 'sign-up' && <>
                <div className="space-y-1.5"><Label htmlFor="display-name">Full name</Label><Input id="display-name" type="text" autoComplete="name" maxLength={160} placeholder="Your name" required value={displayName} aria-invalid={Boolean(fieldErrors.displayName)} aria-describedby={fieldErrors.displayName ? 'display-name-error' : undefined} onChange={(event) => setDisplayName(event.target.value)} />{fieldErrors.displayName && <p id="display-name-error" className="text-xs text-destructive">{fieldErrors.displayName}</p>}</div>
                <div className="space-y-1.5"><Label htmlFor="mobile">Mobile number</Label><Input id="mobile" type="tel" autoComplete="tel" placeholder="Your mobile number" required value={mobile} aria-invalid={Boolean(fieldErrors.mobile)} aria-describedby={fieldErrors.mobile ? 'mobile-error' : undefined} onChange={(event) => setMobile(event.target.value)} />{fieldErrors.mobile && <p id="mobile-error" className="text-xs text-destructive">{fieldErrors.mobile}</p>}</div>
              </>}
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" autoComplete="email" placeholder='alice123@gmail.com' required value={email} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'email-error' : undefined} onChange={(event) => setEmail(event.target.value)} />
                {fieldErrors.email && <p id="email-error" className="text-xs text-destructive">{fieldErrors.email}</p>}
              </div>
              <div className="space-y-1.5"><Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder='********'
                  autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'}
                  minLength={8} required value={password}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={fieldErrors.password ? 'password-error' : undefined}
                  onChange={(event) => setPassword(event.target.value)} />{fieldErrors.password &&
                    <p id="password-error" className="text-xs text-destructive">{fieldErrors.password}</p>}</div>
              {(error || sessionError) && <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive">{error ?? sessionError}</div>}
              {message && <div role="status" className="rounded-lg border border-green-500/30 bg-green-500/5 px-3 py-2.5 text-sm text-green-700 dark:text-green-300">{message}</div>}
              <Button type="submit" className="w-full" size="lg" disabled={busy || loading}>
                {busy ? <LoaderCircle className="animate-spin" /> : null}
                {mode === 'sign-in' ? 'Sign in' : 'Create account'}
                {!busy && <ArrowRight data-icon="inline-end" />}
              </Button>
            </form>
            <p className="mt-5 text-center text-sm text-muted-foreground">
              {mode === 'sign-in' ? 'New to Nexora?' : 'Already have an account?'}{' '}
              <button className="font-medium text-primary hover:underline" type="button" onClick={() => { setMode(mode === 'sign-in' ? 'sign-up' : 'sign-in'); setError(null); setMessage(null) }}>
                {mode === 'sign-in' ? 'Create account' : 'Sign in'}
              </button>
            </p>
          </CardContent>
        </Card>
        <p className="mt-5 text-center text-xs text-muted-foreground">Your sign-in is secured by Supabase.</p>
        <div className="mt-3 text-center"><Link href="/" className="text-xs text-muted-foreground hover:text-foreground">Back to workspace</Link></div>
      </div>
    </main>
  )
}
