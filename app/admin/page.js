'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { toast } from 'sonner'
import { Plus, Pencil, Trash2, LogOut, Loader2, Shield, Mail } from 'lucide-react'

export default function AdminPage() {
  const [token, setToken] = useState(null)
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [projects, setProjects] = useState([])
  const [messages, setMessages] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm())

  function emptyForm() {
    return { title: '', shortDescription: '', description: '', category: '', tech: '', image: '', liveUrl: '', featured: false }
  }

  useEffect(() => {
    const t = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : null
    if (t) setToken(t)
  }, [])

  useEffect(() => {
    if (token) {
      loadProjects()
      loadMessages()
    }
  }, [token])

  async function login(e) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Invalid')
      localStorage.setItem('admin_token', data.token)
      setToken(data.token)
      toast.success('Welcome back, admin')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    localStorage.removeItem('admin_token')
    setToken(null)
    setProjects([])
    setMessages([])
  }

  async function authed(url, opts = {}) {
    const res = await fetch(url, {
      ...opts,
      headers: {
        ...(opts.headers || {}),
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    })
    if (res.status === 401) {
      logout()
      throw new Error('Session expired')
    }
    return res
  }

  async function loadProjects() {
    const res = await fetch('/api/projects')
    const data = await res.json()
    setProjects(data || [])
  }

  async function loadMessages() {
    try {
      const res = await authed('/api/admin/messages')
      const data = await res.json()
      setMessages(data || [])
    } catch (e) { /* ignore */ }
  }

  function startEdit(p) {
    setEditing(p.id)
    setForm({
      title: p.title || '',
      shortDescription: p.shortDescription || '',
      description: p.description || '',
      category: p.category || '',
      tech: (p.tech || []).join(', '),
      image: p.image || '',
      liveUrl: p.liveUrl || '',
      featured: !!p.featured
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelEdit() {
    setEditing(null)
    setForm(emptyForm())
  }

  async function saveProject(e) {
    e.preventDefault()
    if (!form.title || !form.description || !form.image) {
      toast.error('Title, description and image are required')
      return
    }
    setLoading(true)
    const body = {
      ...form,
      tech: form.tech.split(',').map(t => t.trim()).filter(Boolean)
    }
    try {
      const url = editing ? `/api/projects/${editing}` : '/api/projects'
      const method = editing ? 'PUT' : 'POST'
      const res = await authed(url, { method, body: JSON.stringify(body) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed')
      toast.success(editing ? 'Project updated' : 'Project created')
      setForm(emptyForm())
      setEditing(null)
      loadProjects()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function deleteProject(id) {
    if (!confirm('Delete this project?')) return
    try {
      const res = await authed(`/api/projects/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed')
      toast.success('Deleted')
      loadProjects()
    } catch (e) {
      toast.error(e.message)
    }
  }

  if (!token) {
    return (
      <div className="pt-32 pb-24 max-w-md mx-auto px-4">
        <div className="text-center mb-8">
          <div className="inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-sky-600 mb-4">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl font-bold">Admin Login</h1>
          <p className="text-slate-400 mt-2 text-sm">Enter your admin password to manage projects.</p>
        </div>
        <form onSubmit={login} className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div>
            <label className="text-sm text-slate-300">Password</label>
            <Input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="mt-1 bg-slate-950 border-slate-700"
              placeholder="••••••••"
              autoFocus
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-emerald-500 to-sky-600 text-white border-0">
            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
            Sign in
          </Button>
        </form>
      </div>
    )
  }

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-bold">Admin Dashboard</h1>
          <p className="text-slate-400 mt-1">Manage projects and view contact messages.</p>
        </div>
        <Button onClick={logout} variant="outline" className="border-slate-700 bg-slate-900/40 hover:bg-slate-800">
          <LogOut className="w-4 h-4 mr-2" /> Logout
        </Button>
      </div>

      <Tabs defaultValue="projects" className="w-full">
        <TabsList className="bg-slate-900 border border-slate-800">
          <TabsTrigger value="projects">Projects ({projects.length})</TabsTrigger>
          <TabsTrigger value="messages">Messages ({messages.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-8">
            <form onSubmit={saveProject} className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4 h-fit">
              <h2 className="text-xl font-bold flex items-center gap-2">
                {editing ? <><Pencil className="w-4 h-4" /> Edit project</> : <><Plus className="w-4 h-4" /> New project</>}
              </h2>
              <Input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="bg-slate-950 border-slate-700" />
              <Input placeholder="Category (e.g. Chatbot)" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="bg-slate-950 border-slate-700" />
              <Input placeholder="Short description (1-liner)" value={form.shortDescription} onChange={e => setForm({ ...form, shortDescription: e.target.value })} className="bg-slate-950 border-slate-700" />
              <Textarea placeholder="Full description" rows={5} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="bg-slate-950 border-slate-700" />
              <Input placeholder="Tech stack (comma separated)" value={form.tech} onChange={e => setForm({ ...form, tech: e.target.value })} className="bg-slate-950 border-slate-700" />
              <Input placeholder="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} className="bg-slate-950 border-slate-700" />
              <Input placeholder="Live URL (optional)" value={form.liveUrl} onChange={e => setForm({ ...form, liveUrl: e.target.value })} className="bg-slate-950 border-slate-700" />
              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input type="checkbox" checked={form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} />
                Featured on homepage
              </label>
              <div className="flex gap-2">
                <Button type="submit" disabled={loading} className="bg-gradient-to-r from-emerald-500 to-sky-600 text-white border-0 flex-1">
                  {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                  {editing ? 'Update project' : 'Create project'}
                </Button>
                {editing && (
                  <Button type="button" variant="outline" onClick={cancelEdit} className="border-slate-700">Cancel</Button>
                )}
              </div>
            </form>

            <div className="space-y-3">
              {projects.map(p => (
                <Card key={p.id} className="p-4 bg-slate-900/50 border-slate-800">
                  <div className="flex gap-4">
                    <img src={p.image} alt={p.title} className="w-24 h-24 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-white truncate">{p.title}</h3>
                        <span className="text-[10px] uppercase px-2 py-0.5 rounded bg-slate-800 text-emerald-300 shrink-0">{p.category}</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{p.shortDescription || p.description}</p>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" variant="outline" onClick={() => startEdit(p)} className="h-7 border-slate-700 bg-slate-900/40 hover:bg-slate-800">
                          <Pencil className="w-3 h-3 mr-1" /> Edit
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => deleteProject(p.id)} className="h-7 border-red-900 bg-red-950/40 text-red-300 hover:bg-red-950">
                          <Trash2 className="w-3 h-3 mr-1" /> Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="messages" className="mt-6">
          <div className="space-y-3">
            {messages.length === 0 && (
              <div className="text-center py-16 text-slate-500">
                <Mail className="w-10 h-10 mx-auto mb-3 opacity-50" />
                No messages yet.
              </div>
            )}
            {messages.map(m => (
              <Card key={m.id} className="p-5 bg-slate-900/50 border-slate-800">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="font-semibold text-white">{m.name} <span className="text-slate-500 text-sm font-normal">&middot; {m.email}</span></h4>
                    {m.subject && <p className="text-sm text-emerald-400 mt-1">{m.subject}</p>}
                    <p className="mt-2 text-slate-300 whitespace-pre-line">{m.message}</p>
                  </div>
                  <span className="text-xs text-slate-500 shrink-0">{new Date(m.createdAt).toLocaleString()}</span>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
