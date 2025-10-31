const express = require('express');
const router = express.Router();
const {
  deposit,
  withdraw,
  getHistory,
  getBalance,
} = require('../controllers/transactionController');
const { authenticate } = require('../middlewares/auth');
const { validate } = require('../middlewares/validation');
const { validateTransaction } = require('../dtos/transactionDTO');

// All routes require authentication
router.use(authenticate);

// Transaction routes
router.post('/deposit', validate(validateTransaction), deposit);
router.post('/withdraw', validate(validateTransaction), withdraw);
router.get('/history', getHistory);
router.get('/balance', getBalance);

module.exports = router;

