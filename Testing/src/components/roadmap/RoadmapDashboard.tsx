import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { RoadmapLevel } from '@/types'
import Section from '@/components/layout/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import ProgressBar from '@/components/ui/ProgressBar'

interface RoadmapDashboardProps {
  levels: RoadmapLevel[]
}

function RoadmapLevelCard({ level, isLast }: { level: RoadmapLevel; isLast: boolean }) {
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <div className="relative">
      <div className="flex items-start gap-4">
        <div className="flex flex-col items-center">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
            level.level <= 2 ? 'bg-accent-blue text-white' : 'bg-bg-tertiary text-accent-blue border border-accent-blue/30'
          }`}>
            {level.level}
          </div>
          {!isLast && <div className="w-0.5 h-full bg-text-muted/20 mt-2" />}
        </div>

        <div className="flex-1 pb-8">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-left w-full group mb-4"
          >
            <h3 className="text-xl font-semibold text-text-primary">{level.name}</h3>
            <motion.svg
              animate={{ rotate: isExpanded ? 180 : 0 }}
              className="w-4 h-4 text-text-secondary group-hover:text-text-primary transition-colors"
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </motion.svg>
          </button>

          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden space-y-3"
              >
                {level.items.map((item) => (
                  <ProgressBar key={item.name} label={item.name} value={item.progress} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default function RoadmapDashboard({ levels }: RoadmapDashboardProps) {
  return (
    <Section id="roadmap" className="bg-bg-secondary/50">
      <SectionHeading
        title="Learning Roadmap"
        subtitle="Tracking my progress through the Data Engineering learning path — from foundations to advanced concepts."
      />
      <div className="max-w-2xl mx-auto">
        {levels.map((level, i) => (
          <RoadmapLevelCard key={level.level} level={level} isLast={i === levels.length - 1} />
        ))}
      </div>
    </Section>
  )
}
