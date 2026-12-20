'use client'

import { useAppDispatch, useAppSelector } from '@/lib/hooks'
import { setAccent, setColorMode } from '../store/preferences.slice'
import type { ColorMode } from '../types/preferences.types'

export function usePreferences() {
  const dispatch = useAppDispatch()
  const preferences = useAppSelector((state) => state.theme)

  return {
    ...preferences,
    setAccent: (accent: string) => dispatch(setAccent(accent)),
    setColorMode: (mode: ColorMode) => dispatch(setColorMode(mode)),
  }
}
