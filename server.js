'use strict';
const path = require('path');
const express = require('express');
const helmet = require('helmet');

const requestLogger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const pageRoutes = require('./routes/pages');
const studentRoutes = require('./routes/students');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000; // cloud platforms inject PORT

// ---- View engine ----
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('trust proxy', 1); // needed behind Render/Railway proxies

// ---- Global middleware (order matters) ----
app.use(helmet());                                   // security headers
app.use(requestLogger);                              // custom logging middleware
app.use(express.static(path.join(__dirname, 'public'))); // static files
app.use(express.urlencoded({ extended: false }));    // parse HTML form bodies
app.use(express.json());                             // parse JSON bodies

// Expose values to every view
app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  res.locals.year = new Date().getFullYear();
  next();
});

// ---- Routes ----
app.use('/', pageRoutes);
app.use('/students', studentRoutes);
app.use('/api/students', apiRoutes);

// ---- Error handling (must be last) ----
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;
