import { useDarkMode } from '#/hooks/useDarkMode'
import { Moon, Sun } from 'lucide-react'

const DarkModeToggle = () => {
  const { isDark, toggleDarkMode, mounted } = useDarkMode()
  return (
    <button
      onClick={toggleDarkMode}
      className="transition-all text-accent-foreground/90 hover:text-accent-foreground hover:scale-115 cursor-pointer"
      title={isDark ? 'Bytt til lys modus' : 'Bytt til mørk modus'}
      aria-label="Toggle dark mode"
      suppressHydrationWarning
    >
      {mounted &&
        (isDark ? (
          <Sun className="w-6 h-6" strokeWidth={1.5} />
        ) : (
          <Moon className="w-6 h-6" strokeWidth={1.5} />
        ))}
      {!mounted && <Moon className="w-6 h-6" strokeWidth={1.5} />}
    </button>
  )
}

export default DarkModeToggle
