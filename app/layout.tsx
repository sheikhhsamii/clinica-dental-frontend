import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })

export const metadata: Metadata = {
  title: 'Clinica Dental of Texas | Healthy Smiles. Happy Lives.',
  description: 'Personalized dental care in a welcoming Texas clinic. Explore general, cosmetic, restorative, and preventive dental services.',
  openGraph: { title: 'Clinica Dental of Texas', description: 'Exceptional dental care for every smile.', type: 'website' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#f8fcfc', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${inter.variable} ${jakarta.variable} antialiased`}>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
