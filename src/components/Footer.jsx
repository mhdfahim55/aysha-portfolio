
function Footer() {
  return (
    <footer className="border-t border-[#A39486] py-8">
      <div className="container flex flex-col items-center justify-between gap-5 md:flex-row">

        <p className="text-xs tracking-wide">
          © {new Date().getFullYear()} Aysha Majeed. All rights reserved.
        </p>

        <div className="flex gap-6 text-xs uppercase tracking-widest">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

      </div>
    </footer>
  )
}

export default Footer
