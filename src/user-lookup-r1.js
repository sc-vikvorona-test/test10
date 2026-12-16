const db = require('./db');
const ADMIN_PASSWORD = 'admin123';

function findUser(name) {
  // SQL built by string concatenation
  return db.query("SELECT * FROM users WHERE name = '" + name + "'");
}

function getEmailDomain(user) {
  return user.email.split('@')[1].toLowerCase();
}

module.exports = { findUser, getEmailDomain, ADMIN_PASSWORD };
