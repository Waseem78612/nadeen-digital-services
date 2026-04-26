import { validationResult } from 'express-validator';
import crypto from 'crypto';
import User from '../models/User.js';
import {
  generateAccessToken, generateRefreshToken,
  verifyRefreshToken, refreshCookieOptions,
} from '../utils/jwt.js';

// ── Helper ───────────────────────────────────────────────
const sendTokens = async (user, statusCode, res) => {
  const payload     = { id: user._id, role: user.role };
  const accessToken = generateAccessToken(payload);
  const refreshTok  = generateRefreshToken(payload);
  const hashed      = crypto.createHash('sha256').update(refreshTok).digest('hex');
  await User.findByIdAndUpdate(user._id, {
    $push: { refreshTokens: hashed },
    $set:  { loginAttempts: 0 },
    $unset: { lockUntil: 1 },
  });
  res.cookie('refreshToken', refreshTok, refreshCookieOptions());
  res.status(statusCode).json({ success: true, accessToken, user: user.toPublicJSON() });
};

// ── Register ─────────────────────────────────────────────
export const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
    const { name, email, password } = req.body;
    if (await User.findOne({ email }))
      return res.status(409).json({ success: false, message: 'Email already registered.' });
    const user = await User.create({ name, email, password });
    await sendTokens(user, 201, res);
  } catch (e) { next(e); }
};

// ── Login ────────────────────────────────────────────────
export const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
    const { email, password } = req.body;
    const user = await User.findOne({ email })
      .select('+password +refreshTokens +loginAttempts +lockUntil');
    if (!user) return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    if (user.isLocked()) {
      const mins = Math.ceil((user.lockUntil - Date.now()) / 60000);
      return res.status(423).json({ success: false, message: `Account locked. Try again in ${mins} minute(s).` });
    }
    if (!user.isActive)
      return res.status(403).json({ success: false, message: 'Account has been deactivated.' });
    if (!await user.comparePassword(password)) {
      await user.incrementLoginAttempts();
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }
    await sendTokens(user, 200, res);
  } catch (e) { next(e); }
};

// ── Refresh ──────────────────────────────────────────────
export const refreshToken = async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken;
    if (!token) return res.status(401).json({ success: false, message: 'No refresh token.' });
    let decoded;
    try { decoded = verifyRefreshToken(token); }
    catch { res.clearCookie('refreshToken', refreshCookieOptions()); return res.status(401).json({ success: false, message: 'Invalid or expired token.' }); }
    const hashed = crypto.createHash('sha256').update(token).digest('hex');
    const user   = await User.findById(decoded.id).select('+refreshTokens');
    if (!user || !user.refreshTokens.includes(hashed)) {
      if (user) await User.findByIdAndUpdate(decoded.id, { $set: { refreshTokens: [] } });
      res.clearCookie('refreshToken', refreshCookieOptions());
      return res.status(401).json({ success: false, message: 'Token reuse detected. Please log in again.' });
    }
    if (!user.isActive) return res.status(403).json({ success: false, message: 'Account deactivated.' });
    await User.findByIdAndUpdate(decoded.id, { $pull: { refreshTokens: hashed } });
    await sendTokens(user, 200, res);
  } catch (e) { next(e); }
};

// ── Logout ───────────────────────────────────────────────
export const logout = async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken;
    if (token) {
      const hashed = crypto.createHash('sha256').update(token).digest('hex');
      await User.findByIdAndUpdate(req.user?._id || '', { $pull: { refreshTokens: hashed } });
    }
    res.clearCookie('refreshToken', refreshCookieOptions());
    res.json({ success: true, message: 'Logged out.' });
  } catch (e) { next(e); }
};

// ── Logout All ───────────────────────────────────────────
export const logoutAll = async (req, res, next) => {
  try {
    await User.findByIdAndUpdate(req.user._id, { $set: { refreshTokens: [] } });
    res.clearCookie('refreshToken', refreshCookieOptions());
    res.json({ success: true, message: 'Logged out from all devices.' });
  } catch (e) { next(e); }
};

// ── Get Me ───────────────────────────────────────────────
export const getMe = (req, res) => res.json({ success: true, user: req.user.toPublicJSON() });

// ── Admin: All Users ─────────────────────────────────────
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: users.length, data: users });
  } catch (e) { next(e); }
};

// ── Admin: Toggle User ───────────────────────────────────
export const toggleUserActive = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
    if (user._id.toString() === req.user._id.toString())
      return res.status(400).json({ success: false, message: 'Cannot deactivate your own account.' });
    user.isActive = !user.isActive;
    if (!user.isActive) user.refreshTokens = [];
    await user.save();
    res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'deactivated'}.`, data: user.toPublicJSON() });
  } catch (e) { next(e); }
};
