import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { tw } from '../../utils/cn.js';

const CATEGORIES = [
  { to:'/projects/houses',          label:'House Projects',          icon:'🏠', count:'20+', img:'/uploads/9f667077-0160-4b62-9cf9-6223189884c8.webp',  desc:'Biophilic villas, floor plans, stair sections, electrical/plumbing/drainage layouts and 3D bedroom, kitchen & living room renders.' },
  { to:'/projects/apartments',       label:'Apartment Projects',      icon:'🏢', count:'12+', img:'/uploads/14cc4f1f-5f3c-43b1-8c2f-8e9ac5c80c55.webp',  desc:'Multi-block concepts, twin-tower facades, classical blocks, basement parking plans and premium apartment interiors.' },
  { to:'/projects/villas',           label:'Villa Projects',          icon:'🏡', count:'10+', img:'/uploads/7b0ff699-842b-4199-b331-ec0142cbfa03.webp',  desc:'Biophilic white villas, classical pool villas, terrace landscapes, colored site plans, neo-classical & contemporary interiors.' },
  { to:'/projects/town-planning',    label:'Town Planning Projects',  icon:'🏙️', count:'5+',  img:'/uploads/4e9b3da6-dfd5-49f8-b26b-379730df4b95.webp',  desc:'Full site plans with road networks, green belts, parking layouts and commercial plot arrangements.' },
  { to:'/projects/office-buildings', label:'Office Buildings',        icon:'🏗️', count:'12+', img:'/uploads/7e5b2c36-bf23-490e-9d29-dcc0e9e5dd14.webp',  desc:'Corner-plot commercial, DG Cement dispatch office, corporate lobbies, executive suites, co-working spaces and gym interiors.' },
  { to:'/projects/hospitals',        label:'Hospital Projects',       icon:'🏥', count:'4+',  img:'/uploads/4b2b1d80-c07c-45b4-9f8a-07f0380c1729.webp',  desc:'Healthcare facility designs with MEP coordination, basement infrastructure and 3D exterior renders.' },
  { to:'/projects/schools',          label:'School Projects',         icon:'🏫', count:'8+',  img:'/uploads/14ba0d46-aae5-4ec4-9e5f-d13997629de9.webp',  desc:'City School DHA Gujranwala & Sargodha Campus — floor plans, traffic analysis, fire escape, labs elevations, drainage and full BOQ.' },
  { to:'/projects/mall-plaza',       label:'Mall & Plaza Projects',   icon:'🏬', count:'3+',  img:'/uploads/4e9b3da6-dfd5-49f8-b26b-379730df4b95.webp',  desc:'Site plans, basement parking, branding walls and commercial architectural designs.' },
  { to:'/projects/boq',              label:'BOQ Projects',            icon:'📊', count:'25+', img:'/uploads/8a372bcf-3c26-4226-a50e-d5fc30dc594c.webp',  desc:'Civil, structural, electrical, plumbing, finishes BOQ and approved materials specifications across institutional and residential projects.' },
];

export default function ProjectsPage() {
  return (
    <>
      <Helmet>
        <title>Architectural Case Studies & Project Portfolio | Nadeem Architect Abdullahkeem</title>
        <meta name="description" content="Explore Nadeem Architect's portfolio — houses, villas, apartments, offices, schools, hospitals, town planning and BOQ projects across Punjab, Pakistan." />
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-12 text-center">
          <p className={tw.sectionTag}>Our Work</p>
          <h1 className={`${tw.h1} mt-2 mb-3`}>Project Case Studies</h1>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-400">
            Explore our complete portfolio — residential, commercial, institutional and infrastructure projects across Punjab, Pakistan.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map(({ to, label, icon, count, img, desc }) => (
            <Link key={to} to={to}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/10">
              <div className="aspect-video overflow-hidden">
                <img src={img} alt={label} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-5">
                <p className="text-xs leading-relaxed text-slate-300">{desc}</p>
                <span className="mt-2 self-start rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white">View Projects →</span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-2xl">{icon}</span>
                  <span className="text-xs font-semibold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full">{count} Projects</span>
                </div>
                <h2 className="font-display text-[15px] font-bold text-white">{label}</h2>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
