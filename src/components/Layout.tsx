import { Outlet, useLocation } from '@tanstack/react-router'
import Header from '../features/header/Header'
import Footer from './Footer'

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
        <Footer />
      )}
    </div>
  )
}
