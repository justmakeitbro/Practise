import { motion } from 'framer-motion'
import type { SkillCategory } from '@/types'
import Section from '@/components/layout/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Tag from '@/components/ui/Tag'

interface SkillsGridProps {
  categories: SkillCategory[]
}

function SkillCategoryCard({ category, index }: { category: SkillCategory; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="bg-bg-secondary border border-text-muted/20 rounded-card p-6 hover:border-accent-blue/30 transition-colors"
    >
      <div className="text-2xl mb-3">{category.icon}</div>
      <h3 className="text-lg font-semibold text-text-primary mb-4">{category.name}</h3>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <Tag key={skill} label={skill} />
        ))}
      </div>
    </motion.div>
  )
}

export default function SkillsGrid({ categories }: SkillsGridProps) {
  return (
    <Section id="skills">
      <SectionHeading title="Skills & Technologies" subtitle="The tools and technologies I work with to build modern data solutions." />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <SkillCategoryCard key={cat.name} category={cat} index={i} />
        ))}
      </div>
    </Section>
  )
}
