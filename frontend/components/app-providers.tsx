'use client'

import { useEffect, useRef } from 'react'
import { Provider } from 'react-redux'
import { makeStore, type AppStore } from '@/lib/store'
import { useAppSelector } from '@/lib/hooks'
import { ApolloProvider } from '@/components/apollo-provider'
import { contrastForeground, mixHexColors } from '@/features/core/preferences/utils/theme-color'

function ThemeAttributeBridge() {
  const { accent, mode } = useAppSelector((state) => state.theme)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.colorMode = mode
    root.style.colorScheme = mode
    const chartBase = mode === 'dark' ? mixHexColors(accent, '#ffffff', .36) : accent
    root.style.setProperty('--primary', accent)
    root.style.setProperty('--primary-foreground', contrastForeground(accent))
    root.style.setProperty('--purple', accent)
    root.style.setProperty('--ring', accent)
    root.style.setProperty('--chart-line', chartBase)
    root.style.setProperty('--chart-fill', mixHexColors(chartBase, '#ffffff', .3))
    root.style.setProperty('--chart-accent-revenue', chartBase)
    root.style.setProperty('--chart-accent-customers', mixHexColors(chartBase, mode === 'dark' ? '#69c38e' : '#348b68', .55))
    root.style.setProperty('--chart-accent-opportunities', mixHexColors(chartBase, mode === 'dark' ? '#72b9e5' : '#397eaa', .55))
    root.style.setProperty('--chart-accent-utilization', mixHexColors(chartBase, mode === 'dark' ? '#ddb15f' : '#aa7625', .72))
    root.style.setProperty('--accent', `color-mix(in srgb, ${accent} 14%, var(--card))`)
    root.style.setProperty('--accent-foreground', mixHexColors(accent, mode === 'dark' ? '#ffffff' : '#202631', .24))
  }, [accent, mode])

  return null
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore | null>(null)
  if (!storeRef.current) storeRef.current = makeStore()

  return <Provider store={storeRef.current}><ApolloProvider><ThemeAttributeBridge />{children}</ApolloProvider></Provider>
}
