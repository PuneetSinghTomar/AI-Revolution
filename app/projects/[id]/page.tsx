import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import Reveal from '@/components/Reveal'
import { ArrowLeft, ExternalLink, ArrowRight } from 'lucide-react'
import { getProjectById, getProjects } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }) {
  const project = await getProjectById(params.id)
  if (!project) return { title: 'Project not found' }
  return {
    title: `${project.title}`,
    description: project.shortDescription || project.description?.slice(0, 160),
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: project.title,
      description: project.shortDescription || project.description?.slice(0, 160),
      images: project.image ? [project.image] : []
    }
  }
}

export default async function ProjectDetail({ params }) {
  const project = await getProjectById(params.id)
  if (!project) notFound()

  const all = await getProjects()
  const related = all.filter(p => p.id !== project.id).slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    image: project.image,
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/projects/${project.id}`,
    keywords: (project.tech || []).join(', '),
    creator: { '@type': 'Organization', name: 'GrowMind AI' }
  }

  return (
    <div className="pt-28 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400">
          <ArrowLeft className="w-4 h-4" /> Back to projects
        </Link>

        <Reveal className="mt-6">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <div className="inline-block px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
              {project.category}
            </div>
            {project.year && (
              <div className="inline-block px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 text-slate-300 text-xs font-medium">
                {project.year}
              </div>
            )}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{project.title}</h1>
          <p className="mt-5 text-lg text-slate-400 max-w-3xl">{project.shortDescription}</p>
          {Array.isArray(project.tags) && project.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map(t => (
                <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-emerald-900/30 border border-emerald-700/40 text-emerald-300">
                  #{t}
                </span>
              ))}
            </div>
          )}
        </Reveal>

        <Reveal className="mt-10">
          <div className="relative rounded-3xl overflow-hidden border border-slate-800">
            <img src={project.image} alt={project.title} className="w-full h-[460px] object-cover" />
          </div>
        </Reveal>

        {Array.isArray(project.gallery) && project.gallery.length > 0 && (
          <Reveal className="mt-8">
            <h2 className="text-xl font-bold mb-4">Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {project.gallery.map((g, i) => (
                <a key={i} href={g.url} target="_blank" rel="noopener noreferrer" className="block group">
                  <div className="relative rounded-xl overflow-hidden border border-slate-800 aspect-video">
                    <img
                      src={g.url}
                      alt={`${project.title} screenshot ${i + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        )}

        <Reveal className="mt-10 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold">About this project</h2>
            <p className="mt-4 text-slate-300 leading-relaxed whitespace-pre-line">{project.description}</p>
          </div>
          <aside className="space-y-6">
            <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800">
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Tech Stack</h3>
              <div className="flex flex-wrap gap-2 mt-3">
                {(project.tech || []).map(t => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-slate-800 text-slate-200 border border-slate-700">{t}</span>
                ))}
              </div>
            </div>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="block">
                <Button className="w-full bg-gradient-to-r from-emerald-500 to-sky-600 text-white border-0">
                  Visit live project <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </a>
            )}
            <Link href="/contact" className="block">
              <Button variant="outline" className="w-full border-slate-700 bg-slate-900/40 text-slate-200 hover:bg-slate-800 hover:text-white">
                Build something similar
              </Button>
            </Link>
          </aside>
        </Reveal>

        {related.length > 0 && (
          <Reveal className="mt-24">
            <h2 className="text-2xl font-bold mb-6">Related projects</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map(p => (
                <Link key={p.id} href={`/projects/${p.id}`} className="group">
                  <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900/50 hover:border-emerald-500/40 transition">
                    <img src={p.image} alt={p.title} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="p-4">
                      <div className="text-xs text-emerald-400">{p.category}</div>
                      <div className="mt-1 font-semibold text-white group-hover:text-emerald-400">{p.title}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </div>
  )
}
