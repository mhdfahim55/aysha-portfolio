
import AnimatedSection from '../components/AnimatedSection'
import heroImage from '../assets/images/hero.jpg'

function Hero() {
  return (
   <AnimatedSection id="home" className="section">
      <div className="container grid min-h-[75vh] items-center gap-12 md:grid-cols-2"
      >
        {/* Left - Portrait */}
        
        <div className="aspect-[4/3] overflow-hidden bg-[#DDD4CC]">
          <img
            src={heroImage}
            alt="Temporary professional portrait"
            className="h-full w-full object-cover"
          />
        </div>
       

        {/* Right - Introduction */}
        <div className="flex flex-col justify-center">
          <h1 className="mb-5 font-serif text-5xl leading-tight md:text-7xl">
            Aysha
            <br />
            Majeed
          </h1>

          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em]">
            Consultant Psychologist
          </p>
        </div>
      </div>
  
    </AnimatedSection>
  )
}

export default Hero
