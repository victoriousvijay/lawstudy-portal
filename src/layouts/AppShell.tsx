import { Outlet, useLocation } from 'react-router-dom'
import { MobileHeader } from '../components/navigation/MobileHeader'
import { BottomNavigation } from '../components/navigation/BottomNavigation'
import { DesktopSidebar } from '../components/navigation/DesktopSidebar'

export function AppShell() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="flex min-h-screen bg-[var(--color-surface)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--color-maroon)] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <DesktopSidebar />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <MobileHeader showBack={!isHome} />
        <main
          id="main-content"
          className="flex-1 pb-20 md:pb-8"
          tabIndex={-1}
        >
          <div className="mx-auto w-full max-w-6xl px-4 py-4 md:px-8 md:py-6">
            <Outlet />
          </div>
        </main>
        <BottomNavigation />
      </div>
    </div>
  )
}
