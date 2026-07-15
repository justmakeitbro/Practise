import { motion } from 'framer-motion'
import type { BlogPost } from '@/types'
import Section from '@/components/layout/Section'
import SectionHeading from '@/components/ui/SectionHeading'

interface BlogSectionProps {
  posts: BlogPost[]
}

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="bg-bg-secondary border border-text-muted/20 rounded-card p-6 hover:border-accent-blue/30 transition-colors group cursor-pointer"
    >
      <div className="flex items-center gap-2 text-xs text-text-muted mb-3">
        <span>{post.date}</span>
        <span>·</span>
        <span>{post.readTime}</span>
      </div>
      <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent-blue transition-colors mb-2">
        {post.title}
      </h3>
      <p className="text-text-secondary text-sm leading-relaxed mb-4">{post.excerpt}</p>
      <div className="flex flex-wrap gap-1.5">
        {post.tags.map((tag) => (
          <span key={tag} className="text-xs text-accent-blue bg-accent-blue/5 px-2 py-0.5 rounded">
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  )
}

export default function BlogSection({ posts }: BlogSectionProps) {
  return (
    <Section id="blog" className="bg-bg-secondary/50">
      <SectionHeading
        title="Blog"
        subtitle="Thoughts, notes, and insights from my Data Engineering journey."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <BlogCard key={post.id} post={post} index={i} />
        ))}
      </div>
    </Section>
  )
}
