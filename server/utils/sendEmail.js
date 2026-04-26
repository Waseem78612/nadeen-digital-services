import nodemailer from 'nodemailer';

/**
 * Creates a verified transporter.
 * Gmail SMTP setup requires:
 * 1. Enable 2-Step Verification on your Google account
 * 2. Generate an App Password: Google Account → Security → App Passwords
 * 3. Set EMAIL_USER=waseem2gk@gmail.com and EMAIL_PASS=<16-char app password>
 *
 * The email goes to ANY gmail address — your own or other users.
 * nodemailer sends FROM your gmail TO whoever you specify.
 */
const createTransporter = () => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: false, // true for port 465, false for 587 with STARTTLS
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS, // Must be Gmail App Password, NOT your real password
    },
    tls: {
      rejectUnauthorized: false, // allow self-signed certs in dev
    },
  });
  return transporter;
};

// Verify SMTP connection on server start (called from server.js)
export const verifyEmailConfig = async () => {
  if (!process.env.EMAIL_USER || process.env.EMAIL_USER === 'your@gmail.com') {
    console.warn('⚠️  EMAIL not configured. Set EMAIL_USER and EMAIL_PASS in .env');
    return false;
  }
  try {
    const t = createTransporter();
    await t.verify();
    console.log(`✅ Email ready — sending from: ${process.env.EMAIL_USER}`);
    return true;
  } catch (err) {
    console.error('❌ Email config error:', err.message);
    console.error('   → Make sure EMAIL_PASS is a Gmail App Password (not your real password)');
    console.error('   → Get App Password: Google Account → Security → 2-Step Verification → App Passwords');
    return false;
  }
};

/**
 * Generic send — used by password reset, welcome, etc.
 * Sends FROM your EMAIL_USER TO any email address (including other gmail accounts).
 */
export const sendEmail = async ({ to, subject, html }) => {
  if (!process.env.EMAIL_USER || process.env.EMAIL_USER === 'your@gmail.com') {
    throw new Error('Email not configured. Set EMAIL_USER and EMAIL_PASS in server/.env');
  }
  const transporter = createTransporter();
  const info = await transporter.sendMail({
    from: `"Nadeem Digital Services" <${process.env.EMAIL_USER}>`,
    to,   // ← This is the recipient — any email, e.g. waseem2gk@gmail.com or any other user
    subject,
    html,
  });
  console.log(`📧 Email sent to ${to} — MessageID: ${info.messageId}`);
  return info;
};

/**
 * Sends password reset email to the user's registered email address.
 * Works for ANY user with any email — your gmail or someone else's.
 */
export const sendPasswordResetEmail = async ({ name, email, resetURL }) => {
  return sendEmail({
    to: email, // ← Goes directly to the user's email (e.g. waseem2gk@gmail.com)
    subject: 'Reset Your Password — Nadeem Digital Services',
    html: `
      <div style="font-family:'DM Sans',sans-serif;max-width:560px;margin:auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0">
        <div style="background:linear-gradient(135deg,#0ea5e9,#0284c7);padding:32px 28px">
          <h1 style="color:#fff;margin:0;font-size:22px;font-weight:700">🔐 Reset Your Password</h1>
          <p style="color:rgba(255,255,255,0.85);margin:6px 0 0;font-size:14px">Nadeem Digital Services</p>
        </div>
        <div style="padding:28px">
          <p style="font-size:15px;color:#1e293b;margin:0 0 16px">Hi <strong>${name}</strong>,</p>
          <p style="font-size:14px;color:#475569;line-height:1.7;margin:0 0 24px">
            We received a request to reset the password for your Nadeem Digital Services account.
            Click the button below — this link expires in <strong>10 minutes</strong>.
          </p>
          <div style="text-align:center;margin:28px 0">
            <a href="${resetURL}"
               style="display:inline-block;padding:14px 32px;background:#0ea5e9;color:#fff;border-radius:10px;text-decoration:none;font-weight:700;font-size:15px;letter-spacing:0.3px">
              Reset Password
            </a>
          </div>
          <p style="font-size:13px;color:#94a3b8;line-height:1.6;margin:0 0 8px">
            Or copy and paste this link into your browser:
          </p>
          <p style="font-size:12px;color:#0ea5e9;word-break:break-all;margin:0 0 24px">${resetURL}</p>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0" />
          <p style="font-size:12px;color:#94a3b8;margin:0">
            If you didn't request this, you can safely ignore this email. Your password won't change.
          </p>
        </div>
        <div style="background:#f8fafc;padding:16px 28px;border-top:1px solid #e2e8f0">
          <p style="font-size:12px;color:#94a3b8;margin:0">
            📍 Nadeem Arcade Builder, near Multan Road, Abdullahkeem &nbsp;|&nbsp; 📞 +92 300 123 4567
          </p>
        </div>
      </div>
    `,
  });
};

/**
 * Contact form — sends notification to admin, confirmation to visitor.
 */
export const sendContactEmail = async ({ name, email, phone, service, message }) => {
  const transporter = createTransporter();

  // 1️⃣ Notify admin (replyTo = visitor so hitting Reply goes to them)
  await transporter.sendMail({
    from: `"Nadeem Digital Services" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    replyTo: `"${name}" <${email}>`,
    subject: `New Inquiry from ${name}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:24px">
        <div style="background:#0ea5e9;padding:20px 24px;border-radius:12px 12px 0 0">
          <h2 style="color:#fff;margin:0;font-size:20px">📩 New Contact Submission</h2>
        </div>
        <div style="border:1px solid #e2e8f0;border-top:none;border-radius:0 0 12px 12px;padding:24px">
          <table style="width:100%;border-collapse:collapse;font-size:14px">
            <tr style="border-bottom:1px solid #f1f5f9"><td style="padding:10px 8px;font-weight:600;color:#64748b;width:28%">Name</td><td style="padding:10px 8px;color:#0f172a">${name}</td></tr>
            <tr style="border-bottom:1px solid #f1f5f9"><td style="padding:10px 8px;font-weight:600;color:#64748b">Email</td><td style="padding:10px 8px"><a href="mailto:${email}" style="color:#0ea5e9">${email}</a></td></tr>
            <tr style="border-bottom:1px solid #f1f5f9"><td style="padding:10px 8px;font-weight:600;color:#64748b">Phone</td><td style="padding:10px 8px;color:#0f172a">${phone || 'Not provided'}</td></tr>
            <tr style="border-bottom:1px solid #f1f5f9"><td style="padding:10px 8px;font-weight:600;color:#64748b">Service</td><td style="padding:10px 8px;color:#0f172a">${service || 'Not specified'}</td></tr>
            <tr><td style="padding:10px 8px;font-weight:600;color:#64748b;vertical-align:top">Message</td><td style="padding:10px 8px;color:#0f172a;line-height:1.6">${message}</td></tr>
          </table>
          <div style="margin-top:16px;padding:12px;background:#f0f9ff;border-radius:8px;font-size:13px;color:#0369a1">
            💡 Hit <strong>Reply</strong> to respond directly to ${name}
          </div>
        </div>
      </div>`,
  });

  // 2️⃣ Auto-confirmation to visitor
  await transporter.sendMail({
    from: `"Nadeem Digital Services" <${process.env.EMAIL_USER}>`,
    to: `"${name}" <${email}>`,
    subject: `We received your message — Nadeem Digital Services`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:auto">
        <div style="background:#0ea5e9;padding:24px;border-radius:12px 12px 0 0">
          <h2 style="color:#fff;margin:0">✅ Message Received!</h2>
        </div>
        <div style="border:1px solid #e2e8f0;border-top:none;border-radius:0 0 12px 12px;padding:24px">
          <p style="color:#1e293b">Dear <strong>${name}</strong>,</p>
          <p style="color:#475569;line-height:1.7">Thank you for contacting Nadeem Digital Services. We'll get back to you within <strong>24 hours</strong>.</p>
          <div style="background:#0f172a;border-radius:10px;padding:16px;margin-top:16px;font-size:13px;color:#94a3b8">
            <p style="margin:4px 0">📍 Nadeem Arcade Builder, near Multan Road, Abdullahkeem</p>
            <p style="margin:4px 0">📞 +92 300 123 4567</p>
            <p style="margin:4px 0">🕒 Mon–Sat: 9:00 AM – 8:00 PM</p>
          </div>
        </div>
      </div>`,
  });
};
