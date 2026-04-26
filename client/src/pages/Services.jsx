import { Helmet } from 'react-helmet-async';
import ServicesSection from '../components/sections/Services.jsx';

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': 'https://nadeemdigital.pk/services',
    'name': 'Computer Services Abdullahkeem — Web Design, SEO, CCTV & IT | Nadeem Digital',
    'description': 'Complete list of affordable digital services in Punjab by Nadeem Digital Services — IT company Abdullahkeem & digital agency near Multan Road: web design, SEO, CCTV, printing, software, networking and architectural drafting.',
    'url': 'https://nadeemdigital.pk/services',
    'isPartOf': { '@id': 'https://nadeemdigital.pk/#website' },
    'provider': { '@id': 'https://nadeemdigital.pk/#business' },
    'breadcrumb': {
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', position: 1, name: 'Home',     item: 'https://nadeemdigital.pk/home' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://nadeemdigital.pk/services' },
      ],
    },
  },
];

export default function ServicesPage() {
  return (
    <>
      <Helmet>
        {/* Keyword 1+3 in title */}
        <title>Computer Services Abdullahkeem | IT Company & Digital Agency near Multan Road | Nadeem Digital</title>
        {/* All 5 keywords in meta description */}
        <meta name="description" content="Nadeem Digital Services — IT company Abdullahkeem & digital agency near Multan Road. Affordable digital services in Punjab: computer services, web design, SEO, CCTV, printing, software & architecture. Website banana Pakistan ka best option!" />
        <meta name="keywords" content="computer services Abdullahkeem, IT company Abdullahkeem, digital agency near Multan Road, affordable digital services Punjab, website banana Pakistan, web design, SEO, CCTV installation, printing, software development, architectural design" />
        <link rel="canonical" href="https://nadeemdigital.pk/services" />
        <meta property="og:title" content="Computer Services & Digital Agency Abdullahkeem | Nadeem Digital Services" />
        <meta property="og:description" content="Affordable digital services in Punjab — IT company & digital agency near Multan Road, Abdullahkeem. Web design, SEO, CCTV, printing & more." />
        <meta property="og:url" content="https://nadeemdigital.pk/services" />
        {schemas.map((s, i) => (
          <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
        ))}
      </Helmet>
      <ServicesSection />
    </>
  );
}
