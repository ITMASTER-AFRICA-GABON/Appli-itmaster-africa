
import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import { SessionWrapper } from '@/components/shared/SessionWrapper'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'ITMASTER-AFRICA - Innovation & Excellence Digitale',
  description: 'Développement, Formations et Accompagnement Scolaire en Afrique',
  metadataBase: new URL('https://itmaster-africa.com'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/icone.png', type: 'image/png' },
      { url: '/favicon-itmaster-africa.svg', href: '/favicon-itmaster-africa.svg', type: 'image/svg+xml' },
    ],
  },
  openGraph: {
    title: 'ITMASTER-AFRICA - Innovation & Excellence Digitale',
    description: 'Développement, Formations et Accompagnement Scolaire en Afrique',
    url: 'https://itmaster-africa.com',
    siteName: 'ITMASTER-AFRICA',
    locale: 'fr_FR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">
        <SessionWrapper>
          {children}
        </SessionWrapper>
      </body>
    </html>
  )
}
