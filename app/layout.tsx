import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});
const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: '--font-mono'
});

export const metadata: Metadata = {
  title: 'Mau Creative Hub | Premium Digital Agency',
  description: 'Building brands that people notice, trust, and remember. We combine strategy, content, design, and technology to help businesses grow faster across digital platforms.',
  keywords: ['digital agency', 'brand design', 'web development', 'social media management', 'UX/UI design', 'creative studio'],
  authors: [{ name: 'Emmanuel Umo' }],
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    title: 'Mau Creative Hub | Premium Digital Agency',
    description: 'Building brands that people notice, trust, and remember.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
