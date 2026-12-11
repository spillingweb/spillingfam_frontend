import { Outlet, useLocation } from '@tanstack/react-router'
import Header from '../features/header/Header'

export function Layout() {
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  return (
    <div
      className={`h-dvh ${isHomePage ? 'overflow-hidden' : 'min-h-screen bg-background'} flex flex-col`}
    >
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main
        className={`flex-1 z-10 flex flex-col w-full ${isHomePage ? 'h-full' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-25 lg:pt-32'}`}
      >
        <Outlet />
      </main>

      {/* Footer */}
      {!isHomePage && (
        <footer className="z-10 mt-20 text-sm">
          <div
            className="bg-muted py-5"
            style={{ clipPath: 'polygon(0 15%, 100% 0, 100% 100%, 0 100%)' }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <p className="text-muted-foreground font-medium">
                © {new Date().getFullYear()}{' '}
                <a href="https://spillingweb.com">Spilling Web</a>. Alle
                rettigheter reservert.
              </p>
            </div>
          </div>
        </footer>
      )}
    </div>
  )
}
