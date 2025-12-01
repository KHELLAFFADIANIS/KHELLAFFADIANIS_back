
Render Deployment Quick Steps
----------------------------

1. Push this repository to GitHub.
2. On Render, create a new Web Service -> Connect to this GitHub repo.
3. Set the Build Command: `npm install`
4. Set the Start Command: `npm start`
5. Add Environment Variables in Render Dashboard (example):
   - MONGO_URI
   - JWT_SECRET
   - ADMIN_EMAIL
   - SENDGRID_API_KEY (optional)
   - CV_URL (optional)
6. Deploy and open the service URL.
7. Use the health check endpoint: GET /_health

Notes:
- To create an initial admin user: `node scripts/seedAdmin.js admin@example.com YourPassword` (run locally or via Render Shell).
- Check Logs on Render for errors.
