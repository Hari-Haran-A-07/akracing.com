import { store } from '../utils/store.js';
import { slugify } from '../utils/slug.js';

export const getNews = async (req, res) => {
  try {
    const { category, featured } = req.query || {};
    let news = store.get('news') || [];

    if (category && category !== 'ALL') {
      const target = String(category).toLowerCase();
      news = news.filter((n) => String(n?.category || '').toLowerCase() === target);
    }
    if (featured === 'true') {
      news = news.filter((n) => Boolean(n?.featured));
    }

    res.json({ success: true, count: news.length, data: news });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getNewsBySlug = async (req, res) => {
  try {
    const article = store.findById('news', req.params?.slug);
    if (!article) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }
    res.json({ success: true, data: article });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createNews = async (req, res) => {
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : null;
    if (!body || (typeof body.title !== 'string' && typeof body.slug !== 'string')) {
      return res.status(400).json({ success: false, message: 'Article title or slug is required' });
    }
    const generatedSlug = slugify(body.slug || body.title);
    if (!generatedSlug) {
      return res.status(400).json({ success: false, message: 'Article must produce a valid slug' });
    }
    const newArticle = store.create('news', {
      ...body,
      title: typeof body.title === 'string' ? body.title.trim() : body.title,
      slug: generatedSlug,
      publishDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    });
    res.status(201).json({ success: true, data: newArticle });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateNews = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object' || Object.keys(req.body).length === 0) {
      return res.status(400).json({ success: false, message: 'Update payload is required' });
    }
    const updated = store.update('news', req.params?.id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteNews = async (req, res) => {
  try {
    const deleted = store.delete('news', req.params?.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }
    res.json({ success: true, message: 'Article deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
