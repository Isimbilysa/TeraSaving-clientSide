/**
 * Validation middleware factory
 * Creates middleware to validate request data
 * @param {function} validator - Validation function
 * @returns {function} - Express middleware
 */
const validate = (validator) => {
  return (req, res, next) => {
    const validation = validator(req.body);

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
      });
    }

    next();
  };
};

module.exports = {
  validate,
};

