const express = require('express');
const passport = require('passport');
const rateLimit = require('express-rate-limit');
const authController = require('../controllers/authController');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many login attempts, please try again later.'
});

router.post('/signup', authController.signup);
router.post('/login', loginLimiter, authController.login);

router.get(
  '/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get(
  '/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: '/api/v1/auth/failed' }),
  authController.googleCallback
);

router.get('/failed', (req, res) => {
  res.status(401).json({ status: 'fail', message: 'Google authentication failed' });
});

router.post('/logout', authController.logout);

module.exports = router;
