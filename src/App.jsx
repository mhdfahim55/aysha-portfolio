import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Qualifications from './sections/Qualifications'
import Contact from './sections/Contact'

function App() {
  useEffect(() => {
  window.history.replaceState(null, '', window.location.pathname)
  window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Qualifications />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
