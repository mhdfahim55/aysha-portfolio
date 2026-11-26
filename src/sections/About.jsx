
import AnimatedSection from '../components/AnimatedSection'

function About() {
  return (
    <AnimatedSection id="about" className="section">
      <div
        
        className="container grid items-center gap-12 md:grid-cols-2"
      >
        {/* Left - Image Gallery */}
        <div className="grid grid-cols-[2.2fr_1fr] items-center gap-3">
          <div className="aspect-[3/2] bg-[#DDD4CC] flex items-center justify-center">
            <p className="text-xs tracking-widest">IMAGE 01</p>
          </div>

          <div className="aspect-[2/3] translate-y-10 bg-[#D4C9BF] flex items-center justify-center">            <p className="text-xs tracking-widest">IMAGE 02</p>
          </div>
        </div>

        {/* Right - About Content */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em]">
            Get to know me
          </p>

          <h2 className="mb-6 font-serif text-4xl leading-tight md:text-5xl">
            A little about myself
          </h2>

          <p className="mb-5 leading-relaxed">
            I am Aysha Majeed, a Consultant Psychologist with
            an MSc in Psychology.
          </p>

          <p className="leading-relaxed">
            I believe that every individual deserves a safe
            and supportive space to express themselves,
            explore their experiences and work towards
            emotional well-being.
          </p>
        </div>
      </div>
    </AnimatedSection>
  )
}

export default About
