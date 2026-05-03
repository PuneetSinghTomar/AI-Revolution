'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' }
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'bg-slate-950/80 backdrop-blur-xl border-b border-slate-800' : 'bg-transparent'
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500 blur-lg opacity-50 group-hover:opacity-80 transition-opacity" />
              <div className="relative w-10 h-10 rounded-lg bg-[#f5f0e2] flex items-center justify-center overflow-hidden border border-slate-700">
                <img
                  src="https://customer-assets.emergentagent.com/job_ai-gigs-marketplace/artifacts/h8rkypuf_image.png"
                  alt="GrowMind AI logo"
                  className="w-9 h-9 object-contain"
                />
              </div>
            </div>
            <span className="text-lg font-bold tracking-tight">
              Grow<span className="text-emerald-400">Mind</span> <span className="text-sky-400">AI</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-md transition-colors',
                  pathname === l.href
                    ? 'text-white bg-slate-800'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                )}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/contact" className="ml-3">
              <Button size="sm" className="bg-gradient-to-r from-emerald-500 to-sky-600 hover:from-sky-600 hover:to-violet-600 text-white border-0">
                Hire GrowMind AI
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-slate-200"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t border-slate-800 pb-4 pt-2">
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'block px-4 py-2 text-sm font-medium rounded-md',
                  pathname === l.href ? 'text-white bg-slate-800' : 'text-slate-300'
                )}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="block px-4 mt-2">
              <Button size="sm" className="w-full bg-gradient-to-r from-emerald-500 to-sky-600 text-white border-0">
                Hire GrowMind AI
              </Button>
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
