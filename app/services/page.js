import Reveal from '@/components/Reveal'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  MessageSquare, Mic, Workflow, Brain, BarChart3, Bot,
  CheckCircle2, ArrowRight
} from 'lucide-react'

export const metadata = {
  title: 'AI Services — Virtual Assistants, Chatbots, Automation',
  description: 'GrowMind AI services: AI chatbots, voice assistants, workflow automation, custom LLM applications, AI analytics and virtual agents.',
  alternates: { canonical: '/services' }
}

const services = [
  {
    icon: MessageSquare, slug: 'ai-chatbots', title: 'AI Chatbots',
    tagline: 'Conversational agents built for production.',
    desc: 'Context-aware bots that integrate with your CRM, helpdesk and knowledge base. Multi-channel: web, WhatsApp, Slack, Telegram.',
    bullets: ['RAG on your docs', 'Handoff to humans', 'Analytics dashboards', 'Multi-language']
  },
  {
    icon: Mic, slug: 'voice-assistants', title: 'Voice Assistants',
    tagline: 'Natural speech AI with sub-second latency.',
    desc: 'Inbound & outbound phone agents powered by the fastest speech models. Deploy on Twilio, Vonage, or SIP.',
    bullets: ['< 200ms latency', 'Natural voices', 'CRM sync', 'Call analytics']
  },
  {
    icon: Workflow, slug: 'workflow-automation', title: 'Workflow Automation',
    tagline: 'Agentic AI that gets things done.',
    desc: 'Multi-step autonomous agents that orchestrate tools, APIs and humans to automate real business workflows end-to-end.',
    bullets: ['Agent orchestration', 'Tool use', 'Human approval steps', 'Retry + observability']
  },
  {
    icon: Brain, slug: 'custom-llm-apps', title: 'Custom LLM Apps',
    tagline: 'Fine-tuned models and RAG pipelines.',
    desc: 'From embeddings pipelines to fine-tuning and eval harnesses, we build the AI backend for your domain.',
    bullets: ['RAG architecture', 'Fine-tuning', 'Evaluation suites', 'Model routing']
  },
  {
    icon: BarChart3, slug: 'ai-analytics', title: 'AI Analytics',
    tagline: 'Turn raw data into conversational insights.',
    desc: 'Chat-with-your-data copilots, predictive dashboards and anomaly detection agents for modern teams.',
    bullets: ['Text-to-SQL', 'Predictive KPIs', 'Anomaly alerts', 'Auto-reports']
  },
  {
    icon: Bot, slug: 'virtual-agents', title: 'Virtual Agents',
    tagline: 'Always-on AI employees.',
    desc: 'Virtual team members that handle sales outreach, support tickets, scheduling, research and ops — 24/7.',
    bullets: ['Role-based agents', 'Scheduled tasks', 'Email / calendar', 'Safe autonomy']
  }
]

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-medium mb-4">Services</div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight max-w-4xl">
          Full-stack <span className="text-gradient">AI Assistant</span> services.
        </h1>
        <p className="mt-6 text-lg text-slate-400 max-w-2xl">
          Pick an engagement — or combine them into a complete AI transformation program.
        </p>
      </Reveal>

      <Reveal stagger={0.08} className="mt-16 grid md:grid-cols-2 gap-6">
        {services.map((s, i) => {
          const Icon = s.icon
          return (
            <article key={i} className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-emerald-500/40 transition">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-500/20 to-sky-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-emerald-400" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-white">{s.title}</h2>
                  <p className="text-emerald-400 text-sm mt-1">{s.tagline}</p>
                  <p className="mt-3 text-slate-400">{s.desc}</p>
                  <ul className="mt-5 grid grid-cols-2 gap-2">
                    {s.bullets.map(b => (
                      <li key={b} className="flex items-center gap-2 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          )
        })}
      </Reveal>

      <Reveal className="mt-20 text-center">
        <h2 className="text-3xl font-bold">Not sure where to start?</h2>
        <p className="mt-3 text-slate-400">Book a free 30-min scoping call and we&apos;ll map it out with you.</p>
        <Link href="/contact" className="inline-block mt-6">
          <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-sky-600 text-white border-0 h-12 px-6">
            Get in touch <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </Reveal>
    </div>
  )
}
