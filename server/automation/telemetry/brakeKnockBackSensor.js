/**
 * Estimates caliper piston knock-back from kerb impacts and resulting dead pedal travel.
 */
export const analyzeBrakeKnockBack = ({
  hubLateralAccelG = 2.2,
  pedalDeadTravelMm = 6,
  baselineDeadTravelMm = 5,
  brakeLinePressureBar = 0,
  speedKmh = 240,
} = {}) => {
  const deadTravelDeltaMm = parseFloat(Math.max(0, pedalDeadTravelMm - baselineDeadTravelMm).toFixed(2));
  const impactScore = parseFloat((Math.abs(hubLateralAccelG) * (speedKmh / 200)).toFixed(2));
  const offBrakes = brakeLinePressureBar < 2;

  let riskLevel = 'LOW';
  if (deadTravelDeltaMm >= 12 || (offBrakes && impactScore >= 3.6)) {
    riskLevel = 'TAP_BRAKE_REQUIRED';
  } else if (deadTravelDeltaMm >= 6 || impactScore >= 2.7) {
    riskLevel = 'ELEVATED';
  }

  return {
    deadTravelDeltaMm,
    impactScore,
    riskLevel,
    recommendedPreTapBeforeBrakingZone: riskLevel === 'TAP_BRAKE_REQUIRED',
  };
};

export default { analyzeBrakeKnockBack };
