import { useState } from 'react'
import { motion } from 'framer-motion'
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts'
import type { CritiqueDimension, CritiqueFeedback } from '@/types'
import { generateFeedback } from '@/data/critique'
import Section from '@/components/layout/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Tag from '@/components/ui/Tag'

interface CritiqueEngineProps {
  dimensions: CritiqueDimension[]
}

function SkillSlider({ name, value, onChange }: { name: string; value: number; onChange: (v: number) => void }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-text-secondary">{name}</span>
        <span className="font-mono text-accent-blue">{value}</span>
      </div>
      <input
        type="range"
        min={1}
        max={10}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-bg-tertiary rounded-full appearance-none cursor-pointer accent-accent-blue
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent-blue"
      />
    </div>
  )
}

function FeedbackPanel({ feedback }: { feedback: CritiqueFeedback }) {
  const levelColors = {
    Beginner: 'text-yellow-400',
    Intermediate: 'text-accent-cyan',
    'Job Ready': 'text-green-400',
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-bg-secondary border border-text-muted/20 rounded-card p-6 space-y-4"
    >
      <div>
        <h3 className="text-sm text-text-muted uppercase tracking-wider mb-1">Your Level</h3>
        <p className={`text-2xl font-bold ${levelColors[feedback.level]}`}>{feedback.level}</p>
      </div>

      {feedback.strengths.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-green-400 mb-2">Strengths</h3>
          <div className="flex flex-wrap gap-1.5">
            {feedback.strengths.map((s) => (
              <Tag key={s} label={s} />
            ))}
          </div>
        </div>
      )}

      {feedback.weaknesses.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-yellow-400 mb-2">Areas to Improve</h3>
          <div className="flex flex-wrap gap-1.5">
            {feedback.weaknesses.map((w) => (
              <Tag key={w} label={w} />
            ))}
          </div>
        </div>
      )}

      {feedback.resources.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-accent-blue mb-2">Recommended Resources</h3>
          <ul className="space-y-1.5">
            {feedback.resources.map((r) => (
              <li key={r.title}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-accent-blue transition-colors underline underline-offset-2"
                >
                  {r.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  )
}

export default function CritiqueEngine({ dimensions }: CritiqueEngineProps) {
  const [scores, setScores] = useState<Record<string, number>>(
    Object.fromEntries(dimensions.map((d) => [d.id, 5]))
  )
  const [feedback, setFeedback] = useState<CritiqueFeedback | null>(null)

  const handleGenerate = () => {
    const result = generateFeedback(scores)
    setFeedback(result)
  }

  const chartData = dimensions.map((d) => ({
    subject: d.name,
    value: scores[d.id],
    fullMark: 10,
  }))

  return (
    <Section id="critique">
      <SectionHeading
        title="Critique Engine"
        subtitle="Self-assess your Data Engineering skills and get personalized feedback and learning resources."
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          {dimensions.map((d) => (
            <SkillSlider
              key={d.id}
              name={d.name}
              value={scores[d.id]}
              onChange={(v) => setScores((prev) => ({ ...prev, [d.id]: v }))}
            />
          ))}
          <button
            onClick={handleGenerate}
            className="w-full py-3 bg-accent-blue hover:bg-blue-600 text-white rounded-lg font-medium text-sm transition-colors"
          >
            Generate Feedback
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-bg-secondary border border-text-muted/20 rounded-card p-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={chartData}>
                <PolarGrid stroke="#21262D" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#8B949E', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 10]} tick={{ fill: '#484F58', fontSize: 10 }} />
                <Radar
                  name="Skills"
                  dataKey="value"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {feedback && <FeedbackPanel feedback={feedback} />}
        </div>
      </div>
    </Section>
  )
}
