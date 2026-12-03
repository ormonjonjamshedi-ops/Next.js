import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: 'task',
  description: 'task.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav aria-label="Main navigation" className="container flex gap-5 border-b py-4 text-sm font-medium">
          <Link href="/" className="text-primary hover:underline">Users</Link>
          <Link href="/tasks" className="text-primary hover:underline">Tasks</Link>
        </nav>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
