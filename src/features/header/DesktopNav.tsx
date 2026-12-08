import { cn } from '#/lib/utils'
import { Link } from '@tanstack/react-router'

const DesktopNav = ({
  navItems,
  isHomePage,
}: {
  navItems: { path: string; label: string }[]
  isHomePage: boolean
}) => {
  return (
    <nav
      className={cn(
        'hidden flex-1 lg:flex h-full justify-center',
        isHomePage && '',
      )}
    >
      {navItems.map((item) => {
        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              'flex flex-col gap-1 transition-all font-medium font-heading tracking-wider items-center no-underline  group xl:text-lg',
              isHomePage
                ? 'text-white'
                : 'text-accent-foreground/90 hover:text-accent-foreground',
            )}
            activeProps={{
              className:
                'text-accent-foreground [&>span]:w-full [&>div]:scale-115',
            }}
          >
            <div className="px-3 lg:px-5 mt-2 flex-1 flex items-center gap-1 group-hover:scale-115 transition-all">
              {item.label}
            </div>
            <span className="h-2 bg-primary w-0 group-hover:w-full transition-all origin-left" />
          </Link>
        )
      })}
    </nav>
  )
}

export default DesktopNav
