import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Rahul Vemulapally | Senior Software Engineer',
  description: 'Senior Software Engineer specializing in Distributed Systems, Cloud-Native Applications, and Microservices Architecture. 6+ years of experience at American Express, Equifax, and Tech Mahindra.',
  keywords: ['Software Engineer', 'Java', 'Spring Boot', 'AWS', 'Microservices', 'React', 'Distributed Systems'],
  authors: [{ name: 'Rahul Vemulapally' }],
  openGraph: {
    title: 'Rahul Vemulapally | Senior Software Engineer',
    description: 'Senior Software Engineer specializing in Distributed Systems and Cloud-Native Applications',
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
      <body className={inter.className}>{children}</body>
    </html>
  )
}
