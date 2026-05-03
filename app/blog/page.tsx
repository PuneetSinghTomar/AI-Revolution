import Link from 'next/link'
import Reveal from '@/components/Reveal'
import { Card } from '@/components/ui/card'
import { ArrowRight } from 'lucide-react'
import { getBlogPosts } from '@/lib/db'

export const metadata = {
  title: 'Blog — AI Growth Insights, Guides & Case Studies',
  description:
    'Read GrowMind AI’s latest articles on Virtual AI Assistants, business automation, AI growth strategy, chatbot best practices and more.',
  alternates: { canonical: '/blog' }
}

export const dynamic = 'force-dynamic'

export default async function BlogIndexPage() {
  const posts = await getBlogPosts()

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium mb-4">
          Insights & guides
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
          The <span className="text-gradient">GrowMind AI</span> blog
        </h1>
        <p className="mt-6 text-lg text-slate-400 max-w-2xl">
          Deep dives on Virtual AI Assistants, automation playbooks and AI growth strategy. Written by builders, for builders.
        </p>
      </Reveal>

      {posts.length === 0 ? (
        <div className="mt-20 text-center text-slate-500">No blog posts yet. Check back soon.</div>
      ) : (
        <Reveal stagger={0.08} className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map(p => (
            <Link key={p.id} href={`/blog/${p.slug}`} className="group">
              <Card className="overflow-hidden bg-slate-900/50 border-slate-800 hover:border-emerald-500/50 transition-all duration-300 h-full flex flex-col">
                {p.coverImage && (
                  <div className="relative h-48 overflow-hidden">
                    <img src={p.coverImage} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {(p.tags || []).slice(0, 3).map(t => (
                      <span key={t} className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-emerald-300">#{t}</span>
                    ))}
                  </div>
                  <h2 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">{p.title}</h2>
                  <p className="text-sm text-slate-400 mt-2 line-clamp-3">{p.excerpt}</p>
                  <div className="mt-auto pt-4 flex items-center justify-between text-xs text-slate-500">
                    <span>{p.author || 'GrowMind AI'}</span>
                    <span className="inline-flex items-center gap-1 text-emerald-400 group-hover:gap-2 transition-all">
                      Read <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </Reveal>
      )}
    </div>
  )
}
