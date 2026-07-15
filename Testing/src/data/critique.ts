import type { CritiqueDimension, CritiqueFeedback, FeedbackLevel } from '@/types'

export const critiqueDimensions: CritiqueDimension[] = [
  { id: 'sql', name: 'SQL' },
  { id: 'python', name: 'Python' },
  { id: 'spark', name: 'Spark' },
  { id: 'cloud', name: 'Cloud' },
  { id: 'data-modelling', name: 'Data Modelling' },
  { id: 'databricks', name: 'Databricks' },
]

export function generateFeedback(scores: Record<string, number>): CritiqueFeedback {
  const avg = Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length
  const level: FeedbackLevel = avg <= 4 ? 'Beginner' : avg <= 7 ? 'Intermediate' : 'Job Ready'

  const dimNames: Record<string, string> = {
    sql: 'SQL',
    python: 'Python',
    spark: 'Spark',
    cloud: 'Cloud',
    'data-modelling': 'Data Modelling',
    databricks: 'Databricks',
  }

  const strengths = Object.entries(scores)
    .filter(([, v]) => v >= 8)
    .map(([k]) => dimNames[k])

  const weaknesses = Object.entries(scores)
    .filter(([, v]) => v <= 4)
    .map(([k]) => dimNames[k])

  const resourceMap: Record<string, { title: string; url: string }> = {
    SQL: { title: 'Mode Analytics SQL Tutorial', url: 'https://mode.com/sql-tutorial/' },
    Python: { title: 'Real Python', url: 'https://realpython.com/' },
    Spark: { title: 'Spark By Examples', url: 'https://sparkbyexamples.com/' },
    Cloud: { title: 'Microsoft Learn — Azure', url: 'https://learn.microsoft.com/en-us/training/azure/' },
    'Data Modelling': { title: 'Kimball Group — Dimensional Modeling', url: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/' },
    Databricks: { title: 'Databricks Academy', url: 'https://www.databricks.com/learn/training' },
  }

  const resources = weaknesses.map((w) => resourceMap[w]).filter(Boolean)

  return { level, strengths, weaknesses, resources }
}
