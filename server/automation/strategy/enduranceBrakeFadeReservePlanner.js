/**
 * Projects end-of-stint pad/rotor margin and computes forward-rear brake bias adjustment.
 */
export const planBrakeFadeReserve = ({
  frontRotorTempC = 760,
  rearRotorTempC = 640,
  padThicknessMm = 7.4,
  wearPerStintMm = 1.6,
  stintsRemaining = 3,
  currentBiasFrontPct = 57.5,
} = {}) => {
  const usablePadMm = Math.max(0, padThicknessMm - 2.0);
  const requiredPadMm = Math.max(0, wearPerStintMm * stintsRemaining);
  const padReserveMm = parseFloat((usablePadMm - requiredPadMm).toFixed(2));
  const thermalImbalanceC = frontRotorTempC - rearRotorTempC;

  let recommendedBiasFrontPct = currentBiasFrontPct;
  if (thermalImbalanceC > 110) {
    recommendedBiasFrontPct = parseFloat(Math.max(52, currentBiasFrontPct - 1.5).toFixed(1));
  } else if (thermalImbalanceC < 40) {
    recommendedBiasFrontPct = parseFloat(Math.min(62, currentBiasFrontPct + 0.8).toFixed(1));
  }

  return {
    padReserveMm,
    padChangeMandatory: padReserveMm < 0.6,
    thermalImbalanceC,
    recommendedBiasFrontPct,
    mode: padReserveMm < 0.6 ? 'LIFT_COAST_PROTECT_BRAKES' : 'NORMAL_ATTACK',
  };
};

export default { planBrakeFadeReserve };
