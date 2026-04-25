import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/marketing/Nav'
import Footer from '@/components/marketing/Footer'

export const metadata: Metadata = {
  title: '[BRAND] — Close the AI-era gap',
  description: 'Map where you are. Pick where you\'re going. We\'ll sequence the rest — courses, papers, projects, people.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
