import { createFileRoute, Link } from '@tanstack/react-router'
import HomeImg from '../assets/img/home.jpg';
import { Heading } from '@/components/ui/heading'
import { Button } from '#/components/ui/button';
import AuthDialog from '#/components/auth/AuthDialog';

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const { user } = Route.useRouteContext()

  return (
    <div className="relative h-full">
      {/* Hero Section - Full Viewport */}
      <div className="relative h-full w-full">
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src={HomeImg}
            alt="Vegårshei fra nord-øst"
            className="w-full h-full object-cover brightness-75"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/80"></div>
        </div>

        {/* Welcome Message */}
        <div className="relative z-10 h-full flex items-end sm:px-12 lg:px-16 sm:pb-15 lg:pb-24">
          <div className="max-w-3xl text-white flex flex-col gap-6 p-6 bg-white/10">
            <Heading level="h1" className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight drop-shadow-2xl text-white">
              Spilling
            </Heading>
            <p className="sm:text-lg md:text-xl lg:text-2xl font-light leading-relaxed drop-shadow-lg max-w-2xl text-balance">
              Her samler vi minner, historier og dokumenter fra Spillingslekta.
              {!user && ' Logg inn for å lese om historien, se gamle bilder og dokumenter, og bidra med dine egne minner.'}
            </p>
            {user ? (
              <Button asChild className="group md:w-fit h-15 text-lg px-10" size="lg">
                <Link to="/historie">
                  Utforsk historien <span className="ml-2 group-hover:translate-x-1 transition-transform duration-200">→</span>
                </Link>
              </Button>
            ) : (
              <AuthDialog />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

