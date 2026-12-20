'use client'

import { ApolloNextAppProvider } from '@apollo/client-integration-nextjs'
import { makeApolloClient } from '@/api/apollo-client'

export function ApolloProvider({ children }: React.PropsWithChildren) {
  return <ApolloNextAppProvider makeClient={makeApolloClient}>{children}</ApolloNextAppProvider>
}
