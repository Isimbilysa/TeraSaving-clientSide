const crypto = require('crypto');

/**
 * Hash password using SHA-512
 * @param {string} password - Plain text password
 * @returns {string} - Hashed password
 */
const hashPassword = (password) => {
  return crypto.createHash('sha512').update(password).digest('hex');
};

/**
 * Verify password by hashing input and comparing with stored hash
 * @param {string} password - Plain text password
 * @param {string} hash - Stored password hash
 * @returns {boolean} - Whether passwords match
 */
const verifyPassword = (password, hash) => {
  const passwordHash = hashPassword(password);
  return passwordHash === hash;
};

module.exports = {
  hashPassword,
  verifyPassword,
};

