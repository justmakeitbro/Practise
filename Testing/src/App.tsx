import { profile } from '@/data/profile'
import { skillCategories } from '@/data/skills'
import { roadmapLevels } from '@/data/roadmap'
import { projects } from '@/data/projects'
import { certifications } from '@/data/certifications'
import { quizQuestions } from '@/data/quiz'
import { critiqueDimensions } from '@/data/critique'
import { blogPosts } from '@/data/blog'
import { contactInfo } from '@/data/contact'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/hero/Hero'
import Summary from '@/components/summary/Summary'
import SkillsGrid from '@/components/skills/SkillsGrid'
import RoadmapDashboard from '@/components/roadmap/RoadmapDashboard'
import ProjectsGrid from '@/components/projects/ProjectsGrid'
import CertificationsList from '@/components/certifications/CertificationsList'
import InterviewArena from '@/components/interview/InterviewArena'
import CritiqueEngine from '@/components/critique/CritiqueEngine'
import BlogSection from '@/components/blog/BlogSection'
import ContactSection from '@/components/contact/ContactSection'

export default function App() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />
      <main>
        <Hero profile={profile} />
        <Summary text={profile.summary} />
        <SkillsGrid categories={skillCategories} />
        <RoadmapDashboard levels={roadmapLevels} />
        <ProjectsGrid projects={projects} />
        <CertificationsList certifications={certifications} />
        <InterviewArena questions={quizQuestions} />
        <CritiqueEngine dimensions={critiqueDimensions} />
        <BlogSection posts={blogPosts} />
        <ContactSection contact={contactInfo} />
      </main>
      <Footer />
    </div>
  )
}
