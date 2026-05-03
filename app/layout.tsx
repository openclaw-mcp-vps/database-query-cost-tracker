import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DB Query Cost Tracker — Track & Optimize Expensive Database Queries',
  description: 'Monitor database queries in real-time, identify cost spikes, and get AI-powered optimization suggestions. Built for backend developers and DevOps engineers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="12b0af72-1a4f-4f61-8d98-874b70ed17df"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
