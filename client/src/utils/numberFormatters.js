/**
 * Engineering and Telemetry Number Formatting Helpers
 */

export const formatFrequency = (hz) => {
  if (!Number.isFinite(hz)) return '0 Hz';
  if (hz >= 1000) return `${(hz / 1000).toFixed(2)} kHz`;
  return `${Math.round(hz)} Hz`;
};

export const formatPressure = (bar, targetUnit = 'bar') => {
  if (!Number.isFinite(bar)) return targetUnit === 'psi' ? '0.0 PSI' : '0.00 Bar';
  if (targetUnit === 'psi') {
    return `${(bar * 14.5038).toFixed(1)} PSI`;
  }
  return `${bar.toFixed(2)} Bar`;
};

export const formatPower = (bhp, targetUnit = 'bhp') => {
  if (!Number.isFinite(bhp)) return targetUnit === 'kw' ? '0 kW' : '0 BHP';
  if (targetUnit === 'kw') {
    return `${Math.round(bhp * 0.7457)} kW`;
  }
  return `${Math.round(bhp)} BHP`;
};

export const formatTorque = (nm, targetUnit = 'nm') => {
  if (!Number.isFinite(nm)) return targetUnit === 'lbft' ? '0 lb-ft' : '0 Nm';
  if (targetUnit === 'lbft') {
    return `${Math.round(nm * 0.73756)} lb-ft`;
  }
  return `${Math.round(nm)} Nm`;
};

export default { formatFrequency, formatPressure, formatPower, formatTorque };
