import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { tw } from '../utils/cn.js';

export default function NotFound() {
  return (
    <>
      <Helmet>
        {/* noindex on 404 — never waste crawl budget on error pages */}
        <title>Page Not Found | Nadeem Digital Services</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content="This page could not be found. Return to Nadeem Digital Services homepage for web design, SEO and IT services in Abdullahkeem." />
      </Helmet>
      <div
        className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center"
        role="main"
        aria-labelledby="notfound-heading"
      >
        <div className="font-display text-8xl font-extrabold text-sky-500/15 sm:text-9xl" aria-hidden>404</div>
        <h1 id="notfound-heading" className="font-display mt-2 mb-2 text-xl font-bold text-white">
          Page Not Found
        </h1>
        <p className="mb-2 text-sm text-slate-500">The page you're looking for doesn't exist or has moved.</p>
        <p className="mb-6 text-xs text-slate-600">
          Looking for our services? Try{' '}
          <Link to="/services" className="text-sky-400 hover:underline">web design</Link>,{' '}
          <Link to="/services" className="text-sky-400 hover:underline">SEO</Link>, or{' '}
          <Link to="/contact" className="text-sky-400 hover:underline">contact us</Link>.
        </p>
        <Link to="/home" className={tw.btnPrimary}>Back to Home</Link>
      </div>
    </>
  );
}
