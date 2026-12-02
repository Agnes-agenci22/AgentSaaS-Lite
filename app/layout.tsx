import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AgentSaaS Lite',
  description: 'Free AI SaaS starter — Next.js + Supabase + GPT-4o',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 min-h-screen">{children}</body>
    </html>
  )
}
