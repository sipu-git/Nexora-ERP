'use client'

import { useMutation } from '@apollo/client/react'
import { UPDATE_MY_PROFILE_MUTATION } from '../graphql/authentication.operations'
import type { UserProfile } from '../types/auth.types'

type UpdateProfileResponse = { updateMyProfile: UserProfile }
type UpdateProfileVariables = { input: { displayName?: string | null; avatarPath?: string | null } }

export function useUpdateMyProfile() {
  return useMutation<UpdateProfileResponse, UpdateProfileVariables>(UPDATE_MY_PROFILE_MUTATION, {
    refetchQueries: ['Me'],
    awaitRefetchQueries: true,
  })
}
