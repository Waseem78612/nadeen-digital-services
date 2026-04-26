import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Phone, ArrowRight } from 'lucide-react';
import { tw } from '../../utils/cn.js';

export default function ServicePageLayout({ title, subtitle, description, features, process, metaDesc, children }) {
  return (
    <>
      <Helmet>
        <title>{title} | Nadeem Architect — Abdullahkeem</title>
        <meta name="description" content={metaDesc || description} />
      </Helmet>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        {/* Back */}
        <Link to="/services" className="mb-8 inline-flex items-center gap-1.5 text-sm text-slate-500 transition hover:text-amber-400">
          <ArrowLeft size={14} /> Back to Services
        </Link>

        {/* Hero */}
        <div className="mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-amber-400">{subtitle}</p>
          <h1 className={`${tw.h1} mb-4`}>{title}</h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-400">{description}</p>
        </div>

        {/* Features */}
        {features && features.length > 0 && (
          <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon, title: ft, desc }) => (
              <div key={ft} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
                <div className="mb-3 text-2xl">{icon}</div>
                <h3 className="mb-1.5 font-display text-sm font-bold text-white">{ft}</h3>
                <p className="text-xs leading-relaxed text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* Extra content slot */}
        {children}

        {/* Process */}
        {process && process.length > 0 && (
          <div className="mb-12">
            <h2 className={`${tw.h2} mb-6`}>Our Process</h2>
            <div className="flex flex-col gap-3">
              {process.map((step, i) => (
                <div key={i} className="flex items-start gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 font-display text-sm font-bold text-amber-400">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <p className="mb-1 text-sm font-semibold text-white">{step.title}</p>
                    <p className="text-xs leading-relaxed text-slate-500">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-amber-500/20 bg-amber-500/5 px-6 py-8 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-display text-lg font-bold text-white">Ready to start your project?</h3>
            <p className="mt-1 text-sm text-slate-400">Contact Nadeem Architect for a free consultation — 0300 7378028</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className={`${tw.btnPrimary} shrink-0 bg-amber-500 hover:bg-amber-600`}>
              Get Free Quote <ArrowRight size={14} />
            </Link>
            <a href="tel:+923007378028" className={`${tw.btnOutline} shrink-0 border-amber-500/30 text-amber-400 hover:border-amber-400`}>
              <Phone size={14} /> Call Now
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
