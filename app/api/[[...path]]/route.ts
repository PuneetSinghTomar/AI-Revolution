import { v4 as uuidv4 } from 'uuid'
import { NextResponse } from 'next/server'
import { connectToMongo, seedIfEmpty, seedBlogIfEmpty, slugify } from '@/lib/db'
import { putObject, getObject, mimeFromExt } from '@/lib/storage'

function cors(res) {
  res.headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
  res.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  return res
}

export async function OPTIONS() {
  return cors(new NextResponse(null, { status: 200 }))
}

function requireAdmin(request) {
  const auth = request.headers.get('authorization') || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null
  if (!token || token !== process.env.ADMIN_TOKEN) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  return null
}

function clean(doc) {
  if (!doc) return doc
  const { _id, ...rest } = doc
  return rest
}

async function handleRoute(request, { params }) {
  const { path = [] } = params
  const route = `/${path.join('/')}`
  const method = request.method

  try {
    const db = await connectToMongo()
    await seedIfEmpty()
    await seedBlogIfEmpty()

    // Health
    if ((route === '/' || route === '/root') && method === 'GET') {
      return cors(NextResponse.json({ message: 'GrowMind AI API is alive', ok: true }))
    }

    // ------ PROJECTS ------
    if (route === '/projects' && method === 'GET') {
      const docs = await db.collection('projects').find({}).sort({ createdAt: -1 }).limit(200).toArray()
      return cors(NextResponse.json(docs.map(clean)))
    }

    if (route === '/projects' && method === 'POST') {
      const unauth = requireAdmin(request)
      if (unauth) return cors(unauth)
      const body = await request.json()
      if (!body.title || !body.description || !body.image) {
        return cors(NextResponse.json({ error: 'title, description, image required' }, { status: 400 }))
      }
      const now = new Date()
      const doc = {
        id: uuidv4(),
        title: body.title,
        shortDescription: body.shortDescription || '',
        description: body.description,
        category: body.category || 'General',
        tech: Array.isArray(body.tech) ? body.tech : [],
        tags: Array.isArray(body.tags) ? body.tags : [],
        year: body.year || '',
        image: body.image,
        gallery: Array.isArray(body.gallery) ? body.gallery : [],
        liveUrl: body.liveUrl || '',
        featured: !!body.featured,
        createdAt: now,
        updatedAt: now
      }
      await db.collection('projects').insertOne(doc)
      return cors(NextResponse.json(clean(doc)))
    }

    const projectMatch = route.match(/^\/projects\/([^/]+)$/)
    if (projectMatch) {
      const id = projectMatch[1]
      if (method === 'GET') {
        const doc = await db.collection('projects').findOne({ id })
        if (!doc) return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }))
        return cors(NextResponse.json(clean(doc)))
      }
      if (method === 'PUT') {
        const unauth = requireAdmin(request)
        if (unauth) return cors(unauth)
        const body = await request.json()
        const update = {
          ...(body.title !== undefined ? { title: body.title } : {}),
          ...(body.shortDescription !== undefined ? { shortDescription: body.shortDescription } : {}),
          ...(body.description !== undefined ? { description: body.description } : {}),
          ...(body.category !== undefined ? { category: body.category } : {}),
          ...(body.tech !== undefined ? { tech: Array.isArray(body.tech) ? body.tech : [] } : {}),
          ...(body.tags !== undefined ? { tags: Array.isArray(body.tags) ? body.tags : [] } : {}),
          ...(body.year !== undefined ? { year: body.year } : {}),
          ...(body.image !== undefined ? { image: body.image } : {}),
          ...(body.gallery !== undefined ? { gallery: Array.isArray(body.gallery) ? body.gallery : [] } : {}),
          ...(body.liveUrl !== undefined ? { liveUrl: body.liveUrl } : {}),
          ...(body.featured !== undefined ? { featured: !!body.featured } : {}),
          updatedAt: new Date()
        }
        const result = await db.collection('projects').findOneAndUpdate(
          { id },
          { $set: update },
          { returnDocument: 'after' }
        )
        const value = result?.value || result
        if (!value) return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }))
        return cors(NextResponse.json(clean(value)))
      }
      if (method === 'DELETE') {
        const unauth = requireAdmin(request)
        if (unauth) return cors(unauth)
        const r = await db.collection('projects').deleteOne({ id })
        return cors(NextResponse.json({ deleted: r.deletedCount }))
      }
    }

    // ------ CONTACT ------
    if (route === '/contact' && method === 'POST') {
      const body = await request.json()
      if (!body.name || !body.email || !body.message) {
        return cors(NextResponse.json({ error: 'name, email, message required' }, { status: 400 }))
      }
      const doc = {
        id: uuidv4(),
        name: body.name,
        email: body.email,
        subject: body.subject || '',
        message: body.message,
        createdAt: new Date()
      }
      await db.collection('messages').insertOne(doc)
      return cors(NextResponse.json({ ok: true, id: doc.id }))
    }

    // ------ ADMIN ------
    if (route === '/admin/login' && method === 'POST') {
      const body = await request.json()
      if (!body.password || body.password !== process.env.ADMIN_PASSWORD) {
        return cors(NextResponse.json({ error: 'Invalid password' }, { status: 401 }))
      }
      return cors(NextResponse.json({ token: process.env.ADMIN_TOKEN }))
    }

    if (route === '/admin/messages' && method === 'GET') {
      const unauth = requireAdmin(request)
      if (unauth) return cors(unauth)
      const docs = await db.collection('messages').find({}).sort({ createdAt: -1 }).limit(500).toArray()
      return cors(NextResponse.json(docs.map(clean)))
    }

    // ------ FILE UPLOAD (admin) ------
    if (route === '/upload' && method === 'POST') {
      const unauth = requireAdmin(request)
      if (unauth) return cors(unauth)
      const formData = await request.formData()
      const file = formData.get('file')
      if (!file || typeof file === 'string') {
        return cors(NextResponse.json({ error: 'file required' }, { status: 400 }))
      }
      if (file.size > 10 * 1024 * 1024) {
        return cors(NextResponse.json({ error: 'file too large (max 10MB)' }, { status: 400 }))
      }
      const ct = file.type || ''
      if (!ct.startsWith('image/')) {
        return cors(NextResponse.json({ error: 'only images allowed' }, { status: 400 }))
      }
      const ext = (file.name && file.name.includes('.')) ? file.name.split('.').pop().toLowerCase() : 'bin'
      const id = uuidv4()
      const prefix = process.env.APP_STORAGE_PREFIX || 'app'
      const storagePath = `${prefix}/uploads/${id}.${ext}`
      const ab = await file.arrayBuffer()
      const buf = Buffer.from(ab)
      const result = await putObject(storagePath, buf, ct || mimeFromExt(ext))
      await db.collection('files').insertOne({
        id,
        storage_path: result.path || storagePath,
        original_filename: file.name || `${id}.${ext}`,
        content_type: ct || mimeFromExt(ext),
        size: result.size || buf.length,
        is_deleted: false,
        created_at: new Date()
      })
      const url = `/api/files/${id}.${ext}`
      return cors(NextResponse.json({ id, url, size: buf.length, content_type: ct }))
    }

    // ------ FILE SERVE (public) ------
    const fileMatch = route.match(/^\/files\/([^/]+)$/)
    if (fileMatch && method === 'GET') {
      const filename = fileMatch[1]
      const id = filename.includes('.') ? filename.slice(0, filename.lastIndexOf('.')) : filename
      const record = await db.collection('files').findOne({ id, is_deleted: false })
      if (!record) {
        return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }))
      }
      const { buffer, contentType } = await getObject(record.storage_path)
      return new NextResponse(buffer, {
        status: 200,
        headers: {
          'Content-Type': record.content_type || contentType,
          'Cache-Control': 'public, max-age=31536000, immutable',
          'Access-Control-Allow-Origin': '*'
        }
      })
    }

    // ------ BLOG (public list) ------
    if (route === '/blog/posts' && method === 'GET') {
      const docs = await db.collection('blog_posts')
        .find({ published: true })
        .sort({ createdAt: -1 })
        .limit(200)
        .toArray()
      return cors(NextResponse.json(docs.map(clean)))
    }

    // ------ BLOG (admin list incl. drafts) ------
    if (route === '/admin/blog/posts' && method === 'GET') {
      const unauth = requireAdmin(request)
      if (unauth) return cors(unauth)
      const docs = await db.collection('blog_posts')
        .find({})
        .sort({ createdAt: -1 })
        .limit(500)
        .toArray()
      return cors(NextResponse.json(docs.map(clean)))
    }

    // ------ BLOG (public single by slug) ------
    const blogSlugMatch = route.match(/^\/blog\/posts\/([^/]+)$/)
    if (blogSlugMatch && method === 'GET') {
      const slug = blogSlugMatch[1]
      const doc = await db.collection('blog_posts').findOne({ slug, published: true })
      if (!doc) return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }))
      return cors(NextResponse.json(clean(doc)))
    }

    // ------ BLOG (admin create) ------
    if (route === '/blog/posts' && method === 'POST') {
      const unauth = requireAdmin(request)
      if (unauth) return cors(unauth)
      const body = await request.json()
      if (!body.title || !body.content) {
        return cors(NextResponse.json({ error: 'title and content required' }, { status: 400 }))
      }
      const baseSlug = body.slug ? slugify(body.slug) : slugify(body.title)
      // ensure uniqueness
      let slug = baseSlug
      let i = 1
      while (await db.collection('blog_posts').findOne({ slug })) {
        slug = `${baseSlug}-${i++}`
      }
      const now = new Date()
      const doc = {
        id: uuidv4(),
        title: body.title,
        slug,
        excerpt: body.excerpt || '',
        coverImage: body.coverImage || '',
        tags: Array.isArray(body.tags) ? body.tags : [],
        author: body.author || 'GrowMind AI',
        content: body.content,
        published: body.published !== false,
        createdAt: now,
        updatedAt: now
      }
      await db.collection('blog_posts').insertOne(doc)
      return cors(NextResponse.json(clean(doc)))
    }

    // ------ BLOG (admin update / delete by id) ------
    const blogIdMatch = route.match(/^\/blog\/posts\/id\/([^/]+)$/)
    if (blogIdMatch) {
      const id = blogIdMatch[1]
      if (method === 'PUT') {
        const unauth = requireAdmin(request)
        if (unauth) return cors(unauth)
        const body = await request.json()
        const update = {
          ...(body.title !== undefined ? { title: body.title } : {}),
          ...(body.excerpt !== undefined ? { excerpt: body.excerpt } : {}),
          ...(body.coverImage !== undefined ? { coverImage: body.coverImage } : {}),
          ...(body.tags !== undefined ? { tags: Array.isArray(body.tags) ? body.tags : [] } : {}),
          ...(body.author !== undefined ? { author: body.author } : {}),
          ...(body.content !== undefined ? { content: body.content } : {}),
          ...(body.published !== undefined ? { published: !!body.published } : {}),
          ...(body.slug !== undefined ? { slug: slugify(body.slug) } : {}),
          updatedAt: new Date()
        }
        const result = await db.collection('blog_posts').findOneAndUpdate(
          { id },
          { $set: update },
          { returnDocument: 'after' }
        )
        const value = result?.value || result
        if (!value) return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }))
        return cors(NextResponse.json(clean(value)))
      }
      if (method === 'DELETE') {
        const unauth = requireAdmin(request)
        if (unauth) return cors(unauth)
        const r = await db.collection('blog_posts').deleteOne({ id })
        return cors(NextResponse.json({ deleted: r.deletedCount }))
      }
    }

    return cors(NextResponse.json({ error: `Route ${route} not found` }, { status: 404 }))
  } catch (err) {
    console.error('API Error:', err)
    return cors(NextResponse.json({ error: 'Internal server error' }, { status: 500 }))
  }
}

export const GET = handleRoute
export const POST = handleRoute
export const PUT = handleRoute
export const DELETE = handleRoute
export const PATCH = handleRoute
