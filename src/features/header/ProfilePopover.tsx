import { LogOut, Settings } from 'lucide-react'
import { Button } from '../../components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../../components/ui/popover'
import { Separator } from '../../components/ui/separator'
import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import type { AuthUser } from '#/lib/auth'
import { cn } from '#/lib/utils'

const ProfilePopover = ({
  user,
  handleLogout,
  isHomePage,
}: {
  user: AuthUser
  handleLogout: () => void
  isHomePage: boolean
}) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleGoToProfile = async () => {
    await navigate({ to: '/profil' })
    setIsProfileMenuOpen(false)
  }

  return (
    <Popover open={isProfileMenuOpen} onOpenChange={setIsProfileMenuOpen}>
      <PopoverTrigger className="hidden lg:inline-flex">
        <div
          className={cn(
            'w-8 h-8 rounded-full hover:bg-primary ring transition-all content-center font-semibold cursor-pointer',
            isProfileMenuOpen && 'bg-primary',
            isHomePage
              ? 'text-white'
              : 'ring-offset-accent text-accent-foreground/90 ring-offset-4 ',
          )}
        >
          {user.name[0]}
        </div>
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={15} alignOffset={-10}>
        <div className="flex gap-6 items-center px-4 py-2">
          <div className="w-10 h-10 rounded-full bg-primary ring ring-offset-4 ring-accent ring-offset-popover text-accent-foreground/90 flex items-center justify-center font-semibold cursor-pointer text-base">
            {user.name[0]}
          </div>
          <div>
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>
        <Separator />
        <ul className="flex flex-col gap-2">
          <li>
            <Button variant="ghost" className="w-full justify-start" onClick={handleGoToProfile} aria-label="Gå til profil">
              <Settings />
              Profil og innstillinger
            </Button>
          </li>
          <li>
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={handleLogout}
            >
              <LogOut />
              Logg ut
            </Button>
          </li>
        </ul>
      </PopoverContent>
    </Popover>
  )
}

export default ProfilePopover
