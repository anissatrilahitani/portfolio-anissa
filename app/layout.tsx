import type { Metadata } from 'next'
import { ClientLayout } from './client-layout'
import './globals.css'

export const metadata: Metadata = {
  title: 'Anissa Tri Lahitani | Data & Computational Science',
  description:
    'MSc student in Data & Computational Science at University College Dublin. Python, R, SQL, Power BI, Tableau, and machine learning projects on Irish public data.',
  metadataBase: new URL('https://anissatrilahitani.com'),
  applicationName: 'Anissa Tri Lahitani Portfolio',
  authors: [{ name: 'Anissa Tri Lahitani' }],
  keywords: [
    'Anissa Tri Lahitani',
    'Data Science',
    'Machine Learning',
    'University College Dublin',
  ],
  icons: {
    icon: [{ url: '/favicon.ico' }, { url: '/icon.png', type: 'image/png' }],
    apple: { url: '/apple-touch-icon.png' },
  },
  alternates: {
    canonical: 'https://anissatrilahitani.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <ClientLayout>{children}</ClientLayout>
}
