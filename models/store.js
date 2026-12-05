'use strict';
// Tiny JSON-file data store. NOTE: free cloud tiers have an ephemeral disk,
// so data resets on redeploy. Swap for MongoDB/PostgreSQL for real persistence.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const FILE = path.join(__dirname, '..', 'data', 'students.json');

function readAll() {
  try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); }
  catch { return []; }
}
function writeAll(list) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(list, null, 2));
}

module.exports = {
  all: (q) => {
    const list = readAll();
    if (!q) return list;
    const term = q.toLowerCase();
    return list.filter(s => s.name.toLowerCase().includes(term) || s.email.toLowerCase().includes(term) || s.course.toLowerCase().includes(term));
  },
  find: (id) => readAll().find(s => s.id === id),
  findByEmail: (email) => readAll().find(s => s.email === email.toLowerCase()),
  create: (data) => {
    const list = readAll();
    const student = { id: crypto.randomUUID(), ...data, email: data.email.toLowerCase(), createdAt: new Date().toISOString() };
    list.push(student);
    writeAll(list);
    return student;
  },
  remove: (id) => {
    const list = readAll();
    const next = list.filter(s => s.id !== id);
    writeAll(next);
    return next.length !== list.length;
  }
};
