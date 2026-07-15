import { motion } from 'framer-motion'
import type { Certification } from '@/types'
import Section from '@/components/layout/Section'
import SectionHeading from '@/components/ui/SectionHeading'

interface CertificationsListProps {
  certifications: Certification[]
}

export default function CertificationsList({ certifications }: CertificationsListProps) {
  const earned = certifications.filter((c) => c.status === 'earned')
  const planned = certifications.filter((c) => c.status === 'planned')

  return (
    <Section id="certifications" className="bg-bg-secondary/50">
      <SectionHeading
        title="Certifications"
        subtitle="Industry-recognized credentials validating my Data Engineering expertise."
      />
      <div className="space-y-8">
        {earned.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-accent-cyan uppercase tracking-wider mb-4">Earned</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {earned.map((cert, i) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="bg-bg-tertiary border border-accent-cyan/20 rounded-card p-5 flex items-center gap-4"
                >
                  <span className="text-2xl">{cert.badge}</span>
                  <div>
                    <h4 className="font-semibold text-text-primary">{cert.name}</h4>
                    <p className="text-xs text-text-secondary">{cert.issuer}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {planned.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-accent-purple uppercase tracking-wider mb-4">Planned</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {planned.map((cert, i) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="bg-bg-tertiary border border-dashed border-accent-purple/20 rounded-card p-5 flex items-center gap-4 opacity-70"
                >
                  <span className="text-2xl">{cert.badge}</span>
                  <div>
                    <h4 className="font-semibold text-text-primary">{cert.name}</h4>
                    <p className="text-xs text-text-secondary">{cert.issuer}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Section>
  )
}
