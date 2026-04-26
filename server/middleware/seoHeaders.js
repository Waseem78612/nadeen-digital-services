/**
 * SEO & Security Headers Middleware
 * - HSTS: tells Google the site is HTTPS-only (ranking signal)
 * - X-Content-Type-Options: prevents MIME sniffing attacks
 * - Referrer-Policy: controls referrer data in analytics
 * - Permissions-Policy: signals privacy compliance
 * All of these contribute to Google's Page Experience signals.
 */
const seoHeaders = (req, res, next) => {
  // HTTPS enforcement signal for Google
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  // Prevent MIME type confusion attacks
  res.setHeader('X-Content-Type-Options', 'nosniff');
  // Control referrer data passed to analytics
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  // Disable unnecessary browser features
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(self)');
  // Allow Google to embed Maps (needed for contact page map)
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');

  next();
};

export default seoHeaders;
