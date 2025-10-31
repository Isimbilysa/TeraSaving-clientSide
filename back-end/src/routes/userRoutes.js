const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/userController');
const { authenticate } = require('../middlewares/auth');
const { validate } = require('../middlewares/validation');
const { validateRegistration, validateLogin } = require('../dtos/userDTO');

// Public routes
router.post('/register', validate(validateRegistration), register);
router.post('/login', validate(validateLogin), login);

// Protected routes
router.get('/me', authenticate, getMe);

module.exports = router;

