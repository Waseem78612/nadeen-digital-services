# 🚀 Nadeem Digital Services

Full-stack MERN web application for **Nadeem Digital Services**, Abdullahkeem.

**Address:** Nadeem Arcade Builder, near Multan Road, Abdullahkeem, Punjab, Pakistan

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS v4 |
| Routing | React Router v6 |
| SEO | React Helmet Async + Schema.org |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Email | Nodemailer |
| Security | Helmet, Rate Limiting, Express Validator |

---

## 📁 Project Structure

```
nadeem-digital-services/
├── client/          # React Frontend
└── server/          # Express Backend
```

---

## ⚙️ Setup & Installation

### 1. Clone / Extract the project

### 2. Setup Backend
```bash
cd server
npm install
cp .env .env.local    # Edit with your real values
npm run dev
```

### 3. Setup Frontend
```bash
cd client
npm install
npm run dev
```

### 4. Open in Browser
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api/health

---

## 🌙 Dark / Light Mode

- Default is **Dark Mode**
- Click the **☰ hamburger menu** → Settings → toggle **Dark/Light Mode**
- Preference is saved to localStorage

---

## 📧 Email Configuration (server/.env)

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_gmail_app_password   # Use App Password, not real password
ADMIN_EMAIL=where_to_receive@gmail.com
```

> For Gmail: Enable 2FA → Generate App Password → use that as EMAIL_PASS

---

## 🏗️ Build for Production

```bash
# Frontend
cd client && npm run build

# Backend
cd server && npm start
```

---

## 📞 Contact

**Nadeem Digital Services**  
Nadeem Arcade Builder, near Multan Road  
Abdullahkeem, Punjab, Pakistan  
📞 +92 300 123 4567  
✉️ info@nadeemdigital.pk
