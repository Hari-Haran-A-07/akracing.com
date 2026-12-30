import { store } from '../utils/store.js';

const ALLOWED_TELEMETRY_FIELDS = ['currentSpeed', 'rpm', 'gear', 'lateralG', 'throttlePct', 'trackTemp', 'lap'];

export const getLiveTelemetry = async (req, res) => {
  try {
    const base = store.get('telemetry')?.liveStatus || {};

    // Add micro-fluctuations to simulate live onboard telemetry
    const baseSpeed = Number.isFinite(Number(base.currentSpeed)) ? Number(base.currentSpeed) : 220;
    const baseRpm = Number.isFinite(Number(base.rpm)) ? Number(base.rpm) : 7200;
    const baseG = Number.isFinite(Number(base.lateralG)) ? Number(base.lateralG) : 1.4;

    const jitterSpeed = Math.floor(Math.random() * 15) - 7;
    const jitterRpm = Math.floor(Math.random() * 300) - 150;
    const jitterG = parseFloat((Math.random() * 0.4 - 0.2).toFixed(2));

    const liveSnapshot = {
      ...base,
      currentSpeed: Math.max(120, Math.min(310, baseSpeed + jitterSpeed)),
      rpm: Math.max(5000, Math.min(8600, baseRpm + jitterRpm)),
      lateralG: parseFloat(Math.max(0.5, baseG + jitterG).toFixed(2)),
      throttlePct: Math.floor(Math.random() * 15 + 85),
      timestamp: new Date().toISOString()
    };

    res.json({ success: true, data: liveSnapshot });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateTelemetry = async (req, res) => {
  try {
    const payload = req.body && typeof req.body === 'object' ? req.body : {};
    const sanitizedUpdates = {};

    for (const field of ALLOWED_TELEMETRY_FIELDS) {
      if (payload[field] !== undefined) {
        sanitizedUpdates[field] = payload[field];
      }
    }

    const updated = store.update('telemetry', 'liveStatus', sanitizedUpdates);
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
