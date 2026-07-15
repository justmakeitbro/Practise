import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { QuizQuestion, QuizCategory } from '@/types'
import Section from '@/components/layout/Section'
import SectionHeading from '@/components/ui/SectionHeading'

interface InterviewArenaProps {
  questions: QuizQuestion[]
}

const categories: { key: QuizCategory; label: string; color: string }[] = [
  { key: 'SQL', label: 'SQL', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  { key: 'Python', label: 'Python', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  { key: 'Data Engineering', label: 'Data Engineering', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
  { key: 'Databricks', label: 'Databricks', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
]

function QuestionCard({ question, isExpanded, onToggle }: { question: QuizQuestion; isExpanded: boolean; onToggle: () => void }) {
  return (
    <div className="bg-bg-secondary border border-text-muted/20 rounded-card overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-bg-tertiary/50 transition-colors"
      >
        <span className="text-sm font-medium text-text-primary flex-1">{question.question}</span>
        <motion.svg
          animate={{ rotate: isExpanded ? 180 : 0 }}
          className="w-5 h-5 text-text-muted flex-shrink-0"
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
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-0 border-t border-text-muted/10">
              <p className="text-sm text-text-secondary leading-relaxed mt-3">{question.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function InterviewArena({ questions }: InterviewArenaProps) {
  const [activeCategory, setActiveCategory] = useState<QuizCategory>('SQL')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filteredQuestions = questions.filter((q) => q.category === activeCategory)

  return (
    <Section id="interview" className="bg-bg-secondary/50">
      <SectionHeading
        title="Interview Arena"
        subtitle="Test your knowledge with these common Data Engineering interview questions. Click a question to reveal the answer."
      />
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => {
                setActiveCategory(cat.key)
                setExpandedId(null)
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                activeCategory === cat.key
                  ? cat.color
                  : 'border-text-muted/20 text-text-secondary hover:text-text-primary hover:border-text-muted/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredQuestions.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              isExpanded={expandedId === q.id}
              onToggle={() => setExpandedId(expandedId === q.id ? null : q.id)}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}
