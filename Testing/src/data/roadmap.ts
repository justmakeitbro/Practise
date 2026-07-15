import type { RoadmapLevel } from '@/types'

export const roadmapLevels: RoadmapLevel[] = [
  {
    level: 1,
    name: 'Foundations',
    items: [
      { name: 'SQL', progress: 85 },
      { name: 'Python', progress: 80 },
      { name: 'Linux', progress: 65 },
      { name: 'Git', progress: 75 },
    ],
  },
  {
    level: 2,
    name: 'Data Engineering',
    items: [
      { name: 'ETL Pipelines', progress: 70 },
      { name: 'Data Warehousing', progress: 65 },
      { name: 'Data Modelling', progress: 60 },
      { name: 'Spark', progress: 55 },
    ],
  },
  {
    level: 3,
    name: 'Cloud',
    items: [
      { name: 'Azure Data Factory', progress: 50 },
      { name: 'Azure Data Lake', progress: 45 },
      { name: 'Azure Synapse', progress: 35 },
      { name: 'AWS S3', progress: 40 },
    ],
  },
  {
    level: 4,
    name: 'Advanced',
    items: [
      { name: 'Delta Lake', progress: 40 },
      { name: 'Streaming Data', progress: 25 },
      { name: 'Kafka', progress: 20 },
      { name: 'CI/CD', progress: 30 },
      { name: 'Data Governance', progress: 25 },
    ],
  },
]
