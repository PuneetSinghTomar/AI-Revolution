'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { Send, Loader2 } from 'lucide-react'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill name, email and message')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed')
      toast.success('Message sent! We will reply within 24h.')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-5">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-slate-300">Your name</label>
          <Input
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            className="mt-1 bg-slate-950 border-slate-700"
            placeholder="Jane Doe"
          />
        </div>
        <div>
          <label className="text-sm text-slate-300">Email</label>
          <Input
            type="email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            className="mt-1 bg-slate-950 border-slate-700"
            placeholder="jane@company.com"
          />
        </div>
      </div>
      <div>
        <label className="text-sm text-slate-300">Subject</label>
        <Input
          value={form.subject}
          onChange={e => setForm({ ...form, subject: e.target.value })}
          className="mt-1 bg-slate-950 border-slate-700"
          placeholder="AI chatbot for our support team"
        />
      </div>
      <div>
        <label className="text-sm text-slate-300">Project details</label>
        <Textarea
          value={form.message}
          onChange={e => setForm({ ...form, message: e.target.value })}
          rows={6}
          className="mt-1 bg-slate-950 border-slate-700"
          placeholder="Tell us about your goals, users and current stack..."
        />
      </div>
      <Button
        type="submit"
        disabled={loading}
        className="bg-gradient-to-r from-emerald-500 to-sky-600 text-white border-0 h-11 px-6"
      >
        {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Send className="w-4 h-4 mr-2" />}
        {loading ? 'Sending...' : 'Send message'}
      </Button>
    </form>
  )
}
