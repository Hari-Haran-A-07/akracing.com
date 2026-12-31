import { signToken } from '../utils/jwtHelpers.js';

export const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Master admin account for demo/director access
    if (
      (normalizedEmail === 'admin@ajithkumarracing.com' && (password === 'akr2026' || password === 'admin123' || password === 'admin')) ||
      (normalizedEmail === 'director@akr.com' && password === 'akr2026')
    ) {
      const token = signToken(
        { id: 'usr-admin', name: 'Ajith Kumar Racing Director', email: normalizedEmail, role: 'admin' },
        '30d'
      );
      return res.json({
        success: true,
        token,
        user: {
          id: 'usr-admin',
          name: 'AKR Race Director',
          email: normalizedEmail,
          role: 'admin'
        }
      });
    }

    // Standard member login always receives 'member' role
    const user = {
      id: `usr-${Date.now()}`,
      name: normalizedEmail.split('@')[0].toUpperCase(),
      email: normalizedEmail,
      role: 'member'
    };

    const token = signToken(user, '30d');

    res.json({
      success: true,
      token,
      user
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const register = async (req, res) => {
  try {
    const { name, email } = req.body || {};
    if (typeof name !== 'string' || typeof email !== 'string' || !name.trim() || !email.trim()) {
      return res.status(400).json({ success: false, message: 'Name and email are required' });
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role: 'member'
    };

    const token = signToken(newUser, '30d');

    res.status(201).json({
      success: true,
      token,
      user: newUser
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMe = async (req, res) => {
  res.json({
    success: true,
    user: req.user
  });
};
