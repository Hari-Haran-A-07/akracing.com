import { store } from '../utils/store.js';

export const getTeam = async (req, res) => {
  try {
    const { department } = req.query || {};
    let team = store.get('team') || [];

    if (department && department !== 'ALL') {
      const target = String(department).toUpperCase();
      team = team.filter((t) => String(t?.department || '').toUpperCase() === target);
    }

    res.json({ success: true, count: team.length, data: team });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createTeamMember = async (req, res) => {
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : null;
    if (!body || typeof body.name !== 'string' || body.name.trim() === '') {
      return res.status(400).json({ success: false, message: 'Team member name is required' });
    }
    const newMember = store.create('team', { ...body, name: body.name.trim() });
    res.status(201).json({ success: true, data: newMember });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateTeamMember = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object' || Object.keys(req.body).length === 0) {
      return res.status(400).json({ success: false, message: 'Update payload is required' });
    }
    const updated = store.update('team', req.params?.id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Team member not found' });
    }
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteTeamMember = async (req, res) => {
  try {
    const deleted = store.delete('team', req.params?.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Team member not found' });
    }
    res.json({ success: true, message: 'Team member removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
