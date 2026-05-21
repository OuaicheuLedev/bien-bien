import type { Metadata } from 'next'
import { Share_Tech_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Navbar } from '@/components/navbar'

const shareTechMono = Share_Tech_Mono({ 
  weight: '400',
  subsets: ["latin"],
  variable: '--font-share-tech-mono'
})

export const metadata: Metadata = {
  title: 'SAVAGE — Daryl Moore',
  description: 'Dossier personnel - Accès restreint - Trash House',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="bg-[#0a0a0a]">
      <body className={`${shareTechMono.variable} font-mono antialiased`}>
        <Navbar />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
