# Student Registration Portal (Node.js + Express)

Demonstrates: routing, middleware, static files, form processing, server-side validation, error handling, cloud deployment.

## Run locally
```bash
npm install
npm start
```

Open: http://localhost:3000

## Structure
- `server.js` – App setup and middleware
- `middleware/logger.js` – Custom request logger
- `middleware/errorHandler.js` – Error handling
- `routes/pages.js` – Page routes
- `routes/students.js` – Stude-nt registration routes
- `routes/api.js` – JSON REST API
- `validators/` – Validation rules
- `models/store.js` – Data storage
- `views/` and `public/` – EJS templates, CSS and JavaScript

## Deploy on Render
1. Push the project to GitHub.
2. Open Render dashboard.
3. Select New → Web Service.
4. Connect your GitHub repository.
5. Build command: `npm install`
6. Start command: `npm start`
7. Deploy your application.