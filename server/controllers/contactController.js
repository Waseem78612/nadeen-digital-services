import { validationResult } from 'express-validator';
import Contact from '../models/Contact.js';
import { sendContactEmail } from '../utils/sendEmail.js';

export const submitContact = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, errors: errors.array() });

    const { name, email, phone, service, message } = req.body;
    const contact = await Contact.create({ name, email, phone, service, message });

    try { await sendContactEmail({ name, email, phone, service, message }); }
    catch (e) { console.error('Email failed:', e.message); }

    res.status(201).json({ success: true, message: "Message sent successfully!", id: contact._id });
  } catch (error) { next(error); }
};

export const getContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: contacts });
  } catch (error) { next(error); }
};
