
Fadi Portfolio — Backend (Node.js + Express)

This repository contains a ready-to-deploy backend for the Fadi Anis portfolio.
It provides APIs for Contact messages, Projects CRUD, Analytics tracking, CV downloads, and Admin authentication (JWT).

Tech stack:
- Node.js + Express
- MongoDB (Atlas recommended)
- Mongoose
- JWT authentication
- Nodemailer (SendGrid or SMTP optional)
- Ready for Render deployment

--- Quick setup (local)

1. Clone this repo.
2. Copy `.env.example` to `.env` and fill values (MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ...).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start locally:
   ```bash
   npm run dev
   ```
5. The server will run on the PORT (default 5000). Health endpoint: `GET /_health`

--- Deploy on Render

1. Create a new Web Service on https://render.com and connect your GitHub repo.
2. Build command: `npm install`
3. Start command: `npm start`
4. Add environment variables in Render dashboard matching your `.env` (.e.g. MONGO_URI, JWT_SECRET).
5. Deploy — Render will give you a URL like `https://your-service.onrender.com`.
6. Use this URL in your frontend: set `window.__CONTACT_API_URL__ = 'https://your-service.onrender.com'` before loading the frontend JS,
   or update the contact fetch URL accordingly.

--- Endpoints (summary)

- POST /api/contact      -> accepts { name, email, message } and sends email + stores message
- GET  /api/projects     -> public list of projects
- POST /api/projects     -> (auth) create a project
- PUT  /api/projects/:id -> (auth) update project
- DELETE /api/projects/:id -> (auth) delete project
- POST /api/auth/login   -> login admin (returns JWT)
- POST /api/analytics/track -> record page view (public)
- POST /api/cv/download  -> record CV download event and returns CV download URL or increments counter

--- Notes & Security

- Keep `.env` values secret. Don't push them to GitHub.
- Use a strong `JWT_SECRET`.
- For sending emails in production, configure SendGrid (or another SMTP) and add credentials in `SENDGRID_API_KEY` or configure Nodemailer SMTP settings in code.
- After deploy, test contact endpoint with Postman first and check logs in Render if something fails.
