'use strict';
const express = require('express');
const router = express.Router();
const store = require('../models/store');
const { studentRules, collectErrors, COURSES } = require('../validators/studentValidator');
const { HttpError } = require('../middleware/errorHandler');

// Route parameter middleware: loads the student or raises 404
router.param('id', (req, res, next, id) => {
  const student = store.find(id);
  if (!student) return next(new HttpError(404, 'Student not found'));
  req.student = student;
  next();
});

// List + search (query string: /students?q=ravi)
router.get('/', (req, res) => {
  const q = (req.query.q || '').trim();
  res.render('students', { title: 'Students', students: store.all(q), q, flash: req.query.msg });
});

// Show form
router.get('/register', (req, res) => {
  res.render('register', { title: 'Register', courses: COURSES, errors: {}, values: {} });
});

// Process form: validate -> re-render with errors OR save and redirect (PRG pattern)
router.post('/register', studentRules, (req, res) => {
  const errors = collectErrors(req);
  if (errors) {
    return res.status(422).render('register', { title: 'Register', courses: COURSES, errors, values: req.body });
  }
  const { name, email, age, phone, course } = req.body;
  const student = store.create({ name, email, age, phone, course });
  res.redirect(`/students/${student.id}?msg=registered`);
});

router.get('/:id', (req, res) => {
  res.render('student', { title: req.student.name, student: req.student, flash: req.query.msg });
});

// HTML forms only support GET/POST, so delete uses POST
router.post('/:id/delete', (req, res) => {
  store.remove(req.student.id);
  res.redirect('/students?msg=deleted');
});

module.exports = router;
