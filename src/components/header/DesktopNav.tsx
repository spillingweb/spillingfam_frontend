import { Link } from '@tanstack/react-router'

const DesktopNav = ({
  navItems,
}: {
  navItems: { path: string; label: string }[]
}) => {
  return (
    <nav className="hidden flex-1 lg:flex h-full">
      {navItems.map((item) => {
        // const Icon = item.icon
        return (
          <Link
            key={item.path}
            to={item.path}
            className="flex flex-col gap-1 transition-all font-medium font-heading tracking-wider items-center no-underline text-accent-foreground/90 group xl:text-lg"
            activeProps={{
              className:
                'text-accent-foreground [&>span]:w-full [&>div]:scale-115',
            }}
          >
            <div className="px-3 lg:px-5 mt-2 flex-1 flex items-center gap-1 group-hover:scale-115 group-hover:text-accent-foreground transition-all">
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
