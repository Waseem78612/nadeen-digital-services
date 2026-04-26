import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import authRoutes    from './routes/authRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import errorHandler  from './middleware/errorHandler.js';
import seoHeaders    from './middleware/seoHeaders.js';
import { apiLimiter } from './middleware/rateLimiter.js';

const app  = express();
const PORT = process.env.PORT || 5000;

connectDB();

// ── Security & SEO headers ─────────────────────────────────
app.use(helmet({ contentSecurityPolicy: false })); // We manage CSP manually
app.use(seoHeaders);

// ── Performance ────────────────────────────────────────────
app.use(compression({
  level: 6,        // Good balance of speed vs compression ratio
  threshold: 1024, // Only compress responses > 1KB
  filter: (req, res) => {
    if (req.headers['x-no-compression']) return false;
    return compression.filter(req, res);
  },
}));

// ── CORS ───────────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));

// ── Body parsing ───────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

// ── Rate limiting ──────────────────────────────────────────
app.use('/api', apiLimiter);

// ── Routes ─────────────────────────────────────────────────
app.get('/api/health', (req, res) =>
  res.json({ status: 'ok', service: 'Nadeem Digital Services API', version: '2.0' })
);
app.use('/api/auth',     authRoutes);
app.use('/api/contact',  contactRoutes);
app.use('/api/services', serviceRoutes);

// ── Error handler ──────────────────────────────────────────
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server: http://localhost:${PORT}`);
  console.log(`📧 Admin: ${process.env.ADMIN_EMAIL}`);
  console.log(`🌐 Client: ${process.env.CLIENT_URL}`);
});
