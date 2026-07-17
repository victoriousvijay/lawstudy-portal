import { useEffect } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '../services/storage'
import type { ThemeMode } from '../types'

export function useTheme() {
  const [theme, setTheme] = useLocalStorage<ThemeMode>(STORAGE_KEYS.theme, 'system')

  useEffect(() => {
    const root = document.documentElement
    const applyDark = (isDark: boolean) => {
      root.classList.toggle('dark', isDark)
    }

    if (theme === 'system') {
      const media = window.matchMedia('(prefers-color-scheme: dark)')
      applyDark(media.matches)
      const listener = (event: MediaQueryListEvent) => applyDark(event.matches)
      media.addEventListener('change', listener)
      return () => media.removeEventListener('change', listener)
    }

    applyDark(theme === 'dark')
    return undefined
  }, [theme])

  return { theme, setTheme }
}
