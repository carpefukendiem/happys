import Script from 'next/script';
import './globals.css';

const SITE_URL = 'https://www.happyscollisioncenter.com';
const GA_MEASUREMENT_ID = 'G-D45W2WNM0J';

const autoBodyShopJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoBodyShop',
  '@id': `${SITE_URL}/#autobodyshop`,
  name: "Happy's Collision Center",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/happys-logo.png`,
  image: `${SITE_URL}/images/hero-santa-barbara.jpg`,
  telephone: '+1-805-730-7724',
  email: 'info@happyscollisioncenter.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '425 East Haley St',
    addressLocality: 'Santa Barbara',
    addressRegion: 'CA',
    postalCode: '93101',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 34.422024,
    longitude: -119.690517,
  },
  areaServed: {
    '@type': 'City',
    name: 'Santa Barbara',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
  ],
  hasMap: 'https://www.google.com/maps/dir//425+East+Haley+St,+Santa+Barbara,+CA+93101',
  sameAs: [
    'https://www.instagram.com/happysshop_/',
    'https://www.yelp.com/biz/happys-auto-body-and-paint-shop-santa-barbara-2',
  ],
  knowsAbout: [
    'Collision Repair',
    'Paintless Dent Repair',
    'Expert Color Matching',
    'Frame & Unibody Repair',
    'Hail & Storm Damage',
    'Insurance Assistance',
  ],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  title: "Happy's Collision Center | Auto Body Repair Experts | Santa Barbara",
  description:
    "Happy's Collision Center provides expert auto body repair, collision repair, and paintless dent removal in Santa Barbara, CA. I-CAR certified. 5-year nationwide warranty.",
  openGraph: {
    title: "Happy's Collision Center | Santa Barbara",
    description: 'Expert collision repair you can trust in Santa Barbara.',
    type: 'website',
    url: '/',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(autoBodyShopJsonLd).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body>
        {children}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
        </Script>
      </body>
    </html>
  );
}
