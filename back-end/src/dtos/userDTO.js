const { isValidEmail, validatePassword } = require('../utils/validators');

/**
 * Validate registration request
 * @param {object} data - Registration data
 * @returns {object} - Validation result
 */
const validateRegistration = (data) => {
  const { email, password, name } = data;

  // Check required fields
  if (!email) {
    return { isValid: false, message: 'Email is required' };
  }

  if (!password) {
    return { isValid: false, message: 'Password is required' };
  }

  if (!name) {
    return { isValid: false, message: 'Name is required' };
  }

  // Validate email
  if (!isValidEmail(email)) {
    return { isValid: false, message: 'Invalid email format' };
  }

  // Validate password
  const passwordValidation = validatePassword(password);
  if (!passwordValidation.isValid) {
    return passwordValidation;
  }

  return { isValid: true, message: 'Validation passed' };
};

/**
 * Validate login request
 * @param {object} data - Login data
 * @returns {object} - Validation result
 */
const validateLogin = (data) => {
  const { email, password } = data;

  if (!email) {
    return { isValid: false, message: 'Email is required' };
  }

  if (!password) {
    return { isValid: false, message: 'Password is required' };
  }

  if (!isValidEmail(email)) {
    return { isValid: false, message: 'Invalid email format' };
  }

  return { isValid: true, message: 'Validation passed' };
};

module.exports = {
  validateRegistration,
  validateLogin,
};

