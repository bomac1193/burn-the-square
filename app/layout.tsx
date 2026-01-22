import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BURN THE SQUARE | Music That Plays Back',
  description: 'Adaptive music platform for games. One SDK. Infinite possibilities. Sound unboxed.',
  keywords: ['adaptive music', 'game audio', 'gaming', 'music SDK', 'game development'],
  openGraph: {
    title: 'BURN THE SQUARE',
    description: 'Music that plays back. The platform for adaptive game audio.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        {children}
      </body>
    </html>
  )
}
