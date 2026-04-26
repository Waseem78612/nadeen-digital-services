import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, CheckCircle, Star, Phone } from 'lucide-react';
import { tw } from '../../utils/cn.js';

const PILLS = [
  'Nadeem Architectural Services',
  'Computer Services Abdullahkeem',
  'Digital Agency near Multan Road',
  'Affordable Digital Services Punjab',
];
const STATS = [
  { val:'500+', label:'Happy Clients' },
  { val:'15+',  label:'Years Experience' },
  { val:'8+',   label:'Services' },
  { val:'4.9★', label:'Rating' },
];

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[88vh] items-center overflow-hidden px-4 py-16 sm:px-6"
      aria-label="Nadeem Digital Services — IT company & Architectural Services Abdullahkeem"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/4 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-sky-500/5 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-amber-500/5 blur-3xl" />
        <div className="absolute -left-16 bottom-1/4 h-64 w-64 rounded-full bg-violet-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="max-w-3xl animate-fade-up">

          {/* Location badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold text-sky-400">
            <MapPin size={11} strokeWidth={2.5} aria-hidden />
            IT Company &amp; Architectural Services Abdullahkeem · near Multan Road
          </div>

          {/* H1 — Architectural Services primary, Digital secondary */}
          <h1 className={`${tw.h1} mb-5 leading-[1.1]`} itemProp="headline">
            Nadeem Architectural
            <br />
            <span className="text-amber-400">&amp; Digital Services</span>
            <br />
            <span className="text-slate-500 text-3xl sm:text-4xl font-semibold">Abdullahkeem, near Multan Road</span>
          </h1>

          {/* Paragraph — 15+ years, all keywords */}
          <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg" itemProp="description">
            With <strong className="text-white font-semibold">15+ years of experience</strong>, we offer{' '}
            <strong className="text-amber-300 font-medium">architectural drafting</strong>,{' '}
            <strong className="text-slate-300 font-medium">web design</strong>,{' '}
            <strong className="text-slate-300 font-medium">digital marketing</strong>,
            CCTV, printing &amp; IT services — the most{' '}
            <strong className="text-slate-300 font-medium">affordable digital services in Punjab</strong>.
          </p>

          {/* Keyword pills */}
          <div className="mb-8 flex flex-wrap gap-2" role="list" aria-label="Key services">
            {PILLS.map(f => (
              <div key={f} role="listitem"
                className="flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-400">
                <CheckCircle size={11} className="text-sky-500" strokeWidth={2.5} aria-hidden />
                {f}
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+923007378028"
              className={tw.btnPrimary}
              aria-label="Call Nadeem Digital Services: 0300 7378028"
            >
              <Phone size={15} aria-hidden /> Call 0300 7378028
            </a>
            <Link to="/services" className={tw.btnOutline}
              aria-label="View all architectural and digital services">
              Our Services <ArrowRight size={15} aria-hidden />
            </Link>
          </div>

          {/* Trust signals */}
          <div className="mt-14 border-t border-slate-800 pt-10">
            <div className="mb-4 flex items-center gap-2" aria-label="4.9 out of 5 stars — 127+ verified clients">
              <div className="flex gap-0.5" aria-hidden>
                {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-amber-400 text-amber-400" />)}
              </div>
              <span className="text-xs font-semibold text-amber-400">4.9 / 5</span>
              <span className="text-xs text-slate-500">· 127+ verified clients across Punjab</span>
            </div>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {STATS.map(({ val, label }) => (
                <div key={label} className="text-center sm:text-left">
                  <div className="font-display text-3xl font-extrabold text-white">{val}</div>
                  <div className="mt-0.5 text-xs font-medium text-slate-500">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
