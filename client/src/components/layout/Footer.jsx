import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Zap, Facebook, Instagram, Youtube } from 'lucide-react';

const QUICK    = [
  { label:'Home',     to:'/home' },
  { label:'Services', to:'/services' },
  { label:'About Us', to:'/about' },
  { label:'Contact',  to:'/contact' },
];
const SERVICES = ['Web Design','Digital Marketing','Architectural Drafting','Printing Services','CCTV Installation','Custom Software','Networking & IT','Graphic Design'];
const SOCIALS  = [{ Icon: Facebook, label: 'Facebook' }, { Icon: Instagram, label: 'Instagram' }, { Icon: Youtube, label: 'YouTube' }];

export default function Footer() {
  return (
    <footer
      className="mt-20 border-t border-slate-800 bg-slate-900"
      itemScope
      itemType="https://schema.org/LocalBusiness"
      aria-label="Nadeem Digital Services footer"
    >
      {/* Hidden NAP for schema consistency */}
      <meta itemProp="name" content="Nadeem Digital Services" />
      <meta itemProp="telephone" content="+92-300-737-8028" />
      <meta itemProp="url" content="https://nadeemdigital.pk" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand + NAP */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500" aria-hidden="true">
                <Zap size={15} className="text-white" strokeWidth={2} />
              </span>
              <span className="font-display text-[15px] font-bold text-white">
                Nadeem <span className="text-sky-500">Digital</span>
              </span>
            </div>
            <p className="mb-3 text-sm leading-relaxed text-slate-400">
              Professional web design, digital marketing, SEO, CCTV, printing & IT services in <strong className="text-slate-300">Abdullahkeem, Punjab, Pakistan</strong>.
            </p>
            {/* NAP block for Local SEO */}
            <address className="mb-5 not-italic text-xs text-slate-500 leading-relaxed" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
              <span itemProp="streetAddress">Nadeem Arcade Builder, near Multan Road</span>,{' '}
              <span itemProp="addressLocality">Abdullahkeem</span>,{' '}
              <span itemProp="addressRegion">Punjab</span>,{' '}
              <span itemProp="addressCountry">Pakistan</span>
            </address>
            <div className="flex gap-2">
              {SOCIALS.map(({ Icon, label }) => (
                <a key={label} href="#" aria-label={`Nadeem Digital Services on ${label}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-400 transition hover:bg-sky-500 hover:text-white">
                  <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links — internal linking */}
          <nav aria-label="Footer navigation">
            <h3 className="font-display mb-4 text-xs font-bold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="flex flex-col gap-2.5">
              {QUICK.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-slate-400 transition hover:text-sky-400">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services — keyword anchor text */}
          <div>
            <h3 className="font-display mb-4 text-xs font-bold uppercase tracking-wider text-white">Our Services</h3>
            <ul className="flex flex-col gap-2.5">
              {SERVICES.map(s => (
                <li key={s}>
                  <Link to="/services" className="text-sm text-slate-400 transition hover:text-sky-400">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact — NAP consistent */}
          <div>
            <h3 className="font-display mb-4 text-xs font-bold uppercase tracking-wider text-white">Contact Us</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <MapPin size={14} className="mt-0.5 shrink-0 text-sky-500" strokeWidth={2} aria-hidden="true" />
                <span>Nadeem Arcade Builder, near Multan Road, Abdullahkeem, Punjab</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="shrink-0 text-sky-500" strokeWidth={2} aria-hidden="true" />
                <a href="tel:+923007378028" className="text-sm text-slate-400 transition hover:text-sky-400" aria-label="Call Nadeem Digital Services">
                  +92 300 737 8028
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="shrink-0 text-sky-500" strokeWidth={2} aria-hidden="true" />
                <a href="mailto:info@nadeemdigital.pk" className="text-sm text-slate-400 transition hover:text-sky-400" aria-label="Email Nadeem Digital Services">
                  info@nadeemdigital.pk
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-600">
        © {new Date().getFullYear()} Nadeem Digital Services · All Rights Reserved ·{' '}
        <span itemProp="address">Abdullahkeem, Punjab, Pakistan</span>
      </div>
    </footer>
  );
}
