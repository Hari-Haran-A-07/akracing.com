import { store } from '../utils/store.js';

export const getDriver = async (req, res) => {
  try {
    const driver = store.get('driver');
    const rawDrivers = store.get('drivers');
    const drivers = Array.isArray(rawDrivers) ? rawDrivers.filter(Boolean) : (driver ? [driver] : []);
    res.json({ success: true, data: driver, drivers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getDrivers = async (req, res) => {
  try {
    const rawDrivers = store.get('drivers');
    const fallbackDriver = store.get('driver');
    const drivers = Array.isArray(rawDrivers)
      ? rawDrivers.filter(Boolean)
      : (fallbackDriver ? [fallbackDriver] : []);
    res.json({ success: true, data: drivers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getDriverById = async (req, res) => {
  try {
    const { id } = req.params || {};
    const driver = store.findById('driver', id);
    if (!driver) {
      return res.status(404).json({ success: false, message: 'Driver not found' });
    }
    res.json({ success: true, data: driver });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateDriver = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object' || Object.keys(req.body).length === 0) {
      return res.status(400).json({ success: false, message: 'Driver update payload is required' });
    }
    const updated = store.update('driver', 'ajith-kumar', req.body);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Driver not found' });
    }
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
