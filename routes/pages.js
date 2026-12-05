'use strict';
const express = require('express');
const router = express.Router();
const store = require('../models/store');

router.get('/', (req, res) => {
  res.render('index', { title: 'Home', total: store.all().length });
});

router.get('/about', (req, res) => res.render('about', { title: 'About' }));

// Health check used by Render/Railway
router.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));

// Demonstrates the 500 error handler
router.get('/crash', () => { throw new Error('Intentional test error'); });

module.exports = router;
