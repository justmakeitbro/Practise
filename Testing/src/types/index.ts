export interface Profile {
  name: string
  title: string
  summary: string
  photoUrl: string
  cvUrl: string
}

export interface SkillCategory {
  name: string
  icon: string
  skills: string[]
}

export interface RoadmapLevel {
  level: number
  name: string
  items: RoadmapItem[]
}

export interface RoadmapItem {
  name: string
  progress: number
}

export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  image?: string
  link?: string
}

export interface Certification {
  name: string
  issuer: string
  badge?: string
  status: 'earned' | 'planned'
}

export type QuizCategory = 'SQL' | 'Python' | 'Data Engineering' | 'Databricks'

export interface QuizQuestion {
  id: string
  category: QuizCategory
  question: string
  answer: string
}

export interface CritiqueDimension {
  id: string
  name: string
}

export type FeedbackLevel = 'Beginner' | 'Intermediate' | 'Job Ready'

export interface CritiqueFeedback {
  level: FeedbackLevel
  strengths: string[]
  weaknesses: string[]
  resources: { title: string; url: string }[]
}

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  date: string
  tags: string[]
  readTime: string
}

export interface ContactInfo {
  linkedin: string
  github: string
  email: string
}
