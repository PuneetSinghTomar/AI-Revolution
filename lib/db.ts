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

// ---------------- BLOG ----------------

const SEED_POSTS = [
  {
    title: 'Why every business needs a Virtual AI Assistant in 2025',
    slug: 'virtual-ai-assistant-2025',
    excerpt: 'AI assistants are no longer a luxury. Here is why investing in a Virtual AI Assistant is the single highest-ROI move for SMBs this year.',
    coverImage: 'https://images.unsplash.com/photo-1655393001768-d946c97d6fd1',
    tags: ['ai', 'business-growth', 'automation'],
    author: 'GrowMind AI',
    content: `## The shift in 2025\n\nAI has moved from a flashy demo to a production-grade workforce. Tools like GPT-5, Claude 3.5 and Gemini 2.5 power Virtual AI Assistants that handle real customer conversations, automate workflows and even draft growth strategies.\n\n## What a Virtual AI Assistant actually does\n\n- Answers customer questions 24/7 with company-specific context\n- Books appointments, qualifies leads and routes them to humans\n- Drafts marketing copy, social posts and emails on-brand\n- Pulls real-time analytics from your dashboards\n- Automates repetitive ops tasks (refunds, status updates, reports)\n\n## ROI snapshot\n\nMost businesses see **3x faster response times** and **40% lower support cost** within 60 days of deployment.\n\n## Where to start\n\n1. List your most repetitive 5 workflows\n2. Pick the one with the highest volume\n3. Build a focused AI assistant for that single workflow\n4. Measure, iterate, expand\n\n> The companies that win in the next 5 years are the ones that turn every workflow into an AI-augmented one.`,
    published: true
  },
  {
    title: 'Chatbots vs Virtual AI Assistants: what is the difference?',
    slug: 'chatbots-vs-virtual-ai-assistants',
    excerpt: 'A 4-minute read on why old-school chatbots are dead and what replaced them. Includes a buying checklist.',
    coverImage: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b',
    tags: ['ai', 'chatbots', 'comparison'],
    author: 'GrowMind AI',
    content: `## TL;DR\n\nChatbots follow scripts. Virtual AI Assistants think.\n\n## Old-school chatbots\n\nRule-based chatbots route users through pre-built decision trees. They break the moment a user asks something unscripted.\n\n## Modern Virtual AI Assistants\n\nPowered by Large Language Models with retrieval-augmented generation (RAG), these:\n\n- Understand intent in natural language\n- Pull live data from your systems\n- Take actions (book, refund, escalate)\n- Learn from feedback over time\n\n## Buying checklist\n\n- [ ] Understands at least 3 languages\n- [ ] Integrates with your CRM and helpdesk\n- [ ] Has a human-handoff fallback\n- [ ] Provides analytics and conversation logs\n- [ ] Can be retrained on your docs\n\nIf an AI vendor cannot tick these five boxes, you are buying a 2018 chatbot dressed up.`,
    published: true
  },
  {
    title: '5 AI workflows we automate in week one',
    slug: '5-ai-workflows-week-one',
    excerpt: 'A peek behind the curtain at the top automations we deploy for new GrowMind AI clients in their first sprint.',
    coverImage: 'https://images.unsplash.com/photo-1655720828018-edd2daec9349',
    tags: ['automation', 'workflows', 'case-study'],
    author: 'GrowMind AI',
    content: `## Sprint 1 deliverables\n\nEvery new client gets these five wins in week one:\n\n### 1. Inbox triage agent\n\nReads incoming support emails, classifies urgency, drafts a reply and only loops in a human when needed.\n\n### 2. Lead enrichment\n\nNew form submissions get auto-enriched with LinkedIn data, scored, and pushed into the right CRM stage.\n\n### 3. Daily KPI digest\n\nA Slack message every morning with last-day metrics, anomalies flagged, and one-line plain-English commentary.\n\n### 4. Knowledge-base bot\n\nA Slack and web bot that answers any internal question by citing the right doc.\n\n### 5. Meeting summarizer\n\nDrops a short, action-oriented summary of every Zoom call into the right team channel automatically.\n\n## Outcomes\n\nClients save **8-12 hours per team member per week** in the first month.`,
    published: true
  }
]

export async function seedBlogIfEmpty() {
  const database = await connectToMongo()
  const count = await database.collection('blog_posts').countDocuments()
  if (count === 0) {
    const now = new Date()
    const docs = SEED_POSTS.map(p => ({
      id: uuidv4(),
      ...p,
      createdAt: now,
      updatedAt: now
    }))
    await database.collection('blog_posts').insertMany(docs)
  }
}

export async function getBlogPosts(includeUnpublished = false) {
  await seedBlogIfEmpty()
  const database = await connectToMongo()
  const filter = includeUnpublished ? {} : { published: true }
  const docs = await database
    .collection('blog_posts')
    .find(filter)
    .sort({ createdAt: -1 })
    .limit(200)
    .toArray()
  return docs.map(({ _id, ...rest }) => rest)
}

export async function getBlogPostBySlug(slug) {
  await seedBlogIfEmpty()
  const database = await connectToMongo()
  const p = await database.collection('blog_posts').findOne({ slug })
  if (!p) return null
  const { _id, ...rest } = p
  return rest
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80)
}
