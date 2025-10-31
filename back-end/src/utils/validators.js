/**
 * Validation utility functions
 */

/**
 * Validate email format
 * @param {string} email - Email address
 * @returns {boolean} - Whether email is valid
 */
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 * @param {string} password - Password
 * @returns {object} - Validation result with isValid and message
 */
const validatePassword = (password) => {
  if (!password) {
    return { isValid: false, message: 'Password is required' };
  }
  if (password.length < 6) {
    return { isValid: false, message: 'Password must be at least 6 characters long' };
  }
  return { isValid: true, message: 'Password is valid' };
};

/**
 * Validate amount
 * @param {number} amount - Amount to validate
 * @returns {object} - Validation result
 */
const validateAmount = (amount) => {
  if (amount === undefined || amount === null) {
    return { isValid: false, message: 'Amount is required' };
  }
  if (isNaN(amount) || amount <= 0) {
    return { isValid: false, message: 'Amount must be a positive number' };
  }
  if (amount > 1000000) {
    return { isValid: false, message: 'Amount exceeds maximum limit' };
  }
  return { isValid: true, message: 'Amount is valid' };
};

/**
 * Validate device ID
 * @param {string} deviceId - Device ID
 * @returns {boolean} - Whether device ID is valid
 */
const isValidDeviceId = (deviceId) => {
  return deviceId && deviceId.length >= 10;
};

module.exports = {
  isValidEmail,
  validatePassword,
  validateAmount,
  isValidDeviceId,
};

