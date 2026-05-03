import Reveal from '@/components/Reveal'
import ContactForm from '@/components/ContactForm'
import { Mail, MessageSquare, Globe } from 'lucide-react'

export const metadata = {
  title: 'Contact GrowMind AI',
  description: 'Get in touch with GrowMind AI to build your next Virtual AI Assistant, chatbot or automation.',
  alternates: { canonical: '/contact' }
}

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium mb-4">Contact</div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
          Let&apos;s build your <span className="text-gradient">AI Assistant</span>.
        </h1>
        <p className="mt-6 text-lg text-slate-400 max-w-2xl">
          Tell us about your idea. We&apos;ll get back within 24 hours.
        </p>
      </Reveal>

      <div className="mt-16 grid lg:grid-cols-3 gap-10">
        <Reveal className="lg:col-span-1 space-y-5">
          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
            <Mail className="w-6 h-6 text-emerald-400" />
            <h3 className="mt-4 font-semibold">Email</h3>
            <a href="mailto:tomarpuneet79@gmail.com" className="text-slate-400 text-sm hover:text-emerald-400">tomarpuneet79@gmail.com</a>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
            <MessageSquare className="w-6 h-6 text-emerald-400" />
            <h3 className="mt-4 font-semibold">Support</h3>
            <p className="text-slate-400 text-sm">Within 24 hours, always.</p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
            <Globe className="w-6 h-6 text-emerald-400" />
            <h3 className="mt-4 font-semibold">Location</h3>
            <p className="text-slate-400 text-sm">Remote-first team, working globally.</p>
          </div>
        </Reveal>

        <div className="lg:col-span-2">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
