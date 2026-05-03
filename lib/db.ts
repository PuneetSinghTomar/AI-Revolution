import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'

let dbPromise

export async function connectToMongo() {
  if (!dbPromise) {
    dbPromise = (async () => {
      const client = new MongoClient(process.env.MONGO_URL)
      await client.connect()
      return client.db(process.env.DB_NAME)
    })().catch(err => {
      dbPromise = null
      throw err
    })
  }
  return dbPromise
}

const SEED_PROJECTS = [
  {
    title: 'AuraBot — Customer Support AI',
    slug: 'aurabot-customer-support',
    description:
      'A production chatbot that resolves 78% of tickets automatically with a GPT-4o backbone, RAG on 12k docs, live-agent handoff and multi-channel support (web, WhatsApp, Slack).',
    shortDescription: 'AI-first customer support bot handling 12M+ messages across channels.',
    category: 'Chatbot',
    tech: ['Next.js', 'OpenAI GPT-4o', 'Pinecone', 'MongoDB', 'LangChain'],
    image: 'https://images.unsplash.com/photo-1651130535340-e02c63a43a0a',
    liveUrl: 'https://example.com/aurabot',
    featured: true
  },
  {
    title: 'VoxAgent — Voice AI Receptionist',
    slug: 'voxagent-voice-ai',
    description:
      'Real-time voice assistant answering inbound calls for clinics — books appointments, verifies insurance and syncs with CRM. 120ms latency end-to-end.',
    shortDescription: '24/7 AI receptionist with sub-200ms latency for phone calls.',
    category: 'Voice Assistant',
    tech: ['ElevenLabs', 'Deepgram', 'Twilio', 'Claude Sonnet', 'FastAPI'],
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
    liveUrl: 'https://example.com/voxagent',
    featured: true
  },
  {
    title: 'InsightPilot — AI Analytics Agent',
    slug: 'insightpilot-analytics',
    description:
      'An agentic analytics copilot that writes SQL, builds dashboards and explains KPIs in plain English. Trained on company schema with RAG + tool-use.',
    shortDescription: 'Chat with your data. Autonomous BI agent that writes SQL & charts.',
    category: 'Analytics AI',
    tech: ['LangGraph', 'Claude 3.5', 'Postgres', 'Recharts', 'Next.js'],
    image: 'https://images.unsplash.com/photo-1660020619062-70b16c44bf0f',
    liveUrl: 'https://example.com/insightpilot',
    featured: true
  },
  {
    title: 'FlowForge — Workflow Automation AI',
    slug: 'flowforge-automation',
    description:
      'A no-code platform that lets operations teams describe workflows in natural language and automatically builds multi-step AI agents to execute them.',
    shortDescription: 'Describe a workflow in English, get a deployable AI agent.',
    category: 'Automation',
    tech: ['OpenAI', 'Temporal', 'Next.js', 'MongoDB', 'Zapier API'],
    image: 'https://images.unsplash.com/photo-1655720828018-edd2daec9349',
    liveUrl: 'https://example.com/flowforge',
    featured: false
  },
  {
    title: 'CodeCompanion — Developer AI',
    slug: 'codecompanion-dev',
    description:
      'A VSCode-integrated AI pair programmer that understands an entire monorepo, proposes PRs, writes tests and runs code reviews automatically.',
    shortDescription: 'Your always-on AI pair programmer. Writes PRs. Runs reviews.',
    category: 'Developer Tool',
    tech: ['TypeScript', 'Claude 3.5 Sonnet', 'Tree-sitter', 'VSCode API'],
    image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b',
    liveUrl: 'https://example.com/codecompanion',
    featured: false
  },
  {
    title: 'Lumen — AI Knowledge Assistant',
    slug: 'lumen-knowledge',
    description:
      'An internal AI assistant that ingests company docs, Slack messages and Notion pages to answer any employee question with citations in seconds.',
    shortDescription: 'Company-wide AI brain. Citations. Permissions. Blazing fast.',
    category: 'Knowledge AI',
    tech: ['Gemini 2.5', 'Weaviate', 'Slack API', 'Notion API', 'Next.js'],
    image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b',
    liveUrl: 'https://example.com/lumen',
    featured: false
  }
]

export async function seedIfEmpty() {
  const database = await connectToMongo()
  const count = await database.collection('projects').countDocuments()
  if (count === 0) {
    const now = new Date()
    const docs = SEED_PROJECTS.map(p => ({
      id: uuidv4(),
      ...p,
      createdAt: now,
      updatedAt: now
    }))
    await database.collection('projects').insertMany(docs)
  }
}

export async function getProjects() {
  await seedIfEmpty()
  const database = await connectToMongo()
  const projects = await database
    .collection('projects')
    .find({})
    .sort({ createdAt: -1 })
    .limit(200)
    .toArray()
  return projects.map(({ _id, ...rest }) => rest)
}

export async function getProjectById(id) {
  await seedIfEmpty()
  const database = await connectToMongo()
  const p = await database.collection('projects').findOne({ id })
  if (!p) return null
  const { _id, ...rest } = p
  return rest
}
