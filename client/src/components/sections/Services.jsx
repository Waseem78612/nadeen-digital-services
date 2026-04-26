import { Link } from 'react-router-dom';
import { tw, cn } from '../../utils/cn.js';

/* ── Services — Architectural Design FIRST, Web Design SECOND ── */
const SERVICES = [
  {
    icon: '🏗️',
    label: 'Architecture',
    title: 'Architectural Design & Drafting',
    description: 'Nadeem Architectural Services — 15+ years of professional building plans, 2D/3D drawings and structural layouts for homes and commercial projects across Punjab.',
    features: ['2D Floor Plans & Site Plans', '3D Elevation & Rendered Views', 'AutoCAD Drafting & Detailing', 'Structural & Renovation Planning', 'Commercial & Residential Design'],
    color: 'amber',
    keyword: 'nadeem-architectural-services',
  },
  {
    icon: '🌐',
    label: 'Web & Digital',
    title: 'Web Design & Development',
    description: 'Custom, responsive websites and e-commerce stores built for speed, SEO, and conversions — computer services Abdullahkeem.',
    features: ['Mobile-First Responsive Design', 'SEO Optimized & Fast Loading', 'E-Commerce & Portfolio Sites', 'WordPress & Custom Development'],
    color: 'sky',
    keyword: 'web-design-abdullahkeem',
  },
  {
    icon: '📣',
    label: 'Digital Marketing',
    title: 'Digital Marketing & SEO',
    description: 'Grow your online presence with targeted campaigns — affordable digital services in Punjab with proven results.',
    features: ['Social Media Management', 'Google Ads & Meta Ads', 'SEO & Content Strategy', 'Analytics & Monthly Reporting'],
    color: 'violet',
    keyword: 'digital-marketing-punjab',
  },
  {
    icon: '🖨️',
    label: 'Printing',
    title: 'Printing Services',
    description: 'High-quality large and small format printing for all your branding — digital agency near Multan Road.',
    features: ['Flex & Banner Printing', 'Business Cards & Letterheads', 'Brochures & Flyers', 'Stickers, Labels & Packaging'],
    color: 'emerald',
    keyword: 'printing-services-abdullahkeem',
  },
  {
    icon: '📷',
    label: 'Security',
    title: 'CCTV Installation',
    description: 'Protect your home and business with professional HD surveillance systems and remote monitoring — IT company Abdullahkeem.',
    features: ['HD & 4K IP Cameras', 'Remote Live Viewing (Mobile)', '24/7 NVR/DVR Recording', 'Annual Maintenance Contract'],
    color: 'red',
    keyword: 'cctv-installation-abdullahkeem',
  },
  {
    icon: '💻',
    label: 'Software',
    title: 'Software & Custom Apps',
    description: 'Tailored desktop and web applications — website banana Pakistan ka best option for businesses.',
    features: ['POS & Billing Systems', 'Inventory Management', 'School / Hospital Software', 'HR & Payroll Systems'],
    color: 'sky',
    keyword: 'software-development-pakistan',
  },
  {
    icon: '📡',
    label: 'Networking',
    title: 'Networking & IT Support',
    description: 'Complete network infrastructure setup and on-call IT support for businesses in Abdullahkeem, Punjab.',
    features: ['LAN / WAN Setup', 'Wi-Fi Installation & Config', 'Server & Router Configuration', 'Remote & On-Site IT Support'],
    color: 'teal',
    keyword: 'networking-it-support-abdullahkeem',
  },
  {
    icon: '🎨',
    label: 'Design',
    title: 'Graphic & Brand Design',
    description: 'Eye-catching visual identity that makes your brand stand out — Nadeem Digital Services Abdullahkeem.',
    features: ['Logo & Brand Identity', 'Social Media Graphics', 'Packaging & Label Design', 'Presentation & Pitch Decks'],
    color: 'pink',
    keyword: 'graphic-design-abdullahkeem',
  },
];

const COLOR_MAP = {
  sky:     { tag:'bg-sky-500/10 text-sky-400',         icon:'bg-sky-500/10',     dot:'bg-sky-500',     topbar:'bg-sky-500' },
  violet:  { tag:'bg-violet-500/10 text-violet-400',   icon:'bg-violet-500/10',  dot:'bg-violet-500',  topbar:'bg-violet-500' },
  amber:   { tag:'bg-amber-500/10 text-amber-400',     icon:'bg-amber-500/10',   dot:'bg-amber-500',   topbar:'bg-amber-500' },
  emerald: { tag:'bg-emerald-500/10 text-emerald-400', icon:'bg-emerald-500/10', dot:'bg-emerald-500', topbar:'bg-emerald-500' },
  red:     { tag:'bg-red-500/10 text-red-400',         icon:'bg-red-500/10',     dot:'bg-red-500',     topbar:'bg-red-500' },
  teal:    { tag:'bg-teal-500/10 text-teal-400',       icon:'bg-teal-500/10',    dot:'bg-teal-500',    topbar:'bg-teal-500' },
  pink:    { tag:'bg-pink-500/10 text-pink-400',       icon:'bg-pink-500/10',    dot:'bg-pink-500',    topbar:'bg-pink-500' },
};

const ServiceCard = ({ icon, label, title, description, features, color, keyword }) => {
  const c = COLOR_MAP[color] || COLOR_MAP.sky;
  return (
    <article
      id={keyword}
      className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900 p-6"
      itemScope
      itemType="https://schema.org/Service"
    >
      <meta itemProp="serviceType" content={title} />
      <meta itemProp="provider" content="Nadeem Digital Services" />
      <meta itemProp="areaServed" content="Abdullahkeem, Punjab, Pakistan" />
      {/* Amber topbar for Architecture — makes it stand out as top service */}
      {color === 'amber' && <div className={cn('-mx-6 -mt-6 mb-5 h-1 rounded-t-2xl', c.topbar)} />}
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl', c.icon)} aria-hidden>{icon}</div>
        <span className={cn('rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider', c.tag)}>{label}</span>
      </div>
      <h3 className="font-display mb-2 text-[15px] font-bold text-white" itemProp="name">{title}</h3>
      <p className="mb-4 text-sm leading-relaxed text-slate-400" itemProp="description">{description}</p>
      <ul className="mt-auto flex flex-col gap-1.5">
        {features.map(f => (
          <li key={f} className="flex items-center gap-2 text-xs text-slate-500">
            <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', c.dot)} />
            {f}
          </li>
        ))}
      </ul>
    </article>
  );
};

export default function ServicesSection() {
  return (
    <section
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6"
      aria-labelledby="services-heading"
    >
      <div className="mb-12 text-center">
        <p className={tw.sectionTag}>What We Offer</p>
        <h2 id="services-heading" className={`${tw.h2} mt-2 mb-3`}>
          Computer Services &amp; Digital Solutions Abdullahkeem
        </h2>
        <p className="mx-auto max-w-lg text-sm leading-relaxed text-slate-400">
          From <strong className="text-amber-400">Nadeem Architectural Services</strong> to web design, digital marketing and IT — your
          trusted partner with <strong className="text-white">15+ years experience</strong> near Multan Road, Abdullahkeem.
        </p>
      </div>

      {/* All 8 services — architecture first */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {SERVICES.map(s => <ServiceCard key={s.title} {...s} />)}
      </div>

      {/* Divider */}
      <div className="my-20 flex items-center gap-4">
        <div className="h-px flex-1 bg-slate-800" />
        <span className="rounded-full border border-slate-700 bg-slate-900 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-slate-400">
          SEO Training Program
        </span>
        <div className="h-px flex-1 bg-slate-800" />
      </div>

      {/* SEO modules */}
      <div className="mb-12 text-center">
        <p className={tw.sectionTag}>Complete SEO Course</p>
        <h2 className={`${tw.h2} mt-2 mb-3`}>Search Engine Optimization</h2>
        <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-400">
          A structured, hands-on SEO program — from fundamentals to real-world projects, taught by our 15+ year experienced team.
        </p>
      </div>

      {[
        { n:'01', title:'Fundamentals + Keyword Research + On-Page SEO',   color:'sky',     desc:'How search engines work, keyword intent analysis, and optimizing every on-page element.', topics:['How Search Engines Work','Keyword Intent & Research Tools','Title Tags & Meta Descriptions','Heading Structure (H1–H6)','Image Optimization & Alt Text','Internal Linking Strategy'] },
        { n:'02', title:'Technical SEO + Content Strategy',                color:'violet',  desc:'Site speed, crawlability, structured data, and content strategies that rank and convert.',  topics:['Core Web Vitals & Page Speed','XML Sitemaps & Robots.txt','Schema Markup & Rich Snippets','Mobile-First Indexing','Content Clusters & Pillar Pages','Canonical Tags & Duplicate Content'] },
        { n:'03', title:'Off-Page SEO + Link Building',                    color:'amber',   desc:'Build domain authority with ethical, high-quality backlinks and digital PR strategies.',     topics:['Domain Authority & Trust Flow','Guest Posting & Outreach','Broken Link Building','Digital PR & Brand Mentions','Anchor Text Strategy','Toxic Links & Disavow'] },
        { n:'04', title:'Analytics + Tools + Local SEO',                   color:'emerald', desc:'Track performance and dominate local search using industry-standard tools.',                 topics:['Google Analytics 4 (GA4)','Google Search Console','Ahrefs / SEMrush / Moz','Google Business Profile','Local Citations & NAP','Reviews & Reputation Management'] },
        { n:'05', title:'Advanced Topics + Real Projects',                  color:'teal',    desc:'Apply everything in real-world scenarios — e-commerce SEO, audits and competitor analysis.', topics:['E-Commerce SEO','International & Multilingual SEO','Algorithm Updates & Recovery','Complete SEO Audits','Competitor Gap Analysis','Building SEO Reporting Systems'] },
      ].map(({ n, title, color, desc, topics }) => {
        const c = COLOR_MAP[color] || COLOR_MAP.sky;
        return (
          <article key={n} className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 mb-4">
            <div className={cn('h-1 w-full', c.topbar)} />
            <div className="p-6">
              <div className={cn('font-display mb-3 text-4xl font-extrabold opacity-20', c.tag.split(' ')[1])}>{n}</div>
              <h3 className="font-display mb-3 text-[15px] font-bold text-white leading-snug">{title}</h3>
              <p className="mb-5 text-sm leading-relaxed text-slate-400">{desc}</p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {topics.map(t => (
                  <li key={t} className="flex items-start gap-2 text-xs text-slate-500">
                    <span className={cn('mt-1 h-1.5 w-1.5 shrink-0 rounded-full', c.dot)} />{t}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}

      {/* Contact CTA */}
      <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-sky-500/20 bg-sky-500/5 px-6 py-8 text-center sm:flex-row sm:text-left">
        <div>
          <h3 className="font-display text-lg font-bold text-white">Need a custom solution?</h3>
          <p className="mt-1 text-sm text-slate-400">
            Contact Nadeem Digital Services — 15+ years experience, near Multan Road, Abdullahkeem.
          </p>
        </div>
        <Link to="/contact" className={`${tw.btnPrimary} shrink-0`}>Get a Free Quote</Link>
      </div>
    </section>
  );
}
