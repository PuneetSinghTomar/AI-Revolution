import './globals.css'
import { Inter } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  title: {
    default: 'GrowMind AI — AI-Powered Business Growth Partner',
    template: '%s | GrowMind AI'
  },
  description:
    'GrowMind AI builds Virtual AI Assistants, chatbots and intelligent automations that think, strategize and grow your business. Smart growth, simplified.',
  keywords: [
    'GrowMind AI',
    'Virtual AI Assistant',
    'AI Business Growth',
    'AI Chatbot',
    'AI Automation',
    'AI Strategy',
    'Custom AI Development',
    'Conversational AI',
    'AI for Business',
    'AI Portfolio'
  ],
  authors: [{ name: 'GrowMind AI' }],
  creator: 'GrowMind AI',
  publisher: 'GrowMind AI',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'GrowMind AI',
    title: 'GrowMind AI — AI-Powered Business Growth Partner',
    description:
      'Smart growth, simplified. Your AI-powered partner that thinks, strategizes and grows your business.',
    images: [{ url: 'https://customer-assets.emergentagent.com/job_ai-gigs-marketplace/artifacts/h8rkypuf_image.png', width: 1200, height: 630, alt: 'GrowMind AI' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GrowMind AI — AI-Powered Business Growth Partner',
    description: 'Smart growth, simplified. AI assistants, chatbots and automations that grow your business.',
    images: ['https://customer-assets.emergentagent.com/job_ai-gigs-marketplace/artifacts/h8rkypuf_image.png']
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
    name: 'GrowMind AI',
    url: process.env.NEXT_PUBLIC_BASE_URL,
    logo: 'https://customer-assets.emergentagent.com/job_ai-gigs-marketplace/artifacts/h8rkypuf_image.png',
    description:
      'GrowMind AI builds Virtual AI Assistants, chatbots and automations that grow your business.',
    email: 'tomarpuneet79@gmail.com',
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
