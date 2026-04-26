# 🚀 Nadeem Digital Services — Setup Guide

## 📧 Email Setup (REQUIRED for Forgot Password to work)

The forgot password feature sends reset emails using your Gmail account.
You **cannot** use your real Gmail password — you must use an **App Password**.

### Step-by-Step Gmail App Password Setup:

1. Go to: https://myaccount.google.com/security
2. Make sure **2-Step Verification** is ON (enable it if not)
3. Search for **"App Passwords"** in the search bar
4. Select app: **Mail** | Select device: **Other** → type "Nadeem Digital"
5. Click **Generate** — you'll get a **16-character password** like: `abcd efgh ijkl mnop`
6. Copy it (without spaces) into your `.env` file

### Update `server/.env`:
```env
EMAIL_USER=waseem2gk@gmail.com        ← your Gmail
EMAIL_PASS=abcdefghijklmnop           ← 16-char App Password (no spaces)
ADMIN_EMAIL=waseem2gk@gmail.com       ← where contact form notifications go
```

### How it works:
- **Forgot password** → Email goes to whatever address the user registered with
- **Contact form** → Email goes to ADMIN_EMAIL (your inbox)
- **Emails send FROM** your Gmail TO any address (your own or other users)

### Test it:
```bash
cd server && npm run dev
```
On startup you'll see:
- ✅ `Email ready — sending from: waseem2gk@gmail.com` (working)
- ❌ `Email config error: ...` (fix your App Password)

---

## 🏃 Quick Start

```bash
# Terminal 1 — Backend
cd server
npm install
# Edit .env with your values (especially EMAIL_PASS)
npm run dev

# Terminal 2 — Frontend  
cd client
npm install
npm run dev
```

Open: http://localhost:5173

---

## 🌙 Theme Toggle

- **Default**: Dark mode
- **Toggle**: Click ☰ (hamburger) → Settings → toggle switch
- Preference saved to browser localStorage

---

## 🔑 Create Admin Account

After registering your first account, open MongoDB or run:
```js
// In MongoDB shell or Compass:
db.users.updateOne({ email: "waseem2gk@gmail.com" }, { $set: { role: "admin" } })
```
Then refresh — you'll see the Admin Panel in your dashboard.
