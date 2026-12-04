import { Outlet, Link, useLocation, useNavigate } from '@tanstack/react-router'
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
import { useEffect, useState } from 'react'
import { useDarkMode } from '../hooks/useDarkMode'
import { MobileNav } from './MobileNav'
import { HamburgerButton } from './HamburgerButton'
import { cn } from '#/lib/utils'
import { Button } from './ui/button'
import { getCurrentUser, logout, type AuthUser } from '@/lib/auth'
import AuthDialog from './AuthDialog'

export function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const isHomePage = location.pathname === '/'
  const { isDark, toggleDarkMode, mounted } = useDarkMode()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [user, setUser] = useState<AuthUser | null>(null)

  useEffect(() => {
    let active = true

    getCurrentUser()
      .then((currentUser) => {
        if (active) {
          setUser(currentUser)
        }
      })
      .catch(() => {
        if (active) {
          setUser(null)
        }
      })

    return () => {
      active = false
    }
  }, [])

  const handleLogout = async () => {
    try {
      await logout()
    } finally {
      setUser(null)
      await navigate({ to: '/' })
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
            : 'bg-accent/95 backdrop-blur-md border-b border-accent shadow-sm'
        }`}
      >
        <div className={cn('mx-auto px-4 sm:px-6 lg:px-8')}>
          <div className="flex items-center justify-between h-20">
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
                <div className="font-heading text-xs tracking-[0.3em] -mt-1 opacity-80">
                  ANNO 1917
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-1">
              {visibleNavItems.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-4 py-2 transition-all font-medium flex items-center gap-2 text-sm no-underline ${
                      isActive
                        ? isHomePage
                          ? 'text-white underline underline-offset-4'
                          : 'bg-background/30 text-foreground'
                        : isHomePage
                          ? 'text-white/90 hover:text-white'
                          : 'text-accent-foreground/80 hover:text-accent-foreground hover:bg-background/30'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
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

              {user ? (
                <Button
                  className="hidden md:flex"
                  variant={isHomePage ? 'ghost' : 'default'}
                  onClick={handleLogout}
                >
                  Logg ut
                </Button>
              ) : (
                <AuthDialog
                  onLoginSuccess={setUser}
                  redirectTo={
                    typeof (location.search as Record<string, unknown>).redirect === 'string'
                      ? String((location.search as Record<string, unknown>).redirect)
                      : undefined
                  }
                />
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
