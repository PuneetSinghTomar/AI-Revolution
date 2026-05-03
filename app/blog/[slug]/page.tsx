import Link from 'next/link'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Reveal from '@/components/Reveal'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Calendar, User } from 'lucide-react'
import { getBlogPostBySlug, getBlogPosts } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }) {
  const post = await getBlogPostBySlug(params.slug)
  if (!post) return { title: 'Post not found' }
  return {
    title: post.title,
    description: post.excerpt || post.content?.slice(0, 160),
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt || post.content?.slice(0, 160),
      images: post.coverImage ? [post.coverImage] : [],
      publishedTime: post.createdAt,
      modifiedTime: post.updatedAt,
      authors: [post.author || 'GrowMind AI']
    }
  }
}

export default async function BlogPostPage({ params }) {
  const post = await getBlogPostBySlug(params.slug)
  if (!post) notFound()

  const all = await getBlogPosts()
  const related = all.filter(p => p.slug !== post.slug).slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    datePublished: post.createdAt,
    dateModified: post.updatedAt,
    author: { '@type': 'Organization', name: post.author || 'GrowMind AI' },
    publisher: { '@type': 'Organization', name: 'GrowMind AI' },
    mainEntityOfPage: `${process.env.NEXT_PUBLIC_BASE_URL}/blog/${post.slug}`,
    keywords: (post.tags || []).join(', ')
  }

  return (
    <div className="pt-28 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400">
          <ArrowLeft className="w-4 h-4" /> Back to all posts
        </Link>

        <Reveal className="mt-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {(post.tags || []).map(t => (
              <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-emerald-900/30 border border-emerald-700/40 text-emerald-300">#{t}</span>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">{post.title}</h1>
          <p className="mt-5 text-lg text-slate-400">{post.excerpt}</p>
          <div className="mt-6 flex items-center gap-5 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><User className="w-4 h-4" /> {post.author || 'GrowMind AI'}</span>
            <span className="inline-flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
          </div>
        </Reveal>

        {post.coverImage && (
          <Reveal className="mt-10">
            <div className="rounded-2xl overflow-hidden border border-slate-800">
              <img src={post.coverImage} alt={post.title} className="w-full h-[420px] object-cover" />
            </div>
          </Reveal>
        )}

        <Reveal className="mt-10">
          <div className="prose prose-invert prose-slate max-w-none
            prose-headings:text-white prose-headings:font-bold
            prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
            prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
            prose-p:text-slate-300 prose-p:leading-relaxed
            prose-strong:text-white prose-strong:font-semibold
            prose-a:text-emerald-400 prose-a:no-underline hover:prose-a:text-emerald-300
            prose-li:text-slate-300
            prose-blockquote:text-slate-300 prose-blockquote:border-emerald-500
            prose-code:text-emerald-300 prose-code:bg-slate-900 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
            prose-code:before:content-none prose-code:after:content-none
            prose-hr:border-slate-800">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
          </div>
        </Reveal>

        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-slate-900 to-sky-600/10 border border-slate-800 text-center">
          <h3 className="text-2xl font-bold">Want results like these for your business?</h3>
          <p className="mt-3 text-slate-400">Let&apos;s build a Virtual AI Assistant tailored to your workflow.</p>
          <Link href="/contact" className="inline-block mt-5">
            <Button className="bg-gradient-to-r from-emerald-500 to-sky-600 text-white border-0">Talk to GrowMind AI</Button>
          </Link>
        </div>

        {related.length > 0 && (
          <div className="mt-20">
            <h3 className="text-2xl font-bold mb-6">More to read</h3>
            <div className="grid md:grid-cols-3 gap-5">
              {related.map(r => (
                <Link key={r.id} href={`/blog/${r.slug}`} className="group">
                  <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900/50 hover:border-emerald-500/40 transition">
                    {r.coverImage && (
                      <img src={r.coverImage} alt={r.title} className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-500" />
                    )}
                    <div className="p-4">
                      <div className="text-xs text-emerald-400">{(r.tags || [])[0]}</div>
                      <div className="mt-1 font-semibold text-white text-sm group-hover:text-emerald-400 line-clamp-2">{r.title}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  )
}
