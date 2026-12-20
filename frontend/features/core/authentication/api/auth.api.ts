import { getSupabaseClient } from './supabase-client'

export async function signIn(email: string, password: string) {
  const { data, error } = await getSupabaseClient().auth.signInWithPassword({ email, password })
  if (error) throw error
  if (!data.session) throw new Error('Supabase did not create an authenticated session.')
  return data
}

export async function signUp(displayName: string, email: string, mobile: string, password: string) {
  const { data, error } = await getSupabaseClient().auth.signUp({
    email,
    password,
    options: {
      data: { displayName, mobile },
    },
  })
  if (error) throw error
  return data
}

export async function signOut() {
  const { error } = await getSupabaseClient().auth.signOut()
  if (error) throw error
}
