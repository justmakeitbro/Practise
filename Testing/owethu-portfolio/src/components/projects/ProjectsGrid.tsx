import { motion } from 'framer-motion'
import type { Project } from '@/types'
import Section from '@/components/layout/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Tag from '@/components/ui/Tag'

interface ProjectsGridProps {
  projects: Project[]
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-bg-secondary border border-text-muted/20 rounded-card overflow-hidden hover:border-accent-blue/30 hover:shadow-glow transition-all group"
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg bg-accent-blue/10 flex items-center justify-center text-accent-blue text-lg font-bold">
            {String(index + 1).padStart(2, '0')}
          </div>
          <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent-blue transition-colors">
            {project.title}
          </h3>
        </div>
        <p className="text-text-secondary text-sm leading-relaxed mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <Tag key={t} label={t} />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  return (
    <Section id="projects">
      <SectionHeading
        title="Projects"
        subtitle="Portfolio projects demonstrating practical Data Engineering and analytics skills."
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </Section>
  )
}
