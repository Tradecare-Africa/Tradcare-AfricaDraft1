import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LOCATION, SITE, SITE_URL } from '@/lib/site';
import { LanguageProvider } from '@/lib/i18n';
import { Analytics } from '@/components/Analytics';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: '/images/favicons/favicon-32x32.png', sizes: '32x32' },
      { url: '/images/favicons/favicon-16x16.png', sizes: '16x16' },
    ],
    apple: '/images/favicons/apple-touch-icon.png',
  },
  manifest: '/images/favicons/site.webmanifest',
  metadataBase: new URL(SITE_URL),
  title: { default: 'Tradecare Africa · One company. The whole chain.', template: '%s | Tradecare Africa' },
  description:
    'Tradecare Africa connects farmers, businesses and buyers through five integrated products: Tradecare Academy (train), Zao Safi (produce), Farm Data Pod (digitise), T-Cert (certification management software) and Tradecare Market (connect).',
  openGraph: {
    title: 'Tradecare Africa · One company. The whole chain.',
    description: 'Five connected products for African agricultural value chains, linked by one shared data backbone.',
    type: 'website',
    siteName: 'Tradecare Africa',
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: SITE.legalName,
              url: SITE_URL,
              logo: `${SITE_URL}${SITE.logo}`,
              email: SITE.email,
              telephone: SITE.phone,
              foundingDate: '2014',
              // TODO(confirm): address text unchanged; only the coordinates were updated.
              address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
              location: {
                '@type': 'Place',
                geo: { '@type': 'GeoCoordinates', latitude: LOCATION.lat, longitude: LOCATION.lng },
                hasMap: LOCATION.mapsUrl,
              },
            }),
          }}
        />
        <LanguageProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
