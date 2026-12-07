/**
 * Telemetry CSV Export Utility
 * Converts telemetry lap and sensor batches into RFC 4180 CSV records with formula-injection protection.
 */

const escapeCsvField = (value) => {
  if (value === null || value === undefined) return '';
  let str = String(value);

  // Neutralize spreadsheet formula triggers in string fields
  if (typeof value === 'string' && /^[=+\-@]/.test(str)) {
    str = `'${str}`;
  }

  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

export const exportLapsToCSV = (laps = []) => {
  const headers = ['LapNumber', 'Driver', 'LapTimeMs', 'Sector1Ms', 'Sector2Ms', 'Sector3Ms', 'TopSpeedKmh', 'FuelUsedLiters'];
  const rows = laps.map((lap) => [
    lap.lapNumber,
    lap.driver || 'Ajith Kumar',
    lap.lapTimeMs,
    lap.sector1Ms,
    lap.sector2Ms,
    lap.sector3Ms,
    lap.topSpeedKmh,
    lap.fuelUsedLiters ?? 3.8,
  ]);

  return [headers.join(','), ...rows.map((r) => r.map(escapeCsvField).join(','))].join('\n');
};

export default exportLapsToCSV;
