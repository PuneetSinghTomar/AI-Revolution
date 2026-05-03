import { getProjects } from '@/lib/db'

export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
  const staticPages = ['', '/about', '/services', '/projects', '/contact'].map(p => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: p === '' ? 1 : 0.8
  }))

  let projectPages = []
  try {
    const projects = await getProjects()
    projectPages = projects.map(p => ({
      url: `${base}/projects/${p.id}`,
      lastModified: p.updatedAt || new Date(),
      changeFrequency: 'monthly',
      priority: 0.7
    }))
  } catch (e) { /* ignore */ }

  return [...staticPages, ...projectPages]
}
