'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Bot, Zap } from 'lucide-react'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

export default function HeroAnimated() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.6 })
        .from('.hero-title > *', { y: 40, opacity: 0, stagger: 0.1, duration: 0.9 }, '-=0.3')
        .from('.hero-sub', { y: 20, opacity: 0, duration: 0.8 }, '-=0.5')
        .from('.hero-cta > *', { y: 20, opacity: 0, stagger: 0.1, duration: 0.6 }, '-=0.4')
        .from('.hero-stat', { y: 20, opacity: 0, stagger: 0.1, duration: 0.6 }, '-=0.3')
        .from('.hero-img', { scale: 0.9, opacity: 0, duration: 1 }, '-=1.2')

      gsap.to('.hero-img', {
        y: -60,
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      })
      gsap.to('.hero-title', {
        y: 40,
        opacity: 0.6,
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative pt-32 pb-20 overflow-hidden hero-gradient">
      <div className="absolute inset-0 grid-pattern pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="hero-badge inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Smart growth, simplified.</span>
          </div>
          <h1 className="hero-title text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
            <span className="block">Your AI-powered</span>
            <span className="block text-gradient">growth partner.</span>
            <span className="block">Think. Strategize. Grow.</span>
          </h1>
          <p className="hero-sub mt-6 text-lg text-slate-400 max-w-xl">
            GrowMind AI builds Virtual AI Assistants that think, strategize and grow your business
            so you can focus on what matters most. Chatbots, automations and analytics agents
            designed for measurable impact.
          </p>
          <div className="hero-cta mt-8 flex flex-wrap gap-4">
            <Link href="/projects">
              <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-sky-600 hover:opacity-90 text-white border-0 h-12 px-6">
                See our work <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="h-12 px-6 border-slate-700 bg-slate-900/40 text-slate-200 hover:bg-slate-800 hover:text-white">
                Start growing
              </Button>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            <div className="hero-stat">
              <div className="text-3xl font-bold text-white">30+</div>
              <div className="text-xs text-slate-500 mt-1">AI Projects Shipped</div>
            </div>
            <div className="hero-stat">
              <div className="text-3xl font-bold text-white">3x</div>
              <div className="text-xs text-slate-500 mt-1">Avg Growth Lift</div>
            </div>
            <div className="hero-stat">
              <div className="text-3xl font-bold text-white">24/7</div>
              <div className="text-xs text-slate-500 mt-1">Always-on Support</div>
            </div>
          </div>
        </div>

        <div className="relative hero-img">
          <div className="absolute -inset-8 bg-gradient-to-br from-emerald-500/30 via-sky-500/20 to-transparent blur-3xl" />
          <div className="relative rounded-3xl overflow-hidden border border-slate-800 glow-border">
            <img
              src="https://images.unsplash.com/photo-1601132359864-c974e79890ac"
              alt="Futuristic Virtual AI Assistant interface"
              className="w-full h-[520px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex gap-3">
              <div className="flex-1 rounded-xl bg-slate-900/80 backdrop-blur border border-slate-700 p-3">
                <div className="flex items-center gap-2 text-xs text-slate-400"><Bot className="w-3.5 h-3.5 text-emerald-400" /> Live Agent</div>
                <div className="text-sm text-white mt-1">Hi! How can I help you today?</div>
              </div>
              <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-sky-600 p-3 px-4 flex items-center gap-2 text-xs font-medium text-white">
                <Zap className="w-3.5 h-3.5" /> 120ms
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
