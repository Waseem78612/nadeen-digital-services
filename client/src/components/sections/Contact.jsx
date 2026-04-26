import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import ContactForm from '../ui/ContactForm.jsx';
import { tw } from '../../utils/cn.js';

const INFO = [
  { icon:MapPin, label:'Address',      value:'Nadeem Arcade Builder, near Multan Road, Abdullahkeem, Punjab 36080', href: null,                         itemprop:'address' },
  { icon:Phone,  label:'Phone',        value:'+92 300 737 8028',           href:'tel:+923007378028',             itemprop:'telephone' },
  { icon:Mail,   label:'Email',        value:'info@nadeemdigital.pk',      href:'mailto:info@nadeemdigital.pk', itemprop:'email' },
  { icon:Clock,  label:'Opening Hours',value:'Mon–Sat: 9:00 AM – 8:00 PM',href: null,                          itemprop:'openingHours', content:'Mo-Sa 09:00-20:00' },
];

export default function ContactSection() {
  return (
    <section
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6"
      aria-labelledby="contact-heading"
      itemScope
      itemType="https://schema.org/LocalBusiness"
    >
      {/* Hidden structured data for contact page LocalBusiness */}
      <meta itemProp="name" content="Nadeem Digital Services" />
      <meta itemProp="url" content="https://nadeemdigital.pk" />
      <meta itemProp="priceRange" content="$$" />

      <div className="mb-10 text-center">
        <p className={tw.sectionTag} aria-hidden>Get In Touch</p>
        <h2 id="contact-heading" className={`${tw.h2} mt-2`}>
          Contact Us in Abdullahkeem
        </h2>
        <p className="mt-3 text-sm text-slate-400">
          Visit our office near Multan Road or send us a message — we respond within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Contact info — NAP consistency */}
        <div className="flex flex-col gap-3">
          {INFO.map(({ icon:Icon, label, value, href, itemprop, content }) => (
            <div
              key={label}
              className="flex items-start gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/10">
                <Icon size={15} className="text-sky-500" aria-hidden />
              </div>
              <div>
                <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
                {href ? (
                  <a
                    href={href}
                    className="text-sm font-medium text-slate-200 transition hover:text-sky-400"
                    itemProp={itemprop}
                    aria-label={`${label}: ${value}`}
                  >
                    {value}
                  </a>
                ) : (
                  <p
                    className="text-sm font-medium text-slate-200"
                    itemProp={itemprop}
                    content={content}
                  >
                    {value}
                  </p>
                )}
              </div>
            </div>
          ))}

          {/* Google Maps embed — Local SEO signal */}
          <div
            className="h-44 overflow-hidden rounded-xl border border-slate-800"
            aria-label="Nadeem Digital Services location on Google Maps"
          >
            <iframe
              title="Nadeem Digital Services — Abdullahkeem, near Multan Road"
              src="https://maps.google.com/maps?q=Abdullahkeem+Punjab+Pakistan&output=embed"
              className="h-full w-full opacity-60 grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Contact form */}
        <div
          className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
          itemScope
          itemType="https://schema.org/ContactPoint"
        >
          <meta itemProp="contactType" content="customer service" />
          <meta itemProp="availableLanguage" content="English, Urdu" />
          <h3 className={`${tw.h3} mb-2`}>Send Us a Message</h3>
          <p className="mb-5 text-sm text-slate-400">
            Get a free quote for web design, SEO, CCTV, printing or any other service.
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
