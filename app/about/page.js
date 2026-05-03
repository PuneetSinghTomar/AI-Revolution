import Reveal from '@/components/Reveal'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Target, Users, Sparkles, Rocket } from 'lucide-react'

export const metadata = {
  title: 'About GrowMind AI',
  description: 'Learn about GrowMind AI — a team building production-grade Virtual AI Assistants, chatbots and automations for modern businesses.',
  alternates: { canonical: '/about' }
}

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium mb-4">About us</div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight max-w-4xl">
          We build <span className="text-gradient">Virtual AI Assistants</span> that teams love.
        </h1>
        <p className="mt-6 text-lg text-slate-400 max-w-2xl">
          GrowMind AI is a small, senior team of AI engineers, ML researchers and product designers.
          We turn the latest foundation models into reliable, delightful products.
        </p>
      </Reveal>

      <Reveal stagger={0.1} className="mt-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img
            src="https://images.unsplash.com/photo-1655393001768-d946c97d6fd1"
            alt="AI automation robotic arm"
            className="w-full rounded-2xl border border-slate-800 object-cover h-[460px]"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold">Our story</h2>
          <p className="mt-4 text-slate-400">
            GrowMind AI was born out of a simple frustration: most &quot;AI solutions&quot; were demos
            dressed as products. We wanted to ship systems that survived real-world traffic,
            messy data and demanding users.
          </p>
          <p className="mt-4 text-slate-400">
            Today we partner with startups, enterprises and individual founders to translate
            their most painful workflows into Virtual AI Assistants that run 24/7.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-5">
            {[
              { n: '40+', l: 'AI projects shipped' },
              { n: '12+', l: 'Countries served' },
              { n: '99.9%', l: 'Average uptime' },
              { n: '< 2wk', l: 'Typical MVP time' }
            ].map(s => (
              <div key={s.l} className="p-5 rounded-xl bg-slate-900/50 border border-slate-800">
                <div className="text-3xl font-bold text-white">{s.n}</div>
                <div className="text-xs text-slate-500 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-24">
        <h2 className="text-3xl font-bold">What we believe</h2>
      </Reveal>
      <Reveal stagger={0.08} className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { icon: Target, t: 'Shipping beats demos', d: 'Prod-grade or bust. Every feature is measured in real usage.' },
          { icon: Users, t: 'Humans in the loop', d: 'AI augments teams — not replaces them. Empathy is a feature.' },
          { icon: Sparkles, t: 'Stay on the edge', d: 'We track every new model release so you don&apos;t have to.' },
          { icon: Rocket, t: 'Move fast, ship safe', d: 'Guardrails, evals and monitoring are non-negotiable.' }
        ].map((v, i) => {
          const Icon = v.icon
          return (
            <div key={i} className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-emerald-500/40 transition">
              <Icon className="w-6 h-6 text-emerald-400" />
              <h3 className="mt-4 text-lg font-semibold text-white">{v.t}</h3>
              <p className="mt-2 text-sm text-slate-400" dangerouslySetInnerHTML={{ __html: v.d }} />
            </div>
          )
        })}
      </Reveal>

      <Reveal className="mt-24">
        <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-emerald-500/10 via-slate-900 to-sky-600/10 p-10 md:p-14 text-center">
          <h3 className="text-3xl font-bold">Let&apos;s build something intelligent.</h3>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">Have an idea for a Virtual AI Assistant? We&apos;d love to scope it with you.</p>
          <Link href="/contact" className="inline-block mt-6">
            <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-sky-600 text-white border-0 h-12 px-6">
              Talk to us <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </Reveal>
    </div>
  )
}
