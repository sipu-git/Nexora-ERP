import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { ColorMode, ThemePreferences } from '../types/preferences.types'

const initialState: ThemePreferences = {
  accent: '#6956d9',
  mode: 'light',
}

const preferencesSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setAccent(state, action: PayloadAction<string>) {
      if (/^#[\da-f]{6}$/i.test(action.payload)) state.accent = action.payload
    },
    setColorMode(state, action: PayloadAction<ColorMode>) {
      state.mode = action.payload
    },
    resetTheme() {
      return initialState
    },
  },
})

export const { setAccent, setColorMode, resetTheme } = preferencesSlice.actions
export default preferencesSlice.reducer
