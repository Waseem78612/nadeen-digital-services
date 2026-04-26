import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { tw, cn } from '../utils/cn.js';
import Hero from '../components/sections/Hero.jsx';
import AboutSection from '../components/sections/About.jsx';
import ContactSection from '../components/sections/Contact.jsx';

const SERVICES = [
  { icon:'🌐', label:'Web & Digital',  color:'sky',     title:'Web Design & Development',        desc:'Custom responsive websites & e-commerce stores — best computer services Abdullahkeem for online presence.' },
  { icon:'📣', label:'Marketing',       color:'violet',  title:'Digital Marketing',               desc:'Google Ads, Meta Ads, social media & SEO campaigns — affordable digital services across Punjab.' },
  { icon:'🏗️', label:'Architecture',   color:'amber',   title:'Architectural Design & Drafting', desc:'2D/3D floor plans, AutoCAD drafting & renovation layouts for homes in Abdullahkeem.' },
  { icon:'🖨️', label:'Printing',       color:'emerald', title:'Printing Services',               desc:'Flex banners, business cards, brochures — digital agency near Multan Road for all print needs.' },
  { icon:'📷', label:'Security',        color:'red',     title:'CCTV Installation',               desc:'HD surveillance, remote viewing & 24/7 recording — trusted IT company Abdullahkeem.' },
  { icon:'💻', label:'Software',        color:'sky',     title:'Software & Custom Apps',          desc:'POS, inventory, school & hospital software — website banana Pakistan ka best option.' },
];
const CM = {
  sky:   { tag:'bg-sky-500/10 text-sky-400',   icon:'bg-sky-500/10' },
  amber: { tag:'bg-amber-500/10 text-amber-400', icon:'bg-amber-500/10' },
  pink:  { tag:'bg-pink-500/10 text-pink-400',  icon:'bg-pink-500/10' },
};

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://nadeemdigital.pk/home',
    'name': 'Nadeem Architectural & Digital Services | IT Company Abdullahkeem | 15+ Years Experience',
    'url': 'https://nadeemdigital.pk/home',
    'isPartOf': { '@id': 'https://nadeemdigital.pk/#website' },
    'about': { '@id': 'https://nadeemdigital.pk/#business' },
    'breadcrumb': {
      '@type': 'BreadcrumbList',
      'itemListElement': [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://nadeemdigital.pk/home' }],
    },
    'speakable': { '@type': 'SpeakableSpecification', 'cssSelector': ['h1', 'h2', '.speakable'] },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': [
      {
        '@type': 'Question',
        'name': 'Which is the best IT company in Abdullahkeem?',
        'acceptedAnswer': { '@type': 'Answer', text: 'Nadeem Digital Services is the leading IT company in Abdullahkeem near Multan Road, Punjab — offering web design, SEO, CCTV, computer services, printing and software development since 2019.' },
      },
      {
        '@type': 'Question',
        'name': 'Where can I find affordable digital services in Punjab?',
        'acceptedAnswer': { '@type': 'Answer', text: 'Nadeem Digital Services offers affordable digital services across Punjab from our office in Abdullahkeem near Multan Road — web design, digital marketing, SEO, CCTV and more at fair prices.' },
      },
      {
        '@type': 'Question',
        'name': 'Is there a digital agency near Multan Road?',
        'acceptedAnswer': { '@type': 'Answer', text: 'Yes — Nadeem Digital Services is a full-service digital agency located near Multan Road, Abdullahkeem. We provide web design, digital marketing, SEO, printing and IT services.' },
      },
      {
        '@type': 'Question',
        'name': 'Website banana ke liye Abdullahkeem mein kahan jain?',
        'acceptedAnswer': { '@type': 'Answer', text: 'Website banana ke liye Nadeem Digital Services Abdullahkeem se rabta karein — Pakistan mein professional websites, affordable prices pe, near Multan Road.' },
      },
      {
        '@type': 'Question',
        'name': 'What computer services are available in Abdullahkeem?',
        'acceptedAnswer': { '@type': 'Answer', text: 'Nadeem Digital Services provides complete computer services in Abdullahkeem: networking, software installation, IT support, web design, CCTV installation and digital marketing — all from one place near Multan Road.' },
      },
    ],
  },
];

export default function Home() {
  return (
    <>
      <Helmet>
        {/* Keyword 1: IT company Abdullahkeem | Keyword 2: digital agency near Multan Road */}
        <title>Nadeem Architectural & Digital Services | IT Company Abdullahkeem | 15+ Years Experience</title>
        {/* All 5 keywords in meta description naturally */}
        <meta name="description" content="Nadeem Architectural Services & Digital Agency — 15+ years, IT company Abdullahkeem near Multan Road. Affordable digital services in Punjab: architectural drafting, web design, SEO, CCTV, computer services. Website banana Pakistan!" />
        <meta name="keywords" content="IT company Abdullahkeem, digital agency near Multan Road, computer services Abdullahkeem, website banana Pakistan, affordable digital services Punjab, web design, SEO, CCTV, printing, software development" />
        <link rel="canonical" href="https://nadeemdigital.pk/" />
        <meta property="og:title" content="IT Company Abdullahkeem | Digital Agency near Multan Road | Nadeem Digital" />
        <meta property="og:description" content="Top IT company in Abdullahkeem near Multan Road. Affordable digital services in Punjab — web design, SEO, CCTV, computer services & more." />
        <meta property="og:url" content="https://nadeemdigital.pk/home" />
        {schemas.map((s, i) => (
          <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
        ))}
      </Helmet>

      <Hero />

      {/* H2 with keyword 3: computer services Abdullahkeem */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6" aria-labelledby="services-heading" itemScope itemType="https://schema.org/ItemList">
        <div className="mb-10 text-center">
          <p className={tw.sectionTag} aria-hidden>What We Offer</p>
          <h2 id="services-heading" className={`${tw.h2} mt-2 mb-3`} itemProp="name">
            Nadeem Architectural & Digital Services — 15+ Years in Abdullahkeem
          </h2>
          {/* Keyword 4+5 in supporting paragraph */}
          <p className="speakable mx-auto max-w-xl text-sm leading-relaxed text-slate-400">
            Nadeem Architectural Services &amp; affordable digital services in Punjab since 2009 — 15+ years of trusted computer services near Multan Road, Abdullahkeem.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon, label, title, color, desc, to }, idx) => {
            const c = CM[color] || CM.sky;
            return (
              <Link key={title} to={to}
                className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/10"
                itemScope itemType="https://schema.org/Service" itemProp="itemListElement">
                <meta itemProp="position" content={String(idx + 1)} />
                <meta itemProp="serviceType" content={title} />
                <meta itemProp="provider" content="Nadeem Architect" />
                <meta itemProp="areaServed" content="Abdullahkeem, Punjab, Pakistan" />
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl transition group-hover:scale-110', c.icon)} aria-hidden>{icon}</div>
                  <span className={cn('rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider', c.tag)}>{label}</span>
                </div>
                <h3 className="font-display mb-2 text-[15px] font-bold text-white" itemProp="name">{title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-slate-400 flex-1" itemProp="description">{desc}</p>
                <span className="text-xs font-semibold text-amber-400 group-hover:underline">Learn more →</span>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link to="/services" className={tw.btnOutline} aria-label="View all digital services by Nadeem Digital Services Abdullahkeem">
            View All Services →
          </Link>
        </div>
      </section>

      {/* FAQ — triggers rich results, contains all 5 keywords */}
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6" aria-labelledby="faq-heading">
        <div className="mb-8 text-center">
          <p className={tw.sectionTag}>Common Questions</p>
          <h2 id="faq-heading" className={`${tw.h2} mt-2`}>Frequently Asked Questions</h2>
        </div>
        <div className="flex flex-col gap-3" itemScope itemType="https://schema.org/FAQPage">
          {[
            { q: 'Which is the best IT company in Abdullahkeem?', a: 'Nadeem Digital Services is the leading IT company in Abdullahkeem near Multan Road — web design, SEO, CCTV, computer services & software since 2019. 500+ happy clients.' },
            { q: 'Is there a digital agency near Multan Road?', a: 'Yes — Nadeem Digital Services is a full-service digital agency near Multan Road, Abdullahkeem providing web design, digital marketing, SEO, printing and IT services.' },
            { q: 'Where to get computer services in Abdullahkeem?', a: 'Nadeem Digital Services provides complete computer services in Abdullahkeem: networking, IT support, software, web design and CCTV — all in one place near Multan Road.' },
            { q: 'Website banana ke liye kahan jain?', a: 'Nadeem Digital Services se rabta karein — website banana Pakistan mein professional websites affordable prices pe, Abdullahkeem near Multan Road.' },
            { q: 'Are digital services affordable in Punjab?', a: 'Yes — Nadeem Digital Services offers the most affordable digital services in Punjab. No hidden charges, flexible packages for all business sizes in Abdullahkeem.' },
          ].map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-slate-800 bg-slate-900 p-5"
              itemScope itemType="https://schema.org/Question" itemProp="mainEntity">
              <h3 className="mb-2 text-sm font-semibold text-white" itemProp="name">{q}</h3>
              <div itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
                <p className="text-sm leading-relaxed text-slate-400" itemProp="text">{a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* Featured Projects Strip */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className={tw.sectionTag}>Our Portfolio</p>
            <h2 className="font-display mt-1 text-2xl font-extrabold text-white sm:text-3xl">Featured Projects</h2>
          </div>
          <Link to="/projects" className={tw.btnOutline}>View All Projects →</Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {img:'/projects/villa-ext-1.jpg', label:'Villa Projects',    to:'/projects/villas',    desc:'Luxury villas with pools & water features'},
            {img:'/projects/school-front-1.jpg', label:'School Projects', to:'/projects/schools',   desc:'The City School DHA Gujranwala'},
            {img:'/projects/interior-gym-2.jpg', label:'Interior Design', to:'/services/interior-design', desc:'Home gyms, offices & living spaces'},
          ].map(({img, label, to: pTo, desc}) => (
            <Link key={pTo} to={pTo}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10 hover:border-amber-500/30">
              <div className="aspect-video overflow-hidden">
                <img src={img} alt={label} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                <h3 className="font-display text-sm font-bold text-white">{label}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <AboutSection />
      <ContactSection />
    </>
  );
}
