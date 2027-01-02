/**
 * Audits FIA 8865 fire suppression cylinder gauge across ambient paddock temperatures.
 */
export const auditFireSuppressionCharge = ({
  cylinderBar = 14.5,
  ambientTempC = 28,
  minNominalBarAt20C = 13.5,
  armedSwitch = true,
  expiryIso = '2028-06-01',
  referenceDateIso = '2027-01-02',
} = {}) => {
  const tempCompMinBar = parseFloat((minNominalBarAt20C + (ambientTempC - 20) * 0.055).toFixed(2));
  const pressureCompliant = cylinderBar >= tempCompMinBar;
  const expiryMs = Date.parse(expiryIso);
  const refMs = Date.parse(referenceDateIso);
  const inDate = Number.isFinite(expiryMs) && Number.isFinite(refMs) && expiryMs > refMs;

  return {
    tempCompMinBar,
    pressureCompliant,
    armedSwitch: Boolean(armedSwitch),
    inDate,
    scrutineeringPass: pressureCompliant && Boolean(armedSwitch) && inDate,
  };
};

export default { auditFireSuppressionCharge };
