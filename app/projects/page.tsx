import Link from 'next/link'
import Reveal from '@/components/Reveal'
import { Card } from '@/components/ui/card'
import { getProjects } from '@/lib/db'

export const metadata = {
  title: 'Projects — Virtual AI Assistant Portfolio',
  description:
    'Browse GrowMind AI’s portfolio of Virtual AI Assistant projects — chatbots, voice agents, automation, analytics AI and more.',
  alternates: { canonical: '/projects' }
}

export const dynamic = 'force-dynamic'

export default async function ProjectsPage() {
  const projects = await getProjects()
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))]

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium mb-4">Portfolio</div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
          AI <span className="text-gradient">Assistant</span> Projects
        </h1>
        <p className="mt-6 text-lg text-slate-400 max-w-2xl">
          A selection of Virtual AI Assistants, chatbots and automation systems we&apos;ve shipped.
        </p>
      </Reveal>

      <div className="mt-10 flex flex-wrap gap-2">
        {categories.map(c => (
          <span key={c} className="text-xs px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300">{c}</span>
        ))}
      </div>

      <Reveal stagger={0.08} className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(p => (
          <Link key={p.id} href={`/projects/${p.id}`} className="group">
            <Card className="overflow-hidden bg-slate-900/50 border-slate-800 hover:border-emerald-500/50 transition-all duration-300 h-full">
              <div className="relative h-56 overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/80 backdrop-blur border border-slate-700 text-xs text-emerald-300">
                  {p.category}
                </div>
              </div>
              <div className="p-5">
                <h2 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">{p.title}</h2>
                <p className="text-sm text-slate-400 mt-2 line-clamp-2">{p.shortDescription || p.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {(p.tech || []).slice(0, 4).map(t => (
                    <span key={t} className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-300">{t}</span>
                  ))}
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </Reveal>

      {projects.length === 0 && (
        <div className="mt-20 text-center text-slate-500">No projects yet. Check back soon.</div>
      )}
    </div>
  )
}
