import { Menu } from 'lucide-react'

interface HamburgerButtonProps {
  onClick: () => void
  isHomePage: boolean
}

export function HamburgerButton({ onClick, isHomePage }: HamburgerButtonProps) {
  return (
    <button
      className={`cursor-pointer hover:text-primary transition-all lg:hidden flex h-8 w-8 items-center justify-center ${isHomePage ? 'text-white' : 'text-accent-foreground'}`}
      onClick={onClick}
      aria-label="Mobilmeny"
    >
      <Menu className="w-6 h-6" />
    </button>
  )
}
