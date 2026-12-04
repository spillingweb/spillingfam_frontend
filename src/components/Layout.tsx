import {
  Outlet,
  Link,
  useLocation,
  useRouteContext,
  useRouter,
} from '@tanstack/react-router'
import {
  BookOpen,
  Map as MapIcon,
  Archive as ArchiveIcon,
  Users,
  User,
  Moon,
  Sun,
  Clock,
} from 'lucide-react'
import { useState } from 'react'
import { useDarkMode } from '../hooks/useDarkMode'
import { MobileNav } from './MobileNav'
import { HamburgerButton } from './HamburgerButton'
import { logout } from '@/lib/auth'
import toast from 'react-hot-toast'

export function Layout() {
  const { user } = useRouteContext({ from: '__root__' })
  const router = useRouter()
  const location = useLocation()
  const isHomePage = location.pathname === '/'
  const { isDark, toggleDarkMode, mounted } = useDarkMode()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleLogout = async () => {
    try {
      await logout()
      toast('Du er logget ut')
    } finally {
      router.invalidate()
    }
  }

  const navItems = [
    { path: '/historie', label: 'Historie', icon: Clock, requiresAuth: true },
    { path: '/slektstre', label: 'Slektstre', icon: Users, requiresAuth: true },
    { path: '/arkiv', label: 'Arkiv', icon: ArchiveIcon, requiresAuth: true },
    { path: '/kart', label: 'Kart', icon: MapIcon, requiresAuth: true },
    {
      path: '/oppskrifter',
      label: 'Oppskrifter',
      icon: BookOpen,
      requiresAuth: true,
    },
  ]

  const visibleNavItems = navItems.filter((item) => !item.requiresAuth || user)

  return (
    <div
      className={`h-dvh ${isHomePage ? 'overflow-hidden' : 'min-h-screen bg-background'} flex flex-col`}
    >
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isHomePage
            ? 'bg-transparent'
            : 'bg-accent border-b border-accent shadow-sm'
        }`}
      >
        <div className="mx-auto px-6 lg:px-8">
          <div className="flex items-center max-md:justify-between gap-4 lg:gap-6 h-20">
            <Link to="/" className="group">
              <div
                className={`transition-colors flex flex-col gap-1 ${
                  isHomePage
                    ? 'text-white drop-shadow-lg'
                    : 'text-accent-foreground'
                }`}
              >
                <div className="font-heading text-3xl tracking-tight">
                  Spilling
                </div>
                <div className="font-heading text-sm tracking-widest -mt-1 opacity-80">
                  ANNO 1917
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden flex-1 md:flex h-full">
              {visibleNavItems.map((item) => {
                // const Icon = item.icon
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="flex flex-col gap-1 transition-all font-medium font-heading tracking-wider items-center text-lg no-underline text-accent-foreground/90 group"
                    activeProps={{
                      className:
                        'text-accent-foreground [&>span]:w-full [&>div]:scale-115',
                    }}
                  >
                    <div className="px-3 lg:px-5 mt-2 flex-1 flex items-center gap-1 group-hover:scale-115 group-hover:text-accent-foreground transition-all">
                      {/* <Icon className="w-4 h-4" /> */}
                      {item.label}
                    </div>
                    <span className="h-2 bg-primary w-0 group-hover:w-full transition-all origin-left" />
                  </Link>
                )
              })}
            </nav>

            <div className="flex items-center gap-2">
              {/* Dark Mode Toggle */}
              {!isHomePage && (
                <button
                  onClick={toggleDarkMode}
                  className="p-2.5 transition-all text-accent-foreground/80 hover:text-accent-foreground hover:bg-background/30"
                  aria-label="Toggle dark mode"
                  suppressHydrationWarning
                >
                  {mounted &&
                    (isDark ? (
                      <Sun className="w-5 h-5" />
                    ) : (
                      <Moon className="w-5 h-5" />
                    ))}
                  {!mounted && <Moon className="w-5 h-5" />}
                </button>
              )}

              {/* Hamburger Button for Mobile */}
              <HamburgerButton
                onClick={() => setIsMobileMenuOpen(true)}
                isHomePage={isHomePage}
              />

              {/* Desktop Profile & Auth */}
              {user && (
                <Link
                  to="/profil"
                  className={`hidden md:block p-2.5 transition-all no-underline ${
                    location.pathname === '/profil'
                      ? 'bg-background/30 text-foreground'
                      : isHomePage
                        ? 'text-white/90 hover:text-white'
                        : 'text-accent-foreground/80 hover:text-accent-foreground hover:bg-background/30'
                  }`}
                >
                  <User className="w-5 h-5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navItems={visibleNavItems}
        isAuthenticated={Boolean(user)}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main
        className={`flex-1 z-10 ${isHomePage ? 'h-full' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-25 lg:pt-32'}`}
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
