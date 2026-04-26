import { Helmet } from 'react-helmet-async';
import ContactSection from '../components/sections/Contact.jsx';

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': 'https://nadeemdigital.pk/contact',
    name: 'Contact Nadeem Digital Services — Free Quote in Abdullahkeem',
    description: 'Contact Nadeem Digital Services near Multan Road, Abdullahkeem, Punjab. Get a free quote for web design, SEO, CCTV installation, printing & IT services.',
    url: 'https://nadeemdigital.pk/contact',
    isPartOf: { '@id': 'https://nadeemdigital.pk/#website' },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home',    item: 'https://nadeemdigital.pk/home' },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://nadeemdigital.pk/contact' },
      ],
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://nadeemdigital.pk/#business',
    name: 'Nadeem Digital Services',
    telephone': '+92-300-737-8028',
    email: 'info@nadeemdigital.pk',
    url: 'https://nadeemdigital.pk',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Nadeem Arcade Builder, near Multan Road',
      addressLocality: 'Abdullahkeem',
      addressRegion: 'Punjab',
      postalCode: '36080',
      addressCountry: 'PK',
    },
    geo: { '@type': 'GeoCoordinates', latitude: '30.5', longitude: '72.0' },
    hasMap: 'https://maps.google.com/?q=Abdullahkeem+Punjab+Pakistan',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
        opens: '09:00',
        closes: '20:00',
      },
    ],
    potentialAction: {
      '@type': 'ReserveAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://nadeemdigital.pk/contact',
        actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform'],
      },
      result: { '@type': 'Reservation', name: 'Free Quote Request' },
    },
  },
];

export default function ContactPage() {
  return (
    <>
      <Helmet>
        {/* Keyword: action-intent title (free quote, location) */}
        <title>Contact Nadeem Digital | IT Company Abdullahkeem | Free Quote | Digital Agency near Multan Road</title>
        {/* Meta includes phone number for click-to-call visibility */}
        <meta name="description" content="Contact Nadeem Digital — IT company Abdullahkeem & digital agency near Multan Road. Free quote for affordable digital services in Punjab, computer services, website banana Pakistan. Call +92 300 737 8028." />
        <meta name="keywords" content="contact Nadeem Digital Services, free quote web design Abdullahkeem, digital services phone Punjab, CCTV installation enquiry, IT support near Multan Road" />
        <link rel="canonical" href="https://nadeemdigital.pk/contact" />
        <meta property="og:title" content="Contact Nadeem Digital Services — Free Quote, Abdullahkeem" />
        <meta property="og:description" content="Get a free quote for web design, SEO, CCTV & digital services. Near Multan Road, Abdullahkeem, Punjab. Call now!" />
        <meta property="og:url" content="https://nadeemdigital.pk/contact" />
        {schemas.map((s, i) => (
          <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
        ))}
      </Helmet>
      <ContactSection />
    </>
  );
}
