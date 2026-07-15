import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'supply-chain',
    title: 'Supply Chain Analytics Dashboard',
    description:
      'Comprehensive exploratory data analysis of supply chain operations, focusing on inventory optimization and logistics performance. Built with Python to uncover patterns in shipping delays, stock levels, and supplier performance metrics.',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'EDA', 'Inventory Analysis', 'Logistics Optimization'],
  },
  {
    id: 'student-db',
    title: 'Student Database System',
    description:
      'Designed and implemented a normalized relational database system for student management. Created ERD diagrams, optimized queries with stored procedures, and implemented database triggers and views for efficient data access.',
    tech: ['SQL Server', 'ERD Design', 'Stored Procedures', 'Views', 'Triggers', 'Database Optimization'],
  },
  {
    id: 'eligibility-prediction',
    title: 'Eligibility Prediction Application',
    description:
      'Built a predictive analytics model using Random Forest to determine program eligibility. Performed ETL operations on raw data, extensive feature engineering, and model evaluation in R Studio.',
    tech: ['Random Forest', 'ETL', 'Data Cleaning', 'Predictive Analytics', 'R Studio'],
  },
  {
    id: 'water-hyacinth',
    title: 'Water Hyacinth Monitoring',
    description:
      'Analyzed satellite imagery to monitor and track water hyacinth spread in water bodies. Processed environmental datasets to identify growth patterns and support conservation planning.',
    tech: ['Satellite Data Analysis', 'Environmental Analytics', 'Data Processing'],
  },
]
