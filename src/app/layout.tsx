import './globals.css'
import type { Metadata } from 'next'
import { Quicksand, Montserrat, Audiowide, Spectral } from 'next/font/google'

const quicksand = Quicksand({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-quicksand',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
})

const audiowide = Audiowide({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-audiowide',
})

const spectral = Spectral({
  weight: ['300', '400', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-spectral',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ink.hbar.systems'),
  alternates: { canonical: './' },
  title: 'hbar.ink | A personal writing tool',
  description: 'A beautiful, reliable personal writing tool',
  openGraph: {
    title: 'hbar.ink',
    description: 'A beautiful, reliable personal writing tool',
    type: 'website',
    siteName: 'hbar.ink',
    url: 'https://ink.hbar.systems',
  },
}

// Machine-readable facts, the same ones the page states.
const SITE_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "hbar.ink",
  url: "https://ink.hbar.systems",
  description: "A beautiful, reliable personal writing tool",
  publisher: { "@type": "Organization", "@id": "https://hbar.systems/#organization", name: "hbar.systems", url: "https://hbar.systems", email: "hello@hbar.systems" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${quicksand.variable} ${montserrat.variable} ${audiowide.variable} ${spectral.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_LD) }} />
        {children}
      </body>
    </html>
  )
}
