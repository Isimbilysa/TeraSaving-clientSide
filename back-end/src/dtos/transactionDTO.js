const { validateAmount } = require('../utils/validators');

/**
 * Validate transaction request
 * @param {object} data - Transaction data
 * @returns {object} - Validation result
 */
const validateTransaction = (data) => {
  const { amount } = data;

  if (!amount) {
    return { isValid: false, message: 'Amount is required' };
  }

  const amountValidation = validateAmount(parseFloat(amount));
  if (!amountValidation.isValid) {
    return amountValidation;
  }

  return { isValid: true, message: 'Validation passed' };
};

module.exports = {
  validateTransaction,
};

