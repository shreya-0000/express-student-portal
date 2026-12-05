'use strict';
const { body, validationResult } = require('express-validator');
const store = require('../models/store');

const COURSES = ['Computer Engineering', 'Information Technology', 'Electronics', 'Mechanical', 'Civil'];

const studentRules = [
  body('name').trim().notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be 2-50 characters')
    .matches(/^[A-Za-z][A-Za-z .'-]*$/).withMessage('Name may contain only letters, spaces, . \' -')
    .escape(),
  body('email').trim().notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Enter a valid email address').normalizeEmail()
    .custom(v => { if (store.findByEmail(v)) throw new Error('This email is already registered'); return true; }),
  body('age').notEmpty().withMessage('Age is required')
    .isInt({ min: 16, max: 60 }).withMessage('Age must be a whole number between 16 and 60').toInt(),
  body('phone').trim().notEmpty().withMessage('Phone is required')
    .matches(/^[6-9]\d{9}$/).withMessage('Enter a valid 10-digit Indian mobile number'),
  body('course').isIn(COURSES).withMessage('Select a valid course'),
  body('terms').equals('on').withMessage('You must accept the terms')
];

// Returns an object { field: message } or null
function collectErrors(req) {
  const result = validationResult(req);
  if (result.isEmpty()) return null;
  return result.array().reduce((acc, e) => { if (!acc[e.path]) acc[e.path] = e.msg; return acc; }, {});
}

module.exports = { studentRules, collectErrors, COURSES };
