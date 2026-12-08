import {
  useLocation,
  useRouteContext,
  useRouter,
} from '@tanstack/react-router'
import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { MobileNav } from './MobileNav'
import { HamburgerButton } from './HamburgerButton'
import { authKeys, logout } from '@/lib/auth'
import toast from 'react-hot-toast'
import DesktopNav from './DesktopNav'
import ProfilePopover from './ProfilePopover'
import DarkModeToggle from './DarkModeToggle'
import Logo from './Logo'

const Header = () => {
  const location = useLocation()
  const isHomePage = location.pathname === '/'
  const { user } = useRouteContext({ from: '__root__' })
  const router = useRouter()
  const queryClient = useQueryClient()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleLogout = async () => {
    try {
      await logout()
      toast('Du er logget ut')
      queryClient.setQueryData(authKeys.user(), null)
    } finally {
      await router.invalidate()
    }
  }

  const navItems = [
    { path: '/historie', label: 'Historie', requiresAuth: true },
    { path: '/slektstre', label: 'Slektstre', requiresAuth: true },
    { path: '/arkiv', label: 'Arkiv', requiresAuth: true },
    { path: '/kart', label: 'Kart', requiresAuth: true },
    { path: '/oppskrifter', label: 'Oppskrifter', requiresAuth: true },
    { path: '/kalender', label: 'Kalender', requiresAuth: true },
    { path: '/blogg', label: 'Blogg', requiresAuth: true },
  ]

  const visibleNavItems = navItems.filter((item) => !item.requiresAuth || user)
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isHomePage
          ? 'bg-transparent'
          : 'bg-accent border-b border-accent shadow-sm'
      }`}
    >
      <div className="mx-auto px-6 lg:px-8">
        <div className="flex items-center max-lg:justify-between gap-6 h-20">
          <Logo isHomePage={isHomePage} />

          {/* Desktop Navigation */}
          <DesktopNav navItems={visibleNavItems} isHomePage={isHomePage} />

          <div className="flex items-center gap-6">
            {/* Dark Mode Toggle */}
            {!isHomePage && <DarkModeToggle />}

            {/* Desktop Profile & Auth */}
            {user && <ProfilePopover isHomePage={isHomePage} user={user} handleLogout={handleLogout} />}

            {/* Hamburger Button for Mobile */}
            <HamburgerButton
              onClick={() => setIsMobileMenuOpen(true)}
              isHomePage={isHomePage}
            />
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {user && (
        <MobileNav
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          navItems={visibleNavItems}
          onLogout={handleLogout}
          user={user}
        />
      )}
    </header>
  )
}

export default Header
