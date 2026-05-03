import Link from 'next/link'
import { Sparkles, Github, Twitter, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#f5f0e2] flex items-center justify-center overflow-hidden border border-slate-700">
                <img
                  src="https://customer-assets.emergentagent.com/job_ai-gigs-marketplace/artifacts/h8rkypuf_image.png"
                  alt="GrowMind AI logo"
                  className="w-9 h-9 object-contain"
                />
              </div>
              <span className="text-lg font-bold">Grow<span className="text-emerald-400">Mind</span> <span className="text-sky-400">AI</span></span>
            </div>
            <p className="text-slate-400 text-sm max-w-md">
              Smart growth, simplified. Your AI-powered partner that thinks, strategizes, and grows
              your business &mdash; so you can focus on what matters most.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Navigate</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/" className="hover:text-emerald-400">Home</Link></li>
              <li><Link href="/about" className="hover:text-emerald-400">About</Link></li>
              <li><Link href="/services" className="hover:text-emerald-400">Services</Link></li>
              <li><Link href="/projects" className="hover:text-emerald-400">Projects</Link></li>
              <li><Link href="/blog" className="hover:text-emerald-400">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-emerald-400">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Connect</h4>
            <div className="flex gap-3">
              <a href="#" aria-label="GitHub" className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400"><Github className="w-4 h-4" /></a>
              <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400"><Twitter className="w-4 h-4" /></a>
              <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400"><Linkedin className="w-4 h-4" /></a>
              <a href="mailto:tomarpuneet79@gmail.com" aria-label="Email" className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400"><Mail className="w-4 h-4" /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} GrowMind AI. All rights reserved.</p>
          <Link href="/admin" className="text-xs text-slate-600 hover:text-slate-400">Admin</Link>
        </div>
      </div>
    </footer>
  )
}
