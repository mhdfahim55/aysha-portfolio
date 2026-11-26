
import AnimatedSection from '../components/AnimatedSection'

const services = [
  {
    number: '01',
    title: 'Individual Counselling',
    description:
      'A supportive space to explore personal challenges, emotions and experiences.'
  },
  {
    number: '02',
    title: 'Emotional Well-being',
    description:
      'Support in understanding emotions and developing healthier ways to manage them.'
  },
  {
    number: '03',
    title: 'Personal Growth',
    description:
      'Guidance to build self-awareness, confidence and a better understanding of yourself.'
  }
]

function Services() {
  return (
     <AnimatedSection id="services" className="section">
      <div  className="container">
        <div className="mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em]">
            What I offer
          </p>

          <h2 className="font-serif text-4xl md:text-6xl">
            My Services
          </h2>
        </div>

        <div>
          {services.map((service) => (
            <div
              key={service.number}
              className="grid gap-4 border-t border-[#A39486] py-8 md:grid-cols-[100px_1fr_1fr] md:items-center"
            >
              <span className="text-sm tracking-widest">
                {service.number}
              </span>

              <h3 className="font-serif text-2xl md:text-3xl">
                {service.title}
              </h3>

              <p className="max-w-md text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

export default Services
