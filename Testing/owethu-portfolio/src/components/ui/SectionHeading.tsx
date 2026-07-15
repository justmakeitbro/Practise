import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  children?: ReactNode
}

export default function SectionHeading({ title, subtitle, children }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="mb-12 md:mb-16"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">{title}</h2>
      <div className="h-1 w-16 bg-gradient-to-r from-accent-blue to-accent-cyan rounded-full mb-4" />
      {subtitle && <p className="text-text-secondary text-lg max-w-2xl">{subtitle}</p>}
      {children}
    </motion.div>
  )
}
