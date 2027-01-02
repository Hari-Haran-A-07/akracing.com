import { store } from '../utils/store.js';

export const getMedia = async (req, res) => {
  try {
    const { category, type } = req.query || {};
    let media = store.get('media') || [];

    if (category && category !== 'ALL') {
      const catUpper = String(category).toUpperCase();
      media = media.filter((m) => String(m?.category || '').toUpperCase() === catUpper);
    }
    if (type && type !== 'ALL') {
      const typeLower = String(type).toLowerCase();
      media = media.filter((m) => String(m?.type || '').toLowerCase() === typeLower);
    }

    res.json({ success: true, count: media.length, data: media });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createMedia = async (req, res) => {
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : null;
    if (!body || (!body.title && !body.url)) {
      return res.status(400).json({ success: false, message: 'Media title or URL is required' });
    }
    const newMedia = store.create('media', body);
    res.status(201).json({ success: true, data: newMedia });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteMedia = async (req, res) => {
  try {
    const deleted = store.delete('media', req.params?.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Media not found' });
    }
    res.json({ success: true, message: 'Media removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
