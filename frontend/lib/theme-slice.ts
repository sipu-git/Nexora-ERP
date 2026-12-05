import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type ColorMode = 'light' | 'dark'

type ThemeState = {
  accent: string
  mode: ColorMode
}

const initialState: ThemeState = {
  accent: '#6956d9',
  mode: 'light',
}

const themeSlice = createSlice({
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

export const { setAccent, setColorMode, resetTheme } = themeSlice.actions
export default themeSlice.reducer
