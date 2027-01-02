import { store } from '../utils/store.js';
import { slugify } from '../utils/slug.js';

export const getStories = async (req, res) => {
  try {
    const { section } = req.query || {};
    let stories = store.get('stories') || [];

    if (section && section !== 'ALL') {
      const target = String(section).toLowerCase();
      stories = stories.filter((s) => String(s?.section || '').toLowerCase() === target);
    }

    res.json({ success: true, count: stories.length, data: stories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getStoryBySlug = async (req, res) => {
  try {
    const story = store.findById('stories', req.params?.slug);
    if (!story) {
      return res.status(404).json({ success: false, message: 'Story not found' });
    }
    res.json({ success: true, data: story });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createStory = async (req, res) => {
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : null;
    if (!body || (typeof body.title !== 'string' && typeof body.slug !== 'string')) {
      return res.status(400).json({ success: false, message: 'Story title or slug is required' });
    }
    const slug = slugify(body.slug || body.title);
    if (!slug) {
      return res.status(400).json({ success: false, message: 'Story must produce a valid slug' });
    }
    const newStory = store.create('stories', { ...body, slug });
    res.status(201).json({ success: true, data: newStory });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateStory = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object' || Object.keys(req.body).length === 0) {
      return res.status(400).json({ success: false, message: 'Update payload is required' });
    }
    const updated = store.update('stories', req.params?.id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Story not found' });
    }
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteStory = async (req, res) => {
  try {
    const deleted = store.delete('stories', req.params?.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Story not found' });
    }
    res.json({ success: true, message: 'Story deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
