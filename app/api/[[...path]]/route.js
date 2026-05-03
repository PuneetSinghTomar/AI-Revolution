import { v4 as uuidv4 } from 'uuid'
import { NextResponse } from 'next/server'
import { connectToMongo, seedIfEmpty } from '@/lib/db'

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

    // Health
    if ((route === '/' || route === '/root') && method === 'GET') {
      return cors(NextResponse.json({ message: 'GrowMind AI API is alive', ok: true }))
    }

    // ------ PROJECTS ------
    if (route === '/projects' && method === 'GET') {
      const docs = await db.collection('projects').find({}).sort({ createdAt: -1 }).toArray()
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
        image: body.image,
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
          ...(body.image !== undefined ? { image: body.image } : {}),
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
