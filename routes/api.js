'use strict';
// JSON REST API: demonstrates request/response handling with status codes
const express = require('express');
const router = express.Router();
const store = require('../models/store');
const { studentRules, collectErrors } = require('../validators/studentValidator');

router.get('/', (req, res) => res.json(store.all(req.query.q)));

router.get('/:id', (req, res) => {
  const s = store.find(req.params.id);
  if (!s) return res.status(404).json({ error: 'Student not found' });
  res.json(s);
});

// For JSON clients, "terms" is implied, so inject it before validation
router.post('/', (req, res, next) => { req.body.terms = 'on'; next(); }, studentRules, (req, res) => {
  const errors = collectErrors(req);
  if (errors) return res.status(422).json({ errors });
  const { name, email, age, phone, course } = req.body;
  res.status(201).json(store.create({ name, email, age, phone, course }));
});

router.delete('/:id', (req, res) => {
  if (!store.remove(req.params.id)) return res.status(404).json({ error: 'Student not found' });
  res.status(204).end();
});

module.exports = router;
