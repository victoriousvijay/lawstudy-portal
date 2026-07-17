import { AppProviders } from './providers'
import { AppRouter, GlobalOverlays } from './router'
import { useTheme } from '../hooks/useTheme'

function ThemedApp() {
  useTheme()
  return (
    <>
      <AppRouter />
      <GlobalOverlays />
    </>
  )
}

export function App() {
  return (
    <AppProviders>
      <ThemedApp />
    </AppProviders>
  )
}
