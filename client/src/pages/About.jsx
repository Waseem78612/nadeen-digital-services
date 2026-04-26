import { Helmet } from 'react-helmet-async';
import AboutSection from '../components/sections/About.jsx';

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': 'https://nadeemdigital.pk/about',
    name: 'About Nadeem Digital Services — Trusted Digital Agency in Abdullahkeem',
    description: 'Nadeem Digital Services is a locally owned digital agency in Abdullahkeem, Punjab, Pakistan. 5+ years experience, 500+ satisfied clients, 8+ professional services.',
    url: 'https://nadeemdigital.pk/about',
    isPartOf: { '@id': 'https://nadeemdigital.pk/#website' },
    about: { '@id': 'https://nadeemdigital.pk/#business' },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home',  item: 'https://nadeemdigital.pk/home' },
        { '@type': 'ListItem', position: 2, name: 'About', item: 'https://nadeemdigital.pk/about' },
      ],
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://nadeemdigital.pk/#organization',
    name: 'Nadeem Digital Services',
    url: 'https://nadeemdigital.pk',
    logo': 'https://nadeemdigital.pk/logo.svg',
    foundingDate: '2019',
    description: 'Full-service digital and creative agency in Abdullahkeem, Punjab, Pakistan specialising in web design, digital marketing, SEO, CCTV, printing, and architectural drafting.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Nadeem Arcade Builder, near Multan Road',
      addressLocality: 'Abdullahkeem',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+92-300-737-8028',
      contactType: 'customer service',
      areaServed: 'PK',
      availableLanguage: ['English', 'Urdu'],
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '127',
      bestRating: '5',
    },
  },
];

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Nadeem Digital — IT Company Abdullahkeem & Affordable Digital Services Punjab</title>
        <meta name="description" content="About Nadeem Digital Services — the top IT company in Abdullahkeem & digital agency near Multan Road. Affordable digital services Punjab, computer services Abdullahkeem, website banana Pakistan. 500+ happy clients, 5+ years." />
        <meta name="keywords" content="about Nadeem Digital Services, digital agency Abdullahkeem, IT company Punjab, web design company near Multan Road, trusted digital services Pakistan" />
        <link rel="canonical" href="https://nadeemdigital.pk/about" />
        <meta property="og:title" content="About Nadeem Digital — Trusted Agency in Abdullahkeem, Punjab" />
        <meta property="og:description" content="5+ years of professional digital services. 500+ happy clients across Abdullahkeem & Punjab." />
        <meta property="og:url" content="https://nadeemdigital.pk/about" />
        {schemas.map((s, i) => (
          <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
        ))}
      </Helmet>
      <AboutSection />
    </>
  );
}
