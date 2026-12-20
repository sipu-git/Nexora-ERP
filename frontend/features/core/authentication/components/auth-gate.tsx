'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { LoaderCircle } from 'lucide-react'
import { useAuth } from '../hooks/use-auth'

export function AuthGate({ children }: React.PropsWithChildren) {
  const router = useRouter()
  const { session, loading } = useAuth()

  useEffect(() => {
    if (!loading && !session) router.replace('/auth')
  }, [loading, router, session])

  if (loading || !session) {
    return <main className="grid min-h-screen place-items-center bg-background text-muted-foreground"><div className="flex items-center gap-2 text-sm"><LoaderCircle className="size-4 animate-spin" />Checking your session</div></main>
  }
  return children
}
