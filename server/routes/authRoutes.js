import express from 'express';
import { body } from 'express-validator';
import rateLimit from 'express-rate-limit';
import {
  register, login, logout, logoutAll,
  refreshToken, getMe, getAllUsers, toggleUserActive,
} from '../controllers/authController.js';
import { protect, restrictTo } from '../middleware/auth.js';

const router = express.Router();

// Rate limiters
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 10,
  message: { success: false, message: 'Too many attempts. Try again in 15 minutes.' },
  standardHeaders: true, legacyHeaders: false,
});

// Validation
const registerVal = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').isEmail().withMessage('Valid email required').normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/[A-Z]/).withMessage('Must contain uppercase letter')
    .matches(/[0-9]/).withMessage('Must contain a number'),
];
const loginVal = [
  body('email').isEmail().withMessage('Valid email required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

// Public
router.post('/register', authLimiter, registerVal, register);
router.post('/login',    authLimiter, loginVal,    login);
router.post('/refresh',  refreshToken);

// Protected
router.use(protect);
router.get('/me',          getMe);
router.post('/logout',     logout);
router.post('/logout-all', logoutAll);

// Admin
router.get('/users',                    restrictTo('admin'), getAllUsers);
router.patch('/users/:id/toggle-active', restrictTo('admin'), toggleUserActive);

export default router;
