import type { Metadata } from 'next';
import { Barlow_Condensed, DM_Sans, Space_Mono } from 'next/font/google';
import './globals.css';
import { localBusinessSchema, productSchemas } from '../lib/schema';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-barlow',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm',
  display: 'swap',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
  display: 'swap',
});

const SITE_URL = 'https://www.climafredo.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Clima Fredo Pvt Ltd | Bus Air Conditioner Manufacturer in Kalyan, Maharashtra',
    template: '%s | Clima Fredo Pvt Ltd',
  },
  description: "India's trusted bus AC manufacturer since 1993. Heavy-duty air conditioning units for buses, tempo travellers, ambulances & fleet vehicles. Factory in Kalyan, Maharashtra. Call +91 98213 40883",
  keywords: [
    'bus air conditioner manufacturer',
    'bus AC supplier India',
    'tempo traveller AC',
    'ambulance air conditioner',
    'mini bus AC',
    'bus cooling system',
    'commercial vehicle AC',
    'Kalyan AC manufacturer',
    'Maharashtra bus AC',
    'bus AC manufacturer India',
  ],
  authors: [{ name: 'Clima Fredo Private Limited' }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Clima Fredo Pvt Ltd',
    title: 'Clima Fredo Pvt Ltd | Bus AC Manufacturer Since 1993',
    description:
      'Heavy-duty bus air conditioning units for all commercial vehicles. Serving fleet operators, schools & transport corps across India.',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Clima Fredo Bus AC Manufacturer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Clima Fredo Pvt Ltd | Bus AC Manufacturer',
    description: "India's trusted bus AC manufacturer since 1993.",
    images: ['/images/og-image.png'],
  },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlowCondensed.variable} ${dmSans.variable} ${spaceMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchemas) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
