import { SignInForm } from '@/features/core/authentication/components/sign-in-form'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Sign in — Nexora ERP' }

export default function Page() {
  return <SignInForm />
}
