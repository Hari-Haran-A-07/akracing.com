import assert from 'node:assert/strict';
import { compressionFilter } from '../middleware/compressionConfig.js';
import { rateLimitExempt } from '../middleware/rateLimitExempt.js';
import { compactTelemetryFrame } from '../middleware/telemetryCompression.js';
import { encodeTelemetryFrameBinary, decodeTelemetryFrameBinary } from '../utils/protoHelpers.js';
import { signToken, verifyToken } from '../utils/jwtHelpers.js';
import { formatRaceDate, getTimeDelta, getRaceWeekend } from '../utils/dateHelpers.js';
import { runLapAnalytics } from '../automation/bigquery/lapAnalyticsWorkflow.js';
import { analyzeFanSentiment } from '../automation/ai/fanSentimentAnalyzer.js';
import { diagnoseTelemetryAnomaly } from '../automation/ai/telemetryDiagnosisFlow.js';

console.log('--- RUNNING CORE MIDDLEWARE, UTILS, ANALYTICS & AI FIX TESTS ---');

assert.equal(compressionFilter({}, { getHeader: () => 'text/event-stream; charset=utf-8' }), false);
assert.equal(compressionFilter({ headers: {} }, { getHeader: () => 'application/json' }), true);

const reqUnauth = { headers: { 'x-transponder-device': 'akr-onboard-m150' } };
rateLimitExempt(reqUnauth, {}, () => {});
assert.equal(reqUnauth.isRateLimitExempt, undefined);

const reqAuth = { headers: { 'x-transponder-device': 'akr-onboard-m150', 'x-transponder-secret': 'akr-m150-secret-2026' } };
rateLimitExempt(reqAuth, {}, () => {});
assert.equal(reqAuth.isRateLimitExempt, true);

assert.equal(compactTelemetryFrame({ speedKmh: 250.4 })[1], 250);

const encoded = encodeTelemetryFrameBinary({ speedKmh: 298.5, rpm: 8400, gear: 999, throttlePct: 100, brakePct: 0 });
const decoded = decodeTelemetryFrameBinary(encoded);
assert.equal(decoded.speedKmh, 298.5);
assert.equal(decoded.gear, 127);
assert.throws(() => decodeTelemetryFrameBinary(Buffer.alloc(10)), RangeError);

const tok = signToken({ driver: 'Ajith Kumar' }, '1h');
const claims = verifyToken(tok);
assert.equal(claims.driver, 'Ajith Kumar');

assert.equal(formatRaceDate('not-a-date'), '');
assert.equal(getTimeDelta(null).invalid, true);
assert.equal(getRaceWeekend('bad-date'), null);

const lapStats = runLapAnalytics([
    { lapNumber: 1, lapTimeMs: 104000, sector1Ms: 34000, sector2Ms: 41800, sector3Ms: 28200 },
    { lapNumber: 2, lapTimeMs: 104100, sector1Ms: 34500, sector2Ms: 41100, sector3Ms: 28500 },
]);
assert.equal(lapStats.theoreticalBestMs, 103300);

const negSent = analyzeFanSentiment(['DNF crash penalty slow spin']);
assert.equal(negSent.negativeCount, 5);
assert.equal(negSent.fanMood, 'CONCERNED_PADDOCK_FEEDBACK');

const diag = diagnoseTelemetryAnomaly({ oilTemp: 136, downforceFrontKg: 185 });
assert.equal(diag.anomalyCount, 2);
assert.equal(diag.diagnostics[0].component, 'LUBRICATION_SYSTEM');

console.log('✓ Core middleware, utils, analytics, and AI hardening tests passed.');
