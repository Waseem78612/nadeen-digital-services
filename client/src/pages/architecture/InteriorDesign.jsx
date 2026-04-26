import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Phone, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { tw, cn } from '../../utils/cn.js';

// ── Gallery sections ──────────────────────────────────────
const SECTIONS = [
  {
    id: 'bedroom',
    label: '🛏️ Bedrooms',
    title: 'Bedroom Interior Design',
    items: [
      { img:'/projects/bed-01-1.jpg',  title:'Master Bedroom — Travertine Feature Wall',          tag:'Master Bedroom',    desc:'Luxury master bedroom with travertine stone headboard panel, flanking dark timber mirrors, brass pendants, track lighting, and oversized abstract artwork.' },
      { img:'/projects/bed-01-1b.jpg', title:'Master Bedroom — Marble & Velvet Feature Wall',     tag:'Master Bedroom',    desc:'Grand master bedroom with marble flanking panels, vertical upholstered headboard, pendant lights, tropical plants, and warm cove ceiling lighting.' },
      { img:'/projects/bed-01-2.jpg',  title:'Bedroom — Dark Panel with Niche Shelf',             tag:'Bedroom Design',    desc:'Contemporary bedroom with charcoal accent wall, recessed illuminated niche shelf, green velvet bench, track lighting, and two-tone stripe rug.' },
      { img:'/projects/bed-01-3.jpg',  title:'Bedroom — Charcoal Feature Wall Night Mode',        tag:'Bedroom Design',    desc:'Same bedroom in night lighting showing the dramatic dark panel wall, cove lighting glow, and green bench foot of bed.' },
      { img:'/projects/bed-01-4.jpg',  title:'Bedroom — Warm Minimal with TV & Sofa',             tag:'Bedroom Design',    desc:'Warm minimalist bedroom with marble-slat TV feature wall, timber media console, sofa seating area, sheer curtains, and pendant light.' },
      { img:'/projects/bed-01-5.jpg',  title:'Bedroom — White Ribbed Panel & Copper Pendants',   tag:'Bedroom Design',    desc:'Contemporary bedroom with white ribbed headboard wall, copper accent strips, matching copper pendant lights, dressing table area, and dark TV wall unit.' },
      { img:'/projects/bed-01-5b.jpg', title:'Bedroom — Copper Pendant Side View',                tag:'Bedroom Design',    desc:'Alternate angle of the copper/white ribbed bedroom showing the dressing mirror area, TV unit, and blue rug with round ottoman.' },
      { img:'/projects/bed-01-6.jpg',  title:'Bedroom — Dark Panel with TV Wall Unit',            tag:'Bedroom Design',    desc:'Bedroom with full dark textured feature wall, integrated TV unit with timber detail, sheer curtains, copper pendant, and navy ottoman.' },
      { img:'/projects/bed-01-7.jpg',  title:'Bedroom — Black Feature Wall with Garden View',     tag:'Master Bedroom',    desc:'Dark luxury bedroom with black feature wall, illuminated niche shelf, green velvet bench, full-height window to garden, and striped timber floor.' },
      { img:'/projects/bed-01-8.jpg',  title:'Bedroom — Charcoal TV Wall with Minimalist Design', tag:'Bedroom Design',    desc:'Minimalist bedroom with full charcoal panel TV feature wall, hidden LED strip, timber door with cane panel, grey ottoman, and sheer curtain wall.' },
      { img:'/projects/bed-01-9.jpg',  title:'Bedroom — Dark TV Wall Feature Panel',            tag:'Bedroom Design',    desc:'Bedroom with full charcoal textured TV feature wall, integrated LED strip below, white media unit, dressing table area with slatted mirror panel, and timber accents.' },
      { img:'/projects/bed-01-10.jpg', title:'Bedroom — Grey Upholstered Panel & Blue Chest',     tag:'Bedroom Design',    desc:'Contemporary bedroom with soft upholstered grey headboard panel flanked by mirrors, blue chest of drawers, floor-to-ceiling window to garden view, and striped rug.' },
    ],
  },
  {
    id: 'bathroom',
    label: '🛁 Bathrooms',
    title: 'Bathroom Interior Design',
    items: [
      { img:'/projects/bath-01-1.jpg', title:'Bathroom — Dressing Room & Shower Suite',           tag:'En-Suite Bathroom',  desc:'En-suite showing walk-in wardrobe with illuminated dark cabinets, round decorative mirror, clothes hanging rail — connecting to a glass shower room with garden plant.' },
      { img:'/projects/bath-01-2.jpg', title:'Luxury Bathroom — Full Glass Shower & Vanity',      tag:'3D Bathroom Render', desc:'Large luxury bathroom with walk-in glass shower enclosure with rain head, wall-hung WC, illuminated niche shelves, black vanity with vessel sink, flowers, and potted tree.' },
      { img:'/projects/bath-01-3.jpg', title:'Luxury Bathroom — Freestanding Bath & Wet Room',    tag:'3D Bathroom Render', desc:'Spacious bathroom with freestanding tub, open wet room shower, illuminated shelved niches, round wall mirror, black marble vanity top, and potted greenery.' },
      { img:'/projects/bath-01-4.jpg', title:'Luxury Bathroom — Wide Angle Full Room View',       tag:'3D Bathroom Render', desc:'Full-room wide angle showing the complete luxury bathroom layout: glass shower, freestanding bath, illuminated niches, round mirror, marble vanity, and biophilic elements.' },
      { img:'/projects/bath-01-5.jpg', title:'Luxury Bathroom — Alternative Lighting Option',     tag:'3D Bathroom Render', desc:'Same bathroom with alternate lighting treatment showing the balance between the wet area, freestanding bath, and vanity zone with different cove lighting warmth.' },
    ],
  },
  {
    id: 'office',
    label: '🏢 Corporate Spaces',
    title: 'Corporate Interior Design',
    items: [
      { img:'/projects/interior-sgc-lobby-1.jpg',      title:'SGC Corporate Lobby — Grand Interior',         tag:'Corporate Lobby',    desc:'Grand SGC reception lobby with LED chandelier, marble chevron floor, living moss wall, gold branded signage, timber slat ceiling, and elevator lobby.' },
      { img:'/projects/interior-sgc-lobby-2.jpg',      title:'SGC Reception — Living Green Wall',            tag:'Corporate Interior',  desc:'SGC reception with branded gold signage on moss feature wall, marble desk, and timber slat ceiling. Premium corporate identity design.' },
      { img:'/projects/interior-sgc-lobby-3.jpg',      title:'SGC Lobby — Double-Height with Staircase',     tag:'Corporate Interior',  desc:'Double-height SGC lobby showing the feature chandelier, marble staircase with planted base, and full reception area.' },
      { img:'/projects/interior-sgc-lobby-4.jpg',      title:'SGC Reception — Compact Entry Design',         tag:'Office Reception',    desc:'SGC compact entry with living wall, marble desk, elevator lobby, and plant accents.' },
      { img:'/projects/interior-sgc-reception-1.jpg',  title:'SGC Office Reception — Track Lit Entry',       tag:'Office Reception',    desc:'SGC reception with track lighting, black marble feature wall, terrazzo floor, and branded desk.' },
      { img:'/projects/interior-sgc-reception-2.jpg',  title:'SGC Reception — Central Front Desk',           tag:'Office Reception',    desc:'Front-on SGC reception desk with branded back wall, terrazzo floor, and open office corridor.' },
      { img:'/projects/interior-office-workspace-1.jpg', title:'Open Plan Office — Biophilic Workspace',     tag:'Office Interior',     desc:'Modern open-plan office with vertical garden, orange accent wall, dual workstations, and glazed partition.' },
      { img:'/projects/interior-exec-office-2.jpg',    title:'Executive Office — Colourful Art & Marble',    tag:'Executive Office',    desc:'Executive office with black marble feature wall, art collection, dark hardwood floor, and garden views.' },
      { img:'/projects/interior-office-exec.jpg',      title:'Executive Office — Premium Design',            tag:'Executive Office',    desc:'Luxury executive office with black marble, garden views, and premium furniture selection.' },
      { img:'/projects/interior-corporate-office.jpg', title:'Corporate Multi-Desk Office',                  tag:'Corporate Office',    desc:'Open-plan corporate office with glass executive room, workstations, and lounge area.' },
      { img:'/projects/interior-meeting-room.jpg',     title:'Executive Meeting Room — Premium',             tag:'Meeting Room',        desc:'Professional meeting room with glass table, white ergonomic chairs, geometric carpet, and TV wall.' },
      { img:'/projects/interior-meeting-room-2.jpg',   title:'Executive Meeting Room — Garden View',         tag:'Meeting Room',        desc:'Meeting room with marble-timber feature wall, full-width tropical garden window, and wall TV.' },
      { img:'/projects/interior-meeting-room-3.jpg',   title:'Executive Meeting Room — Alternate View',      tag:'Meeting Room',        desc:'Same meeting room alternate angle showing geometric window wall and lounge sofa area.' },
    ],
  },
  {
    id: 'restaurant',
    label: '🍽️ Restaurant',
    title: 'Restaurant Interior Design',
    items: [
      { img:'/projects/interior-restaurant-1.jpg', title:'Restaurant — Biophilic Dining Design',  tag:'Restaurant Interior', desc:'Contemporary restaurant with timber-slat ceiling, green velvet seating, floor-to-ceiling glazing, hanging plants, and mezzanine level.' },
      { img:'/projects/interior-restaurant-2.jpg', title:'Restaurant — Green Dining Room',         tag:'Restaurant Interior', desc:'Restaurant dining room with lush plant shelf divider, green velvet chairs, timber tables, pendant lights, and host desk.' },
    ],
  },
  {
    id: 'residential',
    label: '🏠 Residential',
    title: 'Residential Interior Design',
    items: [
      { img:'/projects/interior-render.jpg',           title:'Residential Living & Dining — 3D Render',    tag:'3D Interior Render',   desc:'Open-plan living-dining with marble feature wall, TV unit, bookshelf, designer dining chairs, and pendant lighting.' },
      { img:'/projects/interior-dining-pool.jpg',      title:'Open Plan Dining with Pool Terrace',          tag:'Interior & Pool',      desc:'Seamless indoor-outdoor dining space with timber pool deck, pendant lighting, and tropical garden.' },
      { img:'/projects/interior-stair-garden.jpg',     title:'Double-Height Staircase & Garden',            tag:'Interior Architecture', desc:'Dramatic double-height staircase with glass balustrade, planted tree, marble floor, and garden views.' },
      { img:'/projects/interior-terrace-courtyard.jpg', title:'Villa Terrace & Minimalist Courtyard',       tag:'Outdoor Design',       desc:'Stone villa terrace with timber ceiling, poolside lounge. Plus minimalist courtyard with concrete floating platforms.' },
      { img:'/projects/interior-bathroom.jpg',         title:'Luxury Bathrooms — Garden View',              tag:'Residential Interior', desc:'Two luxury bathroom designs with freestanding tubs, floor-to-ceiling garden windows.' },
      { img:'/projects/interior-gym-2.jpg',            title:'Home Gym — Full 3D Design',                   tag:'Home Gym',             desc:'Complete home gym with yellow brick motivation wall, fitness equipment, and wooden panel accents.' },
      { img:'/projects/interior-gym-3.jpg',            title:'Home Gym — Equipment Zone',                   tag:'Home Gym',             desc:'Home gym showing barbell zone, treadmill, motivational wall, and mirror installation.' },
      { img:'/projects/house-gf-living-v1.jpg', title:'Classic House — Grand Double-Height Living Room', tag:'Residential Interior', desc:'Grand double-height living room with crystal chandelier, ornate balustrade mezzanine, classical white millwork, illuminated shelving, and Chesterfield sofa.' },
      { img:'/projects/house-gf-dining.jpg',     title:'Classic House — Formal Dining Room',            tag:'Residential Interior', desc:'Formal dining with 8-seat walnut table, mirrored back wall with chandelier reflection, white classical millwork, and dark marble floor border.' },
      { img:'/projects/house-gf-drawing.jpg',    title:'Classic House — Drawing Room',                  tag:'Residential Interior', desc:'Drawing room with Chesterfield leather sofas, travertine feature wall, gold pendant chandelier, tropical plants, and ceiling fan.' },
      { img:'/projects/house-gf-staircase.jpg',  title:'Classic House — Grand Staircase',               tag:'Residential Interior', desc:'Grand staircase with ornate wrought-iron balustrade, marble treads, white classical wall panel mouldings, LED step lighting, and dark marble floor.' },
      { img:'/projects/house-ff-lounge.jpg',     title:'Classic House — First Floor Lounge',            tag:'Residential Interior', desc:'First floor lounge with Chesterfield leather sofas, gold-black pendant chandelier, classical wall panels, and ceiling fans.' },
    ],
  },
];

export default function InteriorDesignPage() {
  const [activeTab, setActiveTab] = useState('bedroom');
  const [lb, setLb] = useState(null);
  const [lbSection, setLbSection] = useState(null);

  const currentSection = SECTIONS.find(s => s.id === activeTab);
  const allItems = currentSection?.items || [];

  const openLb = (sectionId, idx) => { setLbSection(sectionId); setLb(idx); };
  const closeLb = () => { setLb(null); setLbSection(null); };
  const lbItems = lbSection ? SECTIONS.find(s => s.id === lbSection)?.items || [] : [];

  return (
    <>
      <Helmet>
        <title>Interior Design Services | Nadeem Architect — Abdullahkeem</title>
        <meta name="description" content="Professional interior design — bedrooms, bathrooms, corporate lobbies, executive offices, restaurants & residential spaces. 3D renders by Nadeem Architect Abdullahkeem near Multan Road." />
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Link to="/services" className="mb-8 inline-flex items-center gap-1.5 text-sm text-slate-500 transition hover:text-amber-400">
          <ArrowLeft size={14} /> Back to Services
        </Link>

        <div className="mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-amber-400">Interior Architecture</p>
          <h1 className={`${tw.h1} mb-4`}>Interior Design Services</h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-400">
            From luxury bedrooms and spa-quality bathrooms to grand corporate lobbies and restaurant interiors — we deliver stunning 3D renders before construction begins.
          </p>
        </div>

        {/* Feature cards */}
        <div className="mb-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            {icon:'🛏️',title:'Bedrooms'},
            {icon:'🛁',title:'Bathrooms'},
            {icon:'🏢',title:'Corporate Spaces'},
            {icon:'🍽️',title:'Restaurants'},
            {icon:'🏠',title:'Residential'},
            {icon:'💪',title:'Home Gyms'},
          ].map(f => (
            <div key={f.title} className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900 p-4 text-center">
              <div className="mb-2 text-2xl">{f.icon}</div>
              <p className="text-xs font-semibold text-white">{f.title}</p>
            </div>
          ))}
        </div>

        {/* Tab navigation */}
        <div className="mb-8 flex flex-wrap gap-2 border-b border-slate-800 pb-4">
          {SECTIONS.map(s => (
            <button key={s.id} onClick={() => setActiveTab(s.id)}
              className={cn(
                'rounded-xl px-4 py-2 text-sm font-semibold transition',
                activeTab === s.id
                  ? 'bg-amber-500 text-white'
                  : 'border border-slate-700 text-slate-400 hover:border-amber-500/40 hover:text-white'
              )}>
              {s.label}
            </button>
          ))}
        </div>

        {/* Section title */}
        <div className="mb-6">
          <h2 className={`${tw.h2} mb-1`}>{currentSection?.title}</h2>
          <p className="text-sm text-slate-400">{allItems.length} projects — click any image to view full size</p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-12">
          {allItems.map((item, idx) => (
            <div key={idx}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-slate-800 bg-slate-900"
              onClick={() => openLb(activeTab, idx)}>
              <div className="aspect-[4/3] overflow-hidden">
                <img src={item.img} alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy" />
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="mb-1.5 self-start rounded-full bg-amber-500/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  {item.tag}
                </span>
                <h3 className="font-display mb-1 text-[13px] font-bold text-white">{item.title}</h3>
                <p className="text-xs leading-relaxed text-slate-300">{item.desc}</p>
              </div>
              {/* Always visible label */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 transition-opacity duration-300 group-hover:opacity-0">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{item.tag}</p>
                <p className="font-display text-sm font-bold text-white mt-0.5">{item.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-amber-500/20 bg-amber-500/5 px-6 py-8 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-display text-lg font-bold text-white">Ready to transform your space?</h3>
            <p className="mt-1 text-sm text-slate-400">Contact Nadeem Architect for a free interior design consultation — 0300 7378028</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600">
              Get Free Quote <ArrowRight size={14} />
            </Link>
            <a href="tel:+923007378028" className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 px-5 py-3 text-sm font-medium text-amber-400 transition hover:border-amber-400">
              <Phone size={14} /> 0300 7378028
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lb !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4" onClick={closeLb}>
          <button onClick={e => { e.stopPropagation(); setLb(i => i === 0 ? lbItems.length - 1 : i - 1); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-xl bg-white/10 p-3 text-white hover:bg-white/20">
            <ChevronLeft size={24} />
          </button>
          <img src={lbItems[lb].img} alt={lbItems[lb].title}
            className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
            onClick={e => e.stopPropagation()} />
          <button onClick={closeLb}
            className="absolute right-4 top-4 rounded-xl bg-white/10 p-2 text-white hover:bg-white/20">
            <X size={20} />
          </button>
          <button onClick={e => { e.stopPropagation(); setLb(i => i === lbItems.length - 1 ? 0 : i + 1); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-xl bg-white/10 p-3 text-white hover:bg-white/20">
            <ChevronRight size={24} />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-xl bg-black/70 px-4 py-2 text-center">
            <p className="text-sm font-semibold text-white">{lbItems[lb].title}</p>
            <p className="text-xs text-slate-400">{lb + 1} / {lbItems.length}</p>
          </div>
        </div>
      )}
    </>
  );
}
