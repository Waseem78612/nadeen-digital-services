import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { tw, cn } from '../../utils/cn.js';
import ProjectCard from './ProjectCard.jsx';

export default function ProjectGallery({ title, subtitle, description, metaDesc, items }) {
  const [lightbox, setLightbox] = useState(null);

  const prev = () => setLightbox(i => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setLightbox(i => (i === items.length - 1 ? 0 : i + 1));

  return (
    <>
      <Helmet>
        <title>{title} | Nadeem Architect — Portfolio</title>
        <meta name="description" content={metaDesc || description} />
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* Back */}
        <Link to="/projects" className="mb-8 inline-flex items-center gap-1.5 text-sm text-slate-500 transition hover:text-amber-400">
          <ArrowLeft size={14} /> Back to Projects
        </Link>

        {/* Header */}
        <div className="mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-amber-400">{subtitle}</p>
          <h1 className={`${tw.h1} mb-4`}>{title}</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-400">{description}</p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 cursor-pointer"
              onClick={() => setLightbox(idx)}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={item.img} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {item.tag && (
                  <span className="mb-2 self-start rounded-full bg-amber-500/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">{item.tag}</span>
                )}
                <h3 className="font-display mb-1.5 text-[14px] font-bold text-white">{item.title}</h3>
                <p className="text-xs leading-relaxed text-slate-300">{item.desc}</p>
              </div>
              {/* Always visible label */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 transition-opacity duration-300 group-hover:opacity-0">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{item.tag}</p>
                <p className="font-display text-sm font-bold text-white mt-0.5">{item.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-amber-500/20 bg-amber-500/5 px-6 py-8 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-display text-lg font-bold text-white">Start your project with us</h3>
            <p className="mt-1 text-sm text-slate-400">15+ years of architectural expertise — Abdullahkeem, near Multan Road</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600">
              Get Free Quote
            </Link>
            <a href="tel:+923007378028" className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 px-5 py-3 text-sm font-medium text-amber-400 transition hover:border-amber-400">
              <Phone size={14} /> 0300 7378028
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4" onClick={() => setLightbox(null)}>
          <button onClick={e => { e.stopPropagation(); prev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-xl bg-white/10 p-3 text-white transition hover:bg-white/20">
            <ChevronLeft size={24} />
          </button>
          <img
            src={items[lightbox].img}
            alt={items[lightbox].title}
            className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
            onClick={e => e.stopPropagation()}
          />
          <button onClick={() => setLightbox(null)}
            className="absolute right-4 top-4 rounded-xl bg-white/10 p-2 text-white transition hover:bg-white/20">
            <X size={20} />
          </button>
          <button onClick={e => { e.stopPropagation(); next(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-xl bg-white/10 p-3 text-white transition hover:bg-white/20">
            <ChevronRight size={24} />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-xl bg-black/70 px-4 py-2 text-center">
            <p className="text-sm font-semibold text-white">{items[lightbox].title}</p>
            <p className="text-xs text-slate-400">{lightbox + 1} / {items.length}</p>
          </div>
        </div>
      )}
    </>
  );
}
