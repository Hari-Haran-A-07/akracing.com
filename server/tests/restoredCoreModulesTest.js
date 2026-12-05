import assert from 'node:assert/strict';
import { generateOrderReference, computeChecksum, verifyChecksum } from '../utils/cryptoHelpers.js';
import { validateUploadedFile } from '../utils/fileUpload.js';
import { cacheControl } from '../middleware/cacheControl.js';
import { generateTelemetrySummary } from '../automation/ai/automatedTelemetrySummarizer.js';
import { generateLapCommentary } from '../automation/ai/lapCommentaryFlow.js';
import { translatePressDispatch } from '../automation/ai/pressTranslationFlow.js';
import { optimizeMediaAsset } from '../automation/media/storageOptimizationFlow.js';
import { WorkflowEngine } from '../automation/workflows/workflowEngine.js';
import { dispatchPaddockAlert } from '../automation/notifications/paddockAlertDispatcher.js';
import { parseCANFrame } from '../automation/telemetry/canBusParser.js';
import { calculateFuelStint } from '../automation/telemetry/fuelConsumptionCalculator.js';
import { optimizePitStopSequence } from '../automation/strategy/pitStopCrewOptimizer.js';

console.log('--- RUNNING RESTORED CORE & CLOUD AUTOMATION TESTS ---');

const orderRef = generateOrderReference('AKR');
assert.match(orderRef, /^AKR-\d{6}-[A-F0-9]{6}$/);
assert.equal(verifyChecksum('akr', computeChecksum('akr')), true);

const uploadErr = validateUploadedFile({ mimetype: 'text/plain', size: 1024 });
assert.equal(uploadErr.valid, false);
assert.ok(uploadErr.errors[0].includes('Disallowed MIME type'));

const headers = {};
const mw = cacheControl(120, false);
mw({ method: 'GET' }, { setHeader: (k, v) => { headers[k] = v; } }, () => {});
assert.equal(headers['Cache-Control'], 'public, max-age=120, stale-while-revalidate=60');

const summary = generateTelemetrySummary({ totalLaps: 30, fastestLap: '1:43.5', topSpeedKmh: 295, avgTireWearPct: 22 });
assert.ok(summary.summary.includes('30 laps'));

const commentary = await generateLapCommentary({ driver: 'Ajith Kumar', lapNumber: 12 });
assert.equal(commentary.success, true);
assert.ok(commentary.commentary.length > 10);

const fr = await translatePressDispatch('Pole position', 'fr');
assert.ok(fr.translatedText.includes('Pole position'));

const media = await optimizeMediaAsset({ fileName: 'gt3_monza.jpg', sizeBytes: 500000 });
assert.equal(media.optimizedVariants.length, 3);
assert.equal(media.optimizedVariants[0].url, 'https://storage.googleapis.com/akr-media-cdn/optimized/gt3_monza_thumb.webp');

const wf = new WorkflowEngine();
const rec = await wf.triggerWorkflow('pit-telemetry', { lap: 15 });
wf.updateStep(rec.id, 'ANALYZE', 'Checked tires');
wf.completeWorkflow(rec.id, { ok: true });
assert.equal(wf.getExecution(rec.id).status, 'SUCCEEDED');

const alertRes = await dispatchPaddockAlert({ priority: 'HIGH', channel: 'PIT_WALL', message: 'Box now' });
assert.equal(alertRes.success, true);

const unknownCan = parseCANFrame(0x305, Buffer.from([1, 2, 3, 4]));
assert.equal(unknownCan.canId, '0x305');

const criticalFuel = calculateFuelStint(120, 40, 4.0, 12);
assert.equal(criticalFuel.isStintCritical, true);
assert.ok(criticalFuel.strategyAdvice.includes('TARGET FUEL SAVE'));

const pitSeq = optimizePitStopSequence({ fuelLitersToAdd: 56, changeAllTires: true });
assert.equal(pitSeq.criticalPath, 'REFUELING');
assert.equal(pitSeq.crewAllocations[4].task, 'Inject 56L fuel');

console.log('✓ All restored core utilities, middleware, AI, and cloud automation tests passed.');
