import Link from 'next/link'
import HeroAnimated from '@/components/HeroAnimated'
import Reveal from '@/components/Reveal'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Bot, MessageSquare, Mic, Workflow, Brain, BarChart3,
  ArrowRight, CheckCircle2, Code2, Rocket, Shield, Clock
} from 'lucide-react'
import { getProjects } from '@/lib/db'

export const metadata = {
  title: 'GrowMind AI — Virtual AI Assistant Projects & Services',
  description:
    'GrowMind AI builds intelligent Virtual AI Assistants, chatbots, automations and AI-powered tools. Explore our portfolio and hire us.',
  alternates: { canonical: '/' }
}

export const dynamic = 'force-dynamic'

const services = [
  { icon: MessageSquare, title: 'AI Chatbots', desc: 'Context-aware conversational agents integrated with your stack.' },
  { icon: Mic, title: 'Voice Assistants', desc: 'Natural speech interfaces powered by latest speech & LLM APIs.' },
  { icon: Workflow, title: 'Workflow Automation', desc: 'Automate repetitive tasks with agentic AI workflows end-to-end.' },
  { icon: Brain, title: 'Custom LLM Apps', desc: 'Fine-tuned models & RAG pipelines built for your domain.' },
  { icon: BarChart3, title: 'AI Analytics', desc: 'Turn data into insights with predictive dashboards & agents.' },
  { icon: Bot, title: 'Virtual Agents', desc: 'Always-on virtual employees handling support, sales & ops.' }
]

export default async function HomePage() {
  const all = await getProjects()
  const featured = all.slice(0, 3)

  return (
    <>
      <HeroAnimated />

      {/* Logos / trust */}
      <section className="py-10 border-y border-slate-900 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs uppercase tracking-widest text-slate-500 mb-6">Trusted AI stack</p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 text-slate-500">
            {['OpenAI', 'Anthropic', 'Google Gemini', 'Llama 3', 'Pinecone', 'LangChain', 'MongoDB'].map(n => (
              <span key={n} className="text-sm font-semibold tracking-wide">{n}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-medium mb-4">
              What we do
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Build smarter with <span className="text-gradient">Virtual AI Assistants</span>
            </h2>
            <p className="mt-4 text-slate-400 text-lg">
              A complete service line to bring Artificial Intelligence into every workflow.
            </p>
          </Reveal>

          <Reveal stagger={0.08} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => {
              const Icon = s.icon
              return (
                <Card key={i} className="group p-6 bg-slate-900/50 border-slate-800 hover:border-emerald-500/50 hover:bg-slate-900 transition-all duration-300">
                  <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-emerald-500/20 to-sky-500/20 border border-emerald-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
                </Card>
              )
            })}
          </Reveal>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-wrap justify-between items-end gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium mb-4">
                Featured work
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">Recent AI Projects</h2>
              <p className="mt-3 text-slate-400 max-w-xl">A curated look at some of our production AI assistant deployments.</p>
            </div>
            <Link href="/projects">
              <Button variant="outline" className="border-slate-700 bg-slate-900/40 text-slate-200 hover:bg-slate-800 hover:text-white">
                View all projects <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </Reveal>

          <Reveal stagger={0.1} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map(p => (
              <Link key={p.id} href={`/projects/${p.id}`} className="group">
                <Card className="overflow-hidden bg-slate-900/50 border-slate-800 hover:border-emerald-500/50 transition-all duration-300">
                  <div className="relative h-56 overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/80 backdrop-blur border border-slate-700 text-xs text-emerald-300">
                      {p.category}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">{p.title}</h3>
                    <p className="text-sm text-slate-400 mt-2 line-clamp-2">{p.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {(p.tech || []).slice(0, 3).map(t => (
                        <span key={t} className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-300">{t}</span>
                      ))}
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Why us */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 glow-border">
              <img src="https://images.pexels.com/photos/30530428/pexels-photo-30530428.jpeg" alt="AI assistant on phone" className="w-full h-[480px] object-cover" />
            </div>
          </Reveal>
          <Reveal>
            <h2 className="text-4xl font-bold tracking-tight">
              Why teams choose <span className="text-gradient">GrowMind AI</span>
            </h2>
            <p className="mt-4 text-slate-400">
              We are builders at heart. Every virtual assistant we ship is designed for real-world
              scale, reliability and measurable ROI.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                { icon: Code2, t: 'Production-grade code', d: 'TypeScript, tested, CI/CD-ready.' },
                { icon: Rocket, t: 'Rapid iteration', d: 'From concept to live agent in weeks.' },
                { icon: Shield, t: 'Secure by design', d: 'SOC2-aware patterns and guardrails.' },
                { icon: Clock, t: '24/7 monitoring', d: 'Observability baked into every deploy.' }
              ].map((f, i) => {
                const Icon = f.icon
                return (
                  <li key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">{f.t}</div>
                      <div className="text-sm text-slate-400">{f.d}</div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden p-10 md:p-16 text-center border border-slate-800 bg-gradient-to-br from-emerald-500/10 via-slate-900 to-sky-600/10">
              <div className="absolute inset-0 grid-pattern opacity-50" />
              <div className="relative">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                  Ready to launch your <span className="text-gradient">AI Assistant?</span>
                </h2>
                <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
                  Tell us what you want to automate. We&apos;ll scope it, build it, and ship it — often in weeks.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <Link href="/contact">
                    <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-sky-600 text-white border-0 h-12 px-6">
                      Start your project <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/services">
                    <Button size="lg" variant="outline" className="border-slate-700 bg-slate-900/40 text-slate-200 hover:bg-slate-800 hover:text-white h-12 px-6">
                      Explore services
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
