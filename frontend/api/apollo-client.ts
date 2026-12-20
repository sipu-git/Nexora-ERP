'use client'

import { HttpLink } from '@apollo/client'
import { ApolloClient, InMemoryCache } from '@apollo/client-integration-nextjs'
import { SetContextLink } from '@apollo/client/link/context'
import { getSupabaseClient } from '@/features/core/authentication/api/supabase-client'

const httpLink = new HttpLink({
  uri: process.env.NEXT_PUBLIC_GRAPHQL_URL ?? 'http://localhost:4000/graphql',
})

const authLink = new SetContextLink(async (previousContext) => {
  if (typeof window === 'undefined') return previousContext

  try {
    const { data: { session } } = await getSupabaseClient().auth.getSession()
    const headers = { ...previousContext.headers }
    if (session?.access_token) headers.authorization = `Bearer ${session.access_token}`
    else delete headers.authorization
    return { ...previousContext, headers }
  } catch {
    return previousContext
  }
})

export function makeApolloClient() {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: authLink.concat(httpLink),
  })
}
