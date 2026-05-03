'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { toast } from 'sonner'
import { Plus, Pencil, Trash2, LogOut, Loader2, Shield, Mail, Upload, X, ImagePlus } from 'lucide-react'

function emptyForm() {
  return {
    title: '',
    shortDescription: '',
    description: '',
    category: '',
    tech: '',
    tags: '',
    year: String(new Date().getFullYear()),
    image: '',
    gallery: [],
    liveUrl: '',
    featured: false
  }
}

function emptyBlogForm() {
  return {
    title: '',
    excerpt: '',
    coverImage: '',
    tags: '',
    author: 'GrowMind AI',
    content: '',
    published: true
  }
}

export default function AdminPage() {
  const [token, setToken] = useState(null)
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [projects, setProjects] = useState([])
  const [messages, setMessages] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm())
  const [posts, setPosts] = useState([])
  const [editingPost, setEditingPost] = useState(null)
  const [postForm, setPostForm] = useState(emptyBlogForm())
  const mainFileRef = useRef(null)
  const galleryFileRef = useRef(null)
  const blogCoverRef = useRef(null)

  useEffect(() => {
    const t = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : null
    if (t) setToken(t)
  }, [])

  useEffect(() => {
    if (token) {
      loadProjects()
      loadMessages()
      loadPosts()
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
        Authorization: `Bearer ${token}`
      }
    })
    if (res.status === 401) {
      logout()
      throw new Error('Session expired')
    }
    return res
  }

  async function authedJson(url, opts = {}) {
    return authed(url, {
      ...opts,
      headers: { ...(opts.headers || {}), 'Content-Type': 'application/json' }
    })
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

  async function loadPosts() {
    try {
      const res = await authed('/api/admin/blog/posts')
      const data = await res.json()
      setPosts(data || [])
    } catch (e) { /* ignore */ }
  }

  async function uploadBlogCover(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const result = await uploadFile(file)
      setPostForm(f => ({ ...f, coverImage: result.url }))
      toast.success('Cover image uploaded')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setUploading(false)
      if (blogCoverRef.current) blogCoverRef.current.value = ''
    }
  }

  function startEditPost(p) {
    setEditingPost(p.id)
    setPostForm({
      title: p.title || '',
      excerpt: p.excerpt || '',
      coverImage: p.coverImage || '',
      tags: (p.tags || []).join(', '),
      author: p.author || 'GrowMind AI',
      content: p.content || '',
      published: p.published !== false
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelEditPost() {
    setEditingPost(null)
    setPostForm(emptyBlogForm())
  }

  async function savePost(e) {
    e.preventDefault()
    if (!postForm.title || !postForm.content) {
      toast.error('Title and content are required')
      return
    }
    setLoading(true)
    const body = {
      ...postForm,
      tags: postForm.tags.split(',').map(t => t.trim()).filter(Boolean)
    }
    try {
      const url = editingPost ? `/api/blog/posts/id/${editingPost}` : '/api/blog/posts'
      const method = editingPost ? 'PUT' : 'POST'
      const res = await authedJson(url, { method, body: JSON.stringify(body) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed')
      toast.success(editingPost ? 'Post updated' : 'Post published')
      setPostForm(emptyBlogForm())
      setEditingPost(null)
      loadPosts()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function deletePost(id) {
    if (!confirm('Delete this post?')) return
    try {
      const res = await authed(`/api/blog/posts/id/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed')
      toast.success('Deleted')
      loadPosts()
    } catch (e) {
      toast.error(e.message)
    }
  }

  async function uploadFile(file) {
    const fd = new FormData()
    fd.append('file', file)
    const res = await authed('/api/upload', { method: 'POST', body: fd })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Upload failed')
    return data
  }

  async function handleMainFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const result = await uploadFile(file)
      setForm(f => ({ ...f, image: result.url }))
      toast.success('Image uploaded')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setUploading(false)
      if (mainFileRef.current) mainFileRef.current.value = ''
    }
  }

  async function handleGalleryFiles(e) {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return
    setUploading(true)
    try {
      const uploaded = []
      for (const file of files) {
        const r = await uploadFile(file)
        uploaded.push({ id: r.id, url: r.url })
      }
      setForm(f => ({ ...f, gallery: [...(f.gallery || []), ...uploaded] }))
      toast.success(`${uploaded.length} image(s) added to gallery`)
    } catch (err) {
      toast.error(err.message)
    } finally {
      setUploading(false)
      if (galleryFileRef.current) galleryFileRef.current.value = ''
    }
  }

  function removeGalleryItem(idx) {
    setForm(f => ({ ...f, gallery: f.gallery.filter((_, i) => i !== idx) }))
  }

  function startEdit(p) {
    setEditing(p.id)
    setForm({
      title: p.title || '',
      shortDescription: p.shortDescription || '',
      description: p.description || '',
      category: p.category || '',
      tech: (p.tech || []).join(', '),
      tags: (p.tags || []).join(', '),
      year: p.year || '',
      image: p.image || '',
      gallery: Array.isArray(p.gallery) ? p.gallery : [],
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
      toast.error('Title, description and main image are required')
      return
    }
    setLoading(true)
    const body = {
      ...form,
      tech: form.tech.split(',').map(t => t.trim()).filter(Boolean),
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean)
    }
    try {
      const url = editing ? `/api/projects/${editing}` : '/api/projects'
      const method = editing ? 'PUT' : 'POST'
      const res = await authedJson(url, { method, body: JSON.stringify(body) })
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
          <TabsTrigger value="blog">Blog ({posts.length})</TabsTrigger>
          <TabsTrigger value="messages">Messages ({messages.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-8">
            <form onSubmit={saveProject} className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4 h-fit">
              <h2 className="text-xl font-bold flex items-center gap-2">
                {editing ? <><Pencil className="w-4 h-4" /> Edit project</> : <><Plus className="w-4 h-4" /> New project</>}
              </h2>

              <Input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="bg-slate-950 border-slate-700" />

              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="Category (e.g. Chatbot)" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="bg-slate-950 border-slate-700" />
                <Input placeholder="Year (e.g. 2025)" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} className="bg-slate-950 border-slate-700" />
              </div>

              <Input placeholder="Short description (1-liner)" value={form.shortDescription} onChange={e => setForm({ ...form, shortDescription: e.target.value })} className="bg-slate-950 border-slate-700" />
              <Textarea placeholder="Full description" rows={5} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="bg-slate-950 border-slate-700" />
              <Input placeholder="Tech stack (comma separated, e.g. React, Node.js)" value={form.tech} onChange={e => setForm({ ...form, tech: e.target.value })} className="bg-slate-950 border-slate-700" />
              <Input placeholder="Tags (comma separated, e.g. ai, growth, automation)" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} className="bg-slate-950 border-slate-700" />

              {/* Main image */}
              <div className="space-y-2">
                <label className="text-sm text-slate-300 font-medium">Main image (cover)</label>
                <Input
                  placeholder="Paste image URL  OR  use upload below"
                  value={form.image}
                  onChange={e => setForm({ ...form, image: e.target.value })}
                  className="bg-slate-950 border-slate-700"
                />
                <div className="flex items-center gap-3">
                  <input ref={mainFileRef} type="file" accept="image/*" onChange={handleMainFile} className="hidden" />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => mainFileRef.current?.click()}
                    disabled={uploading}
                    className="border-slate-700 bg-slate-900/40 hover:bg-slate-800 text-slate-200"
                  >
                    {uploading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Upload className="w-4 h-4 mr-2" />}
                    Upload image
                  </Button>
                  {form.image && (
                    <img src={form.image} alt="preview" className="w-12 h-12 rounded object-cover border border-slate-700" />
                  )}
                </div>
              </div>

              {/* Gallery */}
              <div className="space-y-2">
                <label className="text-sm text-slate-300 font-medium">Gallery (additional screenshots)</label>
                <div className="flex flex-wrap gap-2 min-h-[40px]">
                  {(form.gallery || []).map((g, i) => (
                    <div key={i} className="relative group">
                      <img src={g.url} alt={`gallery ${i}`} className="w-16 h-16 rounded object-cover border border-slate-700" />
                      <button
                        type="button"
                        onClick={() => removeGalleryItem(i)}
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
                <input ref={galleryFileRef} type="file" accept="image/*" multiple onChange={handleGalleryFiles} className="hidden" />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => galleryFileRef.current?.click()}
                  disabled={uploading}
                  className="border-slate-700 bg-slate-900/40 hover:bg-slate-800 text-slate-200"
                >
                  {uploading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <ImagePlus className="w-4 h-4 mr-2" />}
                  Add gallery images
                </Button>
              </div>

              <Input placeholder="Live URL (optional)" value={form.liveUrl} onChange={e => setForm({ ...form, liveUrl: e.target.value })} className="bg-slate-950 border-slate-700" />

              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input type="checkbox" checked={form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} />
                Featured on homepage
              </label>

              <div className="flex gap-2">
                <Button type="submit" disabled={loading || uploading} className="bg-gradient-to-r from-emerald-500 to-sky-600 text-white border-0 flex-1">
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
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {p.year && <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">{p.year}</span>}
                        {(p.tags || []).slice(0, 3).map(t => (
                          <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-900/40 text-emerald-300">{t}</span>
                        ))}
                        {Array.isArray(p.gallery) && p.gallery.length > 0 && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-900/40 text-sky-300">{p.gallery.length} gallery</span>
                        )}
                      </div>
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

        <TabsContent value="blog" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-8">
            <form onSubmit={savePost} className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4 h-fit">
              <h2 className="text-xl font-bold flex items-center gap-2">
                {editingPost ? <><Pencil className="w-4 h-4" /> Edit post</> : <><Plus className="w-4 h-4" /> New blog post</>}
              </h2>
              <Input placeholder="Title" value={postForm.title} onChange={e => setPostForm({ ...postForm, title: e.target.value })} className="bg-slate-950 border-slate-700" />
              <Textarea placeholder="Excerpt (1-2 sentences shown on blog list)" rows={2} value={postForm.excerpt} onChange={e => setPostForm({ ...postForm, excerpt: e.target.value })} className="bg-slate-950 border-slate-700" />
              <Input placeholder="Author (defaults to GrowMind AI)" value={postForm.author} onChange={e => setPostForm({ ...postForm, author: e.target.value })} className="bg-slate-950 border-slate-700" />
              <Input placeholder="Tags (comma separated, e.g. ai, growth)" value={postForm.tags} onChange={e => setPostForm({ ...postForm, tags: e.target.value })} className="bg-slate-950 border-slate-700" />
              <div className="space-y-2">
                <label className="text-sm text-slate-300 font-medium">Cover image</label>
                <Input
                  placeholder="Paste image URL  OR  use upload below"
                  value={postForm.coverImage}
                  onChange={e => setPostForm({ ...postForm, coverImage: e.target.value })}
                  className="bg-slate-950 border-slate-700"
                />
                <div className="flex items-center gap-3">
                  <input ref={blogCoverRef} type="file" accept="image/*" onChange={uploadBlogCover} className="hidden" />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => blogCoverRef.current?.click()}
                    disabled={uploading}
                    className="border-slate-700 bg-slate-900/40 hover:bg-slate-800 text-slate-200"
                  >
                    {uploading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Upload className="w-4 h-4 mr-2" />}
                    Upload cover
                  </Button>
                  {postForm.coverImage && (
                    <img src={postForm.coverImage} alt="preview" className="w-12 h-12 rounded object-cover border border-slate-700" />
                  )}
                </div>
              </div>
              <div>
                <label className="text-sm text-slate-300 font-medium">Content (Markdown supported)</label>
                <Textarea
                  placeholder={'## Section heading\n\nWrite your post in **Markdown**.\n\n- bullet 1\n- bullet 2\n\n> Quote block.\n\n[Links](https://example.com) work too.'}
                  rows={14}
                  value={postForm.content}
                  onChange={e => setPostForm({ ...postForm, content: e.target.value })}
                  className="mt-1 bg-slate-950 border-slate-700 font-mono text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input type="checkbox" checked={postForm.published} onChange={e => setPostForm({ ...postForm, published: e.target.checked })} />
                Published (visible to public)
              </label>
              <div className="flex gap-2">
                <Button type="submit" disabled={loading || uploading} className="bg-gradient-to-r from-emerald-500 to-sky-600 text-white border-0 flex-1">
                  {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                  {editingPost ? 'Update post' : 'Publish post'}
                </Button>
                {editingPost && (
                  <Button type="button" variant="outline" onClick={cancelEditPost} className="border-slate-700">Cancel</Button>
                )}
              </div>
            </form>

            <div className="space-y-3">
              {posts.length === 0 && (
                <div className="text-center py-16 text-slate-500">No posts yet. Write your first one!</div>
              )}
              {posts.map(p => (
                <Card key={p.id} className="p-4 bg-slate-900/50 border-slate-800">
                  <div className="flex gap-4">
                    {p.coverImage ? (
                      <img src={p.coverImage} alt={p.title} className="w-24 h-24 rounded-lg object-cover shrink-0" />
                    ) : (
                      <div className="w-24 h-24 rounded-lg bg-slate-800 shrink-0 flex items-center justify-center text-slate-600 text-xs">No cover</div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-white truncate">{p.title}</h3>
                        {p.published ? (
                          <span className="text-[10px] uppercase px-2 py-0.5 rounded bg-emerald-900/40 text-emerald-300 shrink-0">Live</span>
                        ) : (
                          <span className="text-[10px] uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-400 shrink-0">Draft</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{p.excerpt}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {(p.tags || []).slice(0, 3).map(t => (
                          <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-900/40 text-emerald-300">#{t}</span>
                        ))}
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" variant="outline" onClick={() => startEditPost(p)} className="h-7 border-slate-700 bg-slate-900/40 hover:bg-slate-800">
                          <Pencil className="w-3 h-3 mr-1" /> Edit
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => deletePost(p.id)} className="h-7 border-red-900 bg-red-950/40 text-red-300 hover:bg-red-950">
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
