/**
 * Tracks injector opening dead-time latency drift under alternator voltage transients.
 */
export const analyzeInjectorDeadtimeDrift = ({
  batteryVolts = 13.8,
  nominalDeadtimeMs = 0.72,
  measuredPulseLagMs = 0.75,
  fuelRailBar = 200,
  lambdaTrimPct = 1.5,
} = {}) => {
  const voltageDropV = Math.max(0, 14.0 - batteryVolts);
  const deadtimeDriftMs = parseFloat((measuredPulseLagMs - nominalDeadtimeMs).toFixed(3));
  const railCompensationOk = fuelRailBar >= 175 && fuelRailBar <= 230;
  const trimExcess = Math.abs(lambdaTrimPct) >= 6;

  const leanSpikeRisk = deadtimeDriftMs >= 0.14 || (voltageDropV >= 1.6 && trimExcess) || !railCompensationOk;

  return {
    voltageDropV: parseFloat(voltageDropV.toFixed(2)),
    deadtimeDriftMs,
    railCompensationOk,
    leanSpikeRisk,
    latencyCorrectionOffsetMs: parseFloat(Math.max(0, deadtimeDriftMs * 0.85).toFixed(3)),
  };
};

export default { analyzeInjectorDeadtimeDrift };
