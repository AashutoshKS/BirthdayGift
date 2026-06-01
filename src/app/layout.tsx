import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Happy Birthday Tanisha! 🎂',
  description: 'A little corner of the internet made especially for you, Tanisha.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
      </head>
      <body style={{ width: '100%', height: '100%', overflow: 'hidden', margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
