# Student Registration Portal (Node.js + Express)

Demonstrates: routing, middleware, static files, form processing, server-side validation, error handling, cloud deployment.

## Run locally
```bash
npm install
npm start          # http://localhost:3000
```

## Structure
```
server.js                  app setup, global middleware, mounting routers
middleware/logger.js       custom request logger
middleware/errorHandler.js 404 + central error handler
routes/pages.js            /, /about, /health, /crash
routes/students.js         form routes (GET/POST), router.param, search
routes/api.js              JSON REST API
validators/                express-validator rules
models/store.js            JSON-file data store
views/ public/             EJS templates, CSS, JS
```

## Routes
| Method | Path | Purpose |
|---|---|---|
| GET | / , /about | pages |
| GET/POST | /students/register | show form / validate & save |
| GET | /students?q= | list & search |
| GET | /students/:id | detail |
| POST | /students/:id/delete | delete |
| GET/POST | /api/students | JSON list / create (422 on invalid) |
| GET/DELETE | /api/students/:id | JSON detail / delete |
| GET | /health | health check |

## Deploy on Render
1. Push this folder to a GitHub repo.
2. Render dashboard -> New -> Web Service -> connect the repo.
3. Build command `npm install`, start command `npm start` (or use the included `render.yaml` Blueprint).
4. Set env `NODE_ENV=production`. Render supplies `PORT` automatically.
5. Open the generated `https://<name>.onrender.com` URL.

Railway: New Project -> Deploy from GitHub; it detects `npm start`. 
Note: free tiers have an ephemeral filesystem, so JSON data resets on redeploy; use MongoDB Atlas / PostgreSQL for persistence.
