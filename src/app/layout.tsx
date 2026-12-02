import type { Metadata } from 'next'
import './globals.css'
import ContentProtection from '@/components/ContentProtection'
import DonateModal from '@/components/DonateModal'


export const metadata: Metadata = {
  title: 'The_Birds_Vet | Veterinary Care, Conservation & Nurture for Birds',
  description: 'The_Birds_Vet is dedicated to providing veterinary care, conservation, and nurturing for birds. Our mission is to ensure the well-being and protection of avian species.',
  keywords: ['bird rescue', 'bird conservation', 'veterinary care', 'NGO', 'wildlife protection', 'bird rehabilitation'],
  authors: [{ name: 'The_Birds_Vet' }],
  openGraph: {
    title: 'The_Birds_Vet | Saving Birds, Protecting Nature',
    description: 'A group dedicated to providing Veterinary care, conservation and nurture the Birds.',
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <ContentProtection />
        {children}
        <DonateModal />
      </body>
    </html>
  )
}
