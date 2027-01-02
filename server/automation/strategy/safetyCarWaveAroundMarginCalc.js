/**
 * Evaluates wave-around benefit relative to fuel savings and remaining green laps.
 */
export const calculateWaveAroundMargin = ({
  lapTimeSec = 104,
  gapToLeaderSec = 68,
  fuelGainPerWaveLapKg = 1.45,
  extraWearPct = 1.2,
  lapsRemaining = 12,
} = {}) => {
  const safeTimeMarginSec = parseFloat((lapTimeSec - gapToLeaderSec).toFixed(2));
  const worthwhileFuelGain = fuelGainPerWaveLapKg >= 1.1;
  const wearAcceptable = extraWearPct <= 2.5 || lapsRemaining <= 10;
  const eligibleSafeWave = safeTimeMarginSec >= 8 && worthwhileFuelGain && wearAcceptable;

  return {
    safeTimeMarginSec,
    projectedGreenFuelBufferKg: parseFloat(fuelGainPerWaveLapKg.toFixed(2)),
    eligibleSafeWave,
    directive: eligibleSafeWave ? 'TAKE_WAVE_AROUND' : 'STAY_IN_QUEUE_PROTECT_TIRES',
  };
};

export default { calculateWaveAroundMargin };
