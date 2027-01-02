import { store } from '../utils/store.js';
import { sanitizeString, validateEmail, validateRequired } from '../utils/validators.js';

const ALLOWED_MESSAGE_STATUSES = new Set(['unread', 'read', 'replied', 'archived']);

export const sendMessage = async (req, res) => {
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const missing = validateRequired(['name', 'email', 'message'], body);
    if (missing.length > 0 || !validateEmail(body.email)) {
      return res.status(400).json({ success: false, message: 'Please provide valid name, email, and message fields' });
    }

    const newMessage = store.create('messages', {
      name: sanitizeString(String(body.name)),
      email: String(body.email).trim().toLowerCase(),
      phone: body.phone ? sanitizeString(String(body.phone)) : '',
      category: body.category ? sanitizeString(String(body.category)) : 'General',
      message: sanitizeString(String(body.message)),
      status: 'unread',
    });

    res.status(201).json({
      success: true,
      message: 'Your dispatch has reached the Ajith Kumar Racing headquarters. Our operations desk will respond shortly.',
      data: newMessage,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMessages = async (req, res) => {
  try {
    const messages = store.get('messages') || [];
    res.json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateMessageStatus = async (req, res) => {
  try {
    const nextStatus = req.body && typeof req.body === 'object' ? req.body.status : null;
    if (typeof nextStatus !== 'string' || !ALLOWED_MESSAGE_STATUSES.has(nextStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be one of: unread, read, replied, archived',
      });
    }
    const updated = store.update('messages', req.params?.id, { status: nextStatus });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
