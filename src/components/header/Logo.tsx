import { Link } from "@tanstack/react-router"

const Logo = ({ isHomePage }: { isHomePage: boolean }) => {
  return (
    <Link to="/" className="group">
      <div
        className={`transition-colors flex flex-col gap-1 ${
          isHomePage ? 'text-white drop-shadow-lg' : 'text-accent-foreground'
        }`}
      >
        <div className="font-heading text-3xl tracking-tight">Spilling</div>
        <div className="font-heading text-sm tracking-widest -mt-1 opacity-80">
          ANNO 1917
        </div>
      </div>
    </Link>
  )
}

export default Logo
