
import AnimatedSection from '../components/AnimatedSection'


const qualifications = [
  {
    degree: 'Bachelor of Science (BSc)',
    field: 'Psychology',
    institution: 'University of Calicut',
    year: 'Year to be added'
  },
  {
    degree: 'Master of Science (MSc)',
    field: 'Psychology',
    institution: 'University of Calicut',
    year: 'Year to be added'
  }
]


function Qualifications() {
  return (
    <AnimatedSection id="qualifications" className="section">
      <div  className="container">
        <div className="mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em]">
            Academic background
          </p>

          <h2 className="font-serif text-4xl md:text-6xl">
            Qualifications
          </h2>
        </div>

        <div>
          {qualifications.map((item, index) => (
            <div
              key={index}
              className="grid gap-4 border-t border-[#A39486] py-8 md:grid-cols-[1fr_1fr_180px]"
            >
              <div>
                <h3 className="font-serif text-2xl">
                  {item.degree}
                </h3>
                <p className="mt-2 text-sm">{item.field}</p>
              </div>

              <p className="text-sm leading-relaxed">
                {item.institution}
              </p>

              <p className="text-sm">{item.year}</p>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

export default Qualifications
