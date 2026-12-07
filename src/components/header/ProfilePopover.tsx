import { LogOut, Settings } from 'lucide-react'
import { Button } from '../ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Separator } from '../ui/separator'
import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import type { AuthUser } from '#/lib/auth'

const ProfilePopover = ({
  user,
  handleLogout,
}: {
  user: AuthUser
  handleLogout: () => void
}) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)

  return (
    <Popover open={isProfileMenuOpen} onOpenChange={setIsProfileMenuOpen}>
      <PopoverTrigger className="hidden lg:inline-flex">
        <div
          className={`w-8 h-8 rounded-full ring ring-accent-foreground/90 ring-offset-4 ring-offset-accent hover:bg-primary transition-all text-accent-foreground/90 content-center font-semibold cursor-pointer ${isProfileMenuOpen ? 'bg-primary' : ''}`}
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
            <Button variant="ghost" className="w-full justify-start">
              <Settings />
              <Link to="/profil">Profil og innstillinger</Link>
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
