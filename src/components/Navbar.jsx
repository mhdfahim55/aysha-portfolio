
function Navbar() {
  return (
    <header className="py-6">
      <nav className="container flex flex-col items-center justify-between gap-5 md:flex-row">

        {/* Brand */}
        <a
          href="#home"
          className="font-serif text-2xl tracking-wide"
        >
          Aysha Majeed
        </a>

        {/* Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs uppercase tracking-widest md:gap-8">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#qualifications">Education</a>
          <a href="#contact">Contact</a>
        </div>

      </nav>
    </header>
  )
}

export default Navbar
