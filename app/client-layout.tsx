'use client'

import { Raleway, Nunito_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'

const raleway = Raleway({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-head',
})

const nunito = Nunito_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-body',
})

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${raleway.variable} ${nunito.variable}`}>
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  )
}
