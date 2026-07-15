import type { SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  {
    name: 'Data Engineering',
    icon: '⚙️',
    skills: [
      'SQL',
      'Python',
      'Databricks',
      'ETL/ELT',
      'Data Warehousing',
      'Data Modelling',
      'Data Pipelines',
      'Spark',
      'Delta Lake',
      'Unity Catalog',
    ],
  },
  {
    name: 'Cloud',
    icon: '☁️',
    skills: ['Microsoft Azure', 'AWS', 'Azure Data Factory', 'Azure Data Lake'],
  },
  {
    name: 'Analytics',
    icon: '📊',
    skills: ['Power BI', 'Excel', 'Data Visualization', 'Statistics'],
  },
  {
    name: 'Tools',
    icon: '🛠️',
    skills: ['Git', 'GitHub', 'Docker', 'Jupyter Notebook', 'VS Code'],
  },
]
