'use client'

import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { useApolloClient, useQuery } from '@apollo/client/react'
import { signIn as signInRequest, signOut as signOutRequest, signUp as signUpRequest } from '../api/auth.api'
import { ME_QUERY } from '../graphql/authentication.operations'
import type { Viewer } from '../types/auth.types'
import { getSupabaseClient } from '../api/supabase-client'

type MeResponse = { me: Viewer }

export function useAuth() {
  const client = useApolloClient()
  const [session, setSession] = useState<Session | null>(null)
  const [sessionLoading, setSessionLoading] = useState(true)
  const [configurationError, setConfigurationError] = useState<string | null>(null)
  const { data, loading: viewerLoading, error: viewerError, refetch } = useQuery<MeResponse>(ME_QUERY, {
    skip: !session,
    fetchPolicy: 'cache-and-network',
  })

  useEffect(() => {
    let active = true
    try {
      const supabase = getSupabaseClient()
      void supabase.auth.getSession().then(({ data: result, error }) => {
        if (!active) return
        if (error) setConfigurationError(error.message)
        setSession(result.session)
        setSessionLoading(false)
      }).catch((error: unknown) => {
        if (!active) return
        setConfigurationError(error instanceof Error ? error.message : 'Could not load the sign-in session.')
        setSessionLoading(false)
      })
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
        setSession(nextSession)
      })
      return () => {
        active = false
        subscription.unsubscribe()
      }
    } catch (error) {
      setConfigurationError(error instanceof Error ? error.message : 'Supabase authentication is not configured.')
      setSessionLoading(false)
      return () => { active = false }
    }
  }, [])

  async function signIn(email: string, password: string) {
    setConfigurationError(null)
    await signInRequest(email, password)
    await client.resetStore()
    const result = await client.query<MeResponse>({ query: ME_QUERY, fetchPolicy: 'network-only' })
    if (!result.data) throw new Error('Your session is active, but the profile could not be loaded.')
    return result.data.me
  }

  async function signUp(displayName: string, email: string, mobile: string, password: string) {
    setConfigurationError(null)
    return signUpRequest(displayName, email, mobile, password)
  }

  async function signOut() {
    await signOutRequest()
    setSession(null)
    await client.clearStore()
  }

  return {
    session,
    viewer: data?.me ?? null,
    isAuthenticated: Boolean(session),
    loading: sessionLoading || (Boolean(session) && viewerLoading),
    error: viewerError?.message ?? configurationError,
    signIn,
    signUp,
    signOut,
    refreshViewer: refetch,
  }
}
