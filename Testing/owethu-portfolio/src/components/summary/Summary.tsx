import { motion } from 'framer-motion'

interface SummaryProps {
  text: string
}

export default function Summary({ text }: SummaryProps) {
  return (
    <section id="summary" className="py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xl md:text-2xl text-text-secondary leading-relaxed italic border-l-4 border-accent-blue pl-6 text-left"
        >
          &ldquo;{text}&rdquo;
        </motion.blockquote>
      </div>
    </section>
  )
}
