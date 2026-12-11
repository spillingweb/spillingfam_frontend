const Footer = () => {
  return (
    <footer className="z-10 mt-20 text-sm">
      <div
        className="bg-muted py-5"
        style={{ clipPath: 'polygon(0 15%, 100% 0, 100% 100%, 0 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted-foreground font-medium">
            © {new Date().getFullYear()}{' '}
            <a href="https://spillingweb.com">Spilling Web</a>. Alle rettigheter
            reservert.
          </p>
        </div>
      </div>
    </footer>
  )
}
export default Footer
