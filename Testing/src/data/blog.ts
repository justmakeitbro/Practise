import type { BlogPost } from '@/types'

export const blogPosts: BlogPost[] = [
  {
    id: 'de-journey',
    title: 'My Data Engineering Journey',
    excerpt: 'From Business Intelligence graduate to aspiring Data Engineer — the skills, challenges, and milestones that shaped my path into the world of data pipelines and cloud architecture.',
    date: '2026-07-10',
    tags: ['Career', 'Learning', 'Data Engineering'],
    readTime: '5 min read',
  },
  {
    id: 'databricks-notes',
    title: 'Databricks Learning Notes',
    excerpt: 'Key concepts and hands-on notes from my Databricks learning journey — Unity Catalog, Delta Lake, Medallion Architecture, and Spark optimization techniques explained in simple terms.',
    date: '2026-06-28',
    tags: ['Databricks', 'Spark', 'Delta Lake'],
    readTime: '8 min read',
  },
  {
    id: 'sql-optimization',
    title: 'SQL Optimization Techniques',
    excerpt: 'Practical tips for writing efficient SQL queries — from proper indexing strategies to query execution plans and common performance pitfalls every Data Engineer should know.',
    date: '2026-06-15',
    tags: ['SQL', 'Performance', 'Best Practices'],
    readTime: '6 min read',
  },
  {
    id: 'cloud-concepts',
    title: 'Cloud Engineering Concepts for Data Engineers',
    excerpt: 'Understanding the core cloud services every Data Engineer needs — Azure Data Factory, Data Lake Storage, Synapse Analytics, and how they fit into modern data architectures.',
    date: '2026-05-30',
    tags: ['Cloud', 'Azure', 'AWS'],
    readTime: '7 min read',
  },
  {
    id: 'ai-data-engineers',
    title: 'AI for Data Engineers',
    excerpt: 'How artificial intelligence is transforming data engineering — from automated pipeline orchestration to intelligent data quality monitoring and self-optimizing Spark jobs.',
    date: '2026-05-20',
    tags: ['AI', 'Future', 'Data Engineering'],
    readTime: '5 min read',
  },
]
