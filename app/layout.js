import './globals.css'
import { Inter } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  title: {
    default: 'Nova AI — Virtual AI Assistant Projects & Services',
    template: '%s | Nova AI'
  },
  description:
    'Nova AI builds intelligent Virtual AI Assistants, chatbots, workflow automations and AI-powered tools. Explore our portfolio of AI projects, services and hire us to build yours.',
  keywords: [
    'Virtual AI Assistant',
    'AI Assistant Projects',
    'AI Chatbot',
    'AI Automation',
    'Custom AI Development',
    'Machine Learning',
    'Conversational AI',
    'Voice Assistant',
    'AI Portfolio'
  ],
  authors: [{ name: 'Nova AI' }],
  creator: 'Nova AI',
  publisher: 'Nova AI',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Nova AI',
    title: 'Nova AI — Virtual AI Assistant Projects & Services',
    description:
      'Explore a curated portfolio of Virtual AI Assistant projects. Chatbots, voice agents, automations and more.',
    images: [{ url: 'https://images.unsplash.com/photo-1601132359864-c974e79890ac', width: 1200, height: 630, alt: 'Nova AI' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nova AI — Virtual AI Assistant Projects & Services',
    description: 'Portfolio of Virtual AI Assistants, chatbots and automation.',
    images: ['https://images.unsplash.com/photo-1601132359864-c974e79890ac']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  alternates: {
    canonical: '/'
  }
}

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Nova AI',
    url: process.env.NEXT_PUBLIC_BASE_URL,
    logo: `${process.env.NEXT_PUBLIC_BASE_URL}/favicon.ico`,
    description:
      'Nova AI builds Virtual AI Assistants, chatbots, and automation solutions.',
    sameAs: []
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href={process.env.NEXT_PUBLIC_BASE_URL} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} bg-slate-950 text-slate-100 antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Toaster richColors theme="dark" position="top-right" />
      </body>
    </html>
  )
}
