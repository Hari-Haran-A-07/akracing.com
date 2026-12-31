import assert from 'node:assert/strict';
import { formatLapTime, formatSpeed, formatDelta, formatCurrency, formatCompactNumber } from '../../client/src/utils/formatters.js';
import { formatFrequency, formatPressure, formatPower, formatTorque } from '../../client/src/utils/numberFormatters.js';
import { getDriverAbbreviation, formatCircuitSector } from '../../client/src/utils/stringUtils.js';
import { trackEvent, trackPageView } from '../../client/src/utils/analytics.js';
import { getScrollPercentage } from '../../client/src/utils/domUtils.js';
import { calculateDistanceKm } from '../../client/src/utils/geoCalculations.js';
import { calculateCenterOfPressurePct, calculateAeroDragForceN } from '../../client/src/utils/aeroCalculations.js';
import { cfdEngineBridge } from '../../client/src/services/cfdEngineBridge.js';
import { telemetryEngineBridge } from '../../client/src/services/telemetryEngineBridge.js';

console.log('--- RUNNING CLIENT UTILS & SERVICE BRIDGES TESTS ---');

assert.equal(formatLapTime(103820), '1:43.820');
assert.equal(formatLapTime(0), '--:--.---');
assert.equal(formatSpeed(200, 'mph'), '124 mph');
assert.equal(formatDelta(-0.125), '-0.125s');
assert.equal(formatDelta(0.25), '+0.250s');
assert.ok(formatCurrency(1200, 'EUR').includes('1,200'));
assert.ok(formatCompactNumber(15000).toLowerCase().includes('15k'));

assert.equal(formatFrequency(1500), '1.50 kHz');
assert.equal(formatPressure(2.0, 'psi'), '29.0 PSI');
assert.equal(formatPower(500, 'kw'), '373 kW');
assert.equal(formatTorque(500, 'lbft'), '369 lb-ft');

assert.equal(getDriverAbbreviation('Ajith Kumar'), 'KUM');
assert.equal(getDriverAbbreviation(''), 'AKR');
assert.equal(formatCircuitSector(2), 'Sector 2');

const ev = trackEvent('pit_box', { lap: 18 });
assert.equal(ev.event, 'pit_box');
assert.equal(trackPageView('/live').page_path, '/live');

assert.equal(getScrollPercentage(), 0);
assert.equal(calculateDistanceKm(25.0502, 55.2314, 25.0502, 55.2314), 0);
assert.equal(calculateDistanceKm(NaN, 0, 0, 0), 0);
assert.equal(calculateCenterOfPressurePct(420, 580), 42.0);
assert.equal(calculateAeroDragForceN(-50, 0.84), 0);

assert.equal(typeof cfdEngineBridge.getPressureDistribution, 'function');
telemetryEngineBridge.disconnect();
assert.equal(telemetryEngineBridge.shouldReconnect, false);

console.log('✓ Client utils and service bridges tests passed.');
