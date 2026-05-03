import Link from 'next/link'
import { Button } from '@/components/ui/button'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-gradient">404</h1>
        <p className="mt-3 text-slate-400">We couldn&apos;t find that page.</p>
        <Link href="/" className="inline-block mt-6">
          <Button className="bg-gradient-to-r from-emerald-500 to-sky-600 text-white border-0">Back home</Button>
        </Link>
      </div>
    </div>
  )
}
