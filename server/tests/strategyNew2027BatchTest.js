import assert from 'node:assert/strict';
import { evaluateJokerLapMerge } from '../automation/strategy/jokerLapMergeCalculator.js';
import { calculateWaveAroundMargin } from '../automation/strategy/safetyCarWaveAroundMarginCalc.js';
import { compensateFuelMassDensity } from '../automation/strategy/fuelDensityTempCompensator.js';
import { planBrakeFadeReserve } from '../automation/strategy/enduranceBrakeFadeReservePlanner.js';
import { planSprintOutlapSpacing } from '../automation/strategy/sprintQualiOutlapSpacePlanner.js';

console.log('--- RUNNING 2027 STRATEGY SOLVERS BATCH TESTS ---');

const joker = evaluateJokerLapMerge({ gapAheadSec: 4.5, jokerDeltaSec: 2.8, rivalStintAgeLaps: 12, minCleanGapSec: 1.0 });
assert.equal(joker.cleanRejoin, true);
assert.equal(joker.call, 'EXECUTE_JOKER_NOW');

const wave = calculateWaveAroundMargin({ lapTimeSec: 105, gapToLeaderSec: 72, fuelGainPerWaveLapKg: 1.5, extraWearPct: 1.1, lapsRemaining: 10 });
assert.equal(wave.eligibleSafeWave, true);
assert.equal(wave.directive, 'TAKE_WAVE_AROUND');

const coldFuel = compensateFuelMassDensity({ volumeLitres: 100, fuelTempC: 5, refDensityKgPerL: 0.745, refTempC: 15 });
assert.ok(coldFuel.massKg > 74.5);
assert.ok(coldFuel.varianceFromNominalKg > 0);

const brakeFade = planBrakeFadeReserve({ frontRotorTempC: 820, rearRotorTempC: 650, padThicknessMm: 5.5, wearPerStintMm: 1.5, stintsRemaining: 3, currentBiasFrontPct: 58.0 });
assert.equal(brakeFade.padChangeMandatory, true);
assert.equal(brakeFade.recommendedBiasFrontPct, 56.5);

const outlap = planSprintOutlapSpacing({ sessionTimeRemainingSec: 180, outlapTimeSec: 108, pitlaneTimeSec: 19, trackCarCount: 20, circuitLengthKm: 5.0, targetGapMeters: 200 });
assert.equal(outlap.feasibleBeforeFlag, true);
assert.equal(outlap.cleanAirSufficient, true);
assert.equal(outlap.releaseCall, 'RELEASE_IMMEDIATELY');

console.log('✓ 2027 strategy solvers batch tests passed.');
