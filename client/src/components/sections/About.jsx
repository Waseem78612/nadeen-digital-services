import { Award, Users, Clock, MapPin } from 'lucide-react';
import { tw } from '../../utils/cn.js';

const STATS = [
  { icon: Users,  val:'500+', label:'Happy Clients',    desc:'Served across Abdullahkeem & Punjab' },
  { icon: Clock,  val:'15+',  label:'Years Experience', desc:'Est. 2009, near Multan Road' },
  { icon: Award,  val:'8+',   label:'Services Offered', desc:'All digital needs in one place' },
  { icon: MapPin, val:'1',    label:'Local Office',     desc:'Abdullahkeem, Punjab, Pakistan' },
];

const WHY_US = [
  { icon:'⚡', title:'Fast Delivery',      desc:'We respect your deadlines and deliver on time, every time.' },
  { icon:'💰', title:'Affordable Pricing', desc:'Quality services at fair prices — no hidden charges, ever.' },
  { icon:'🎯', title:'Expert Team',         desc:'Skilled professionals in architecture, web, design, and IT.' },
  { icon:'📍', title:'Locally Trusted',    desc:'500+ clients in Abdullahkeem trust us — walk in any day.' },
];

const TEAM = [
  {
    name:  'Muhammad Nadeem',
    role:  'CEO & Lead Architect',
    img:   '/team/muhammad-nadeem.webp',
    desc:  'Founder and Chief Executive of Nadeem Digital Services. 15+ years of expertise in architectural design, 3D visualisation, BOQ preparation and construction project management for residential, commercial and institutional projects across Punjab.',
    color: 'violet',
  },
  {
    name:  'M Iqbal',
    role:  'AutoCAD Draftsman',
    img:   '/team/m-iqbal.webp',
    desc:  'Senior AutoCAD Draftsman specialising in detailed 2D floor plans, elevations, sections, MEP drawings and construction documentation for residential, school and commercial projects — with precision drafting to international standards.',
    color: 'rose',
  },
  {
    name:  'Adnan Latif',
    role:  'Civil Engineer',
    img:   '/uploads/12ca7962-8224-4680-81c8-3db04e5dc0d2.webp',
    desc:  'B.Sc. Civil Engineer specialising in structural design, detailed BOQ preparation (RCC, brickwork, plaster, tanks), stair sections, floor plan documentation and site supervision for residential and institutional projects across Punjab.',
    color: 'amber',
  },
  {
    name:  'Ali Shair',
    role:  'Electrical Engineer',
    img:   '/uploads/5e889a0a-3a89-46ff-b181-ff81473802ed.webp',
    desc:  'Electrical Engineer specialising in LT switchgear design, distribution boards, circuit point wiring, power cable routing and full electrical BOQ preparation for institutional, residential and commercial projects.',
    color: 'sky',
  },
  {
    name:  'Babar Ali',
    role:  'Mechanical Engineer',
    img:   '/uploads/0f87f59b-d97c-45e9-b707-7650b69c9c55.webp',
    desc:  'Mechanical Engineering expert with extensive expertise in MEP systems, HVAC design, plumbing coordination and construction project management across Punjab.',
    color: 'emerald',
  },
];

const COLOR = {
  violet:  'border-violet-500/30 bg-violet-500/5 text-violet-400',
  rose:    'border-rose-500/30   bg-rose-500/5   text-rose-400',
  amber:   'border-amber-500/30 bg-amber-500/5 text-amber-400',
  sky:     'border-sky-500/30   bg-sky-500/5   text-sky-400',
  emerald: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400',
};

export default function AboutSection() {
  return (
    <>
      {/* ── Who We Are ── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6"
        aria-labelledby="about-heading"
        itemScope itemType="https://schema.org/AboutPage">
        <div className="mb-12 text-center">
          <p className={tw.sectionTag} aria-hidden>Who We Are</p>
          <h2 id="about-heading" className={`${tw.h2} mt-2`}>
            About Nadeem Architect — 15+ Years in Abdullahkeem
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Text */}
          <div className="flex flex-col gap-5">
            <p className="text-[15px] leading-relaxed text-slate-400" itemProp="description">
              <strong className="font-semibold text-amber-400">Nadeem Architectural & Digital Services</strong> is a
              locally owned full-service architectural and digital agency based at{' '}
              <strong className="font-semibold text-white">
                Nadeem Arcade Builder, near Multan Road, Abdullahkeem
              </strong>
              , Punjab, Pakistan — serving clients since 2009.
            </p>
            <p className="text-[15px] leading-relaxed text-slate-400">
              With <strong className="text-white font-medium">15+ years of experience</strong>, we specialise in{' '}
              <strong className="text-slate-300 font-medium">architectural design</strong>,{' '}
              <strong className="text-slate-300 font-medium">interior design</strong>,{' '}
              <strong className="text-slate-300 font-medium">technical drawings</strong>,{' '}
              <strong className="text-slate-300 font-medium">BOQ preparation</strong>,{' '}
              <strong className="text-slate-300 font-medium">web design</strong>, and{' '}
              <strong className="text-slate-300 font-medium">digital marketing</strong> across Punjab.
            </p>
            <p className="text-[15px] leading-relaxed text-slate-400">
              Our multidisciplinary team includes civil, electrical, and mechanical engineers — delivering
              complete project solutions from concept design to construction supervision.
            </p>

            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {WHY_US.map(({ icon, title, desc }) => (
                <div key={title} className="rounded-xl border border-slate-800 bg-slate-800/40 p-4">
                  <div className="mb-2 text-xl" aria-hidden>{icon}</div>
                  <p className="mb-1 text-sm font-semibold text-white">{title}</p>
                  <p className="text-xs leading-relaxed text-slate-500">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map(({ icon: Icon, val, label, desc }) => (
              <div key={label} className="flex flex-col items-center rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">
                <Icon size={22} className="mb-3 text-amber-500" strokeWidth={1.7} aria-hidden />
                <span className="font-display text-3xl font-extrabold text-white">{val}</span>
                <span className="mt-1 text-xs font-semibold text-slate-400">{label}</span>
                <span className="mt-0.5 text-[11px] text-slate-600">{desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* NAP block */}
        <address className="mt-12 not-italic rounded-2xl border border-slate-800 bg-slate-900/50 px-6 py-5"
          itemScope itemType="https://schema.org/LocalBusiness">
          <meta itemProp="name" content="Nadeem Architectural Services" />
          <meta itemProp="telephone" content="+92-300-737-8028" />
          <div className="flex flex-col gap-2 text-sm text-slate-400 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-2">
            <span>
              <strong className="text-slate-300">📍 Address:</strong>{' '}
              <span itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                <span itemProp="streetAddress">Nadeem Arcade Builder, near Multan Road</span>,{' '}
                <span itemProp="addressLocality">Abdullahkeem</span>,{' '}
                <span itemProp="addressRegion">Punjab</span>,{' '}
                <span itemProp="addressCountry">Pakistan</span>
              </span>
            </span>
            <span>
              <strong className="text-slate-300">📞 Phone:</strong>{' '}
              <a href="tel:+923007378028" className="text-amber-400 hover:underline" itemProp="telephone">
                +92 300 737 8028
              </a>
            </span>
            <span>
              <strong className="text-slate-300">🕒 Hours:</strong>{' '}
              <span itemProp="openingHours" content="Mo-Sa 09:00-20:00">Mon–Sat 9:00 AM – 8:00 PM</span>
            </span>
          </div>
        </address>
      </section>

      {/* ── Our Team ── */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6" aria-labelledby="team-heading">
        <div className="mb-10 text-center">
          <p className={tw.sectionTag}>Meet the Experts</p>
          <h2 id="team-heading" className={`${tw.h2} mt-2`}>Our Engineering Team</h2>
          <p className="mt-3 mx-auto max-w-lg text-sm leading-relaxed text-slate-400">
            A multidisciplinary team of civil, electrical, and mechanical engineers with 15+ years of combined expertise across Punjab.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {TEAM.map(({ name, role, img, desc, color }) => (
            <div key={name}
              className={`flex flex-col items-center rounded-2xl border p-6 text-center ${COLOR[color]}`}>
              {/* Photo */}
              <div className="mb-4 h-28 w-28 overflow-hidden rounded-full border-4 border-current/20 bg-slate-800">
                <img
                  src={img}
                  alt={`${name} — ${role}`}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              {/* Info */}
              <h3 className="font-display text-lg font-bold text-white">{name}</h3>
              <p className={`mt-1 mb-3 text-xs font-bold uppercase tracking-widest`}>{role}</p>
              <div className={`mb-3 h-px w-12 rounded-full bg-current opacity-30`} />
              <p className="text-xs leading-relaxed text-slate-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
