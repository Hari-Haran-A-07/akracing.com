/**
 * Converts volumetric pit-rig litres into true fuel mass across chill temperatures.
 */
export const compensateFuelMassDensity = ({
  volumeLitres = 90,
  fuelTempC = 14,
  refDensityKgPerL = 0.745,
  refTempC = 15,
  thermalExpansionCoeff = 0.00095,
} = {}) => {
  const clampedVol = Math.max(0, volumeLitres);
  const deltaT = fuelTempC - refTempC;
  const actualDensityKgPerL = Math.max(0.65, refDensityKgPerL * (1 - thermalExpansionCoeff * deltaT));
  const massKg = parseFloat((clampedVol * actualDensityKgPerL).toFixed(3));
  const varianceFromNominalKg = parseFloat((massKg - clampedVol * refDensityKgPerL).toFixed(3));

  return {
    volumeLitres: clampedVol,
    actualDensityKgPerL: parseFloat(actualDensityKgPerL.toFixed(5)),
    massKg,
    varianceFromNominalKg,
  };
};

export default { compensateFuelMassDensity };
