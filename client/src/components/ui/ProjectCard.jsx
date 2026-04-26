import { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn.js';

export default function ProjectCard({ title, type, tag, image, hoverText, to }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={to}
      className="group relative block overflow-hidden rounded-2xl border border-slate-800 bg-slate-900"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`View ${title} project details`}
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className={cn('h-full w-full object-cover transition-transform duration-500', hovered ? 'scale-110' : 'scale-100')}
          loading="lazy"
        />
      </div>

      {/* Hover overlay with description */}
      <div className={cn(
        'absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/60 to-transparent p-5 transition-opacity duration-300',
        hovered ? 'opacity-100' : 'opacity-0'
      )}>
        <span className="mb-1.5 inline-block self-start rounded-full bg-amber-500/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          {tag}
        </span>
        <h3 className="font-display mb-2 text-[15px] font-bold text-white">{title}</h3>
        <p className="text-xs leading-relaxed text-slate-300">{hoverText}</p>
      </div>

      {/* Always visible bottom bar */}
      <div className={cn(
        'absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 transition-opacity duration-300',
        hovered ? 'opacity-0' : 'opacity-100'
      )}>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{type}</span>
        <h3 className="font-display text-sm font-bold text-white mt-0.5">{title}</h3>
      </div>
    </Link>
  );
}
