
import AnimatedSection from '../components/AnimatedSection'

function Contact() {
  return (
    <AnimatedSection id="contact" className="section">
      <div id="contact" className="container">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em]">
            Get in touch
          </p>

          <h2 className="mb-6 font-serif text-4xl leading-tight md:text-6xl">
            Let's start a conversation.
          </h2>

          <p className="mb-10 max-w-lg leading-relaxed">
            If you would like to know more about my services
            or make an enquiry, feel free to get in touch.
          </p>

          <div className="space-y-6 border-t border-[#A39486] pt-8">
            <div>
              <p className="mb-2 text-xs uppercase tracking-widest">
                Email
              </p>
              <p className="font-serif text-xl">
                Email address to be added
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs uppercase tracking-widest">
                Phone / WhatsApp
              </p>
              <p className="font-serif text-xl">
                Contact number to be added
              </p>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}

export default Contact
