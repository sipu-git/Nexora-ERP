'use client'

import { useEffect, useRef } from 'react'
import { Provider } from 'react-redux'
import { makeStore, type AppStore } from '@/lib/store'
import { useAppSelector } from '@/lib/hooks'

function mixHexColors(color: string, target: string, amount: number) {
  const channels = (hex: string) => [1, 3, 5].map((index) => Number.parseInt(hex.slice(index, index + 2), 16))
  const source = channels(color)
  const destination = channels(target)
  return `#${source.map((channel, index) => Math.round(channel * (1 - amount) + destination[index] * amount).toString(16).padStart(2, '0')).join('')}`
}

function contrastForeground(color: string) {
  const channels = [1, 3, 5].map((index) => Number.parseInt(color.slice(index, index + 2), 16) / 255)
  const luminance = channels.map((channel) => channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4).reduce((total, channel, index) => total + channel * [0.2126, 0.7152, 0.0722][index], 0)
  return luminance > .48 ? '#202631' : '#ffffff'
}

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

  return <Provider store={storeRef.current}><ThemeAttributeBridge />{children}</Provider>
}
