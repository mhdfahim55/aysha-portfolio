
import { motion } from 'framer-motion'
import { fadeUp } from '../animations/variants'

function AnimatedSection({ children, className = '', id }) {
  return (
    <motion.section
      id={id}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </motion.section>
  )
}

export default AnimatedSection
