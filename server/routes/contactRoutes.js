import express from 'express';
import { body } from 'express-validator';
import { submitContact, getContacts } from '../controllers/contactController.js';
import { contactLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.post('/',
  contactLimiter,
  [
    body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
    body('email').isEmail().withMessage('Valid email required').normalizeEmail(),
    body('message').trim().notEmpty().withMessage('Message required').isLength({ max: 1000 }),
    body('phone').optional().isMobilePhone(),
  ],
  submitContact
);

router.get('/', getContacts);

export default router;
