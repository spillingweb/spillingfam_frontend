import { Link, useLocation } from '@tanstack/react-router'
import { useState } from 'react'
import { EllipsisVertical, LogOut, Settings, X } from 'lucide-react'
import type { AuthUser } from '#/lib/auth'
import { Heading } from '@/components/ui/heading'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '../../components/ui/popover'

interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
  onLogout: () => void
  navItems: Array<{
    path: string
    label: string
  }>
  user: AuthUser
}

export function MobileNav({
  isOpen,
  onClose,
  navItems,
  onLogout,
  user,
}: MobileNavProps) {
  const location = useLocation()

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-dvh w-full sm:w-75 bg-card border-l border-border shadow-2xl z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-7 border-b border-border">
            <Heading level="h3" className="font-semibold">
              Meny
            </Heading>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="p-0 cursor-pointer hover:text-primary transition-all"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 overflow-y-auto">
            <ul className="flex flex-col">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path
                return (
                  <li key={item.path}>
                    <Button
                      asChild
                      variant={isActive ? 'secondary' : 'ghost'}
                      className="w-full justify-start text-lg p-7"
                      size="lg"
                    >
                      <Link to={item.path} onClick={onClose}>
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    </Button>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Footer Actions */}
          <Popover open={isProfileMenuOpen} onOpenChange={setIsProfileMenuOpen}>
            <PopoverTrigger className="flex gap-6 justify-start items-center p-6 hover:bg-muted cursor-pointer w-full">
                <div className="w-8 h-8 rounded-full bg-primary ring ring-offset-4 ring-accent ring-offset-popover text-accent-foreground/90 flex items-center justify-center font-semibold cursor-pointer text-base">
                  {user.name[0]}
                </div>
                <div className="flex-1 text-left text-xs">
                  <p className="font-medium">{user.name}</p>
                  <p className="text-muted-foreground">{user.email}</p>
                </div>
                <EllipsisVertical size={20} />
            </PopoverTrigger>
            <PopoverContent>
              <Button asChild variant="ghost">
                <Link
                  to="/profil"
                  onClick={onClose}
                  className={`flex items-center gap-3 px-4 py-3 transition-all no-underline ${
                    location.pathname === '/profil'
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <Settings className="w-5 h-5" />
                  <span className="font-medium">Profil og innstillinger</span>
                </Link>
              </Button>
              <Button
                onClick={onLogout}
                variant="ghost"
                className="justify-start"
              >
                <LogOut />
                Logg ut
              </Button>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </>
  )
}
