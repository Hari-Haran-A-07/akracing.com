/**
 * Validates that four fitted RFID tire barcodes belong to the registered car allocation.
 */
export const auditTireBarcodeSetRules = ({
  fittedBarcodes = [],
  registeredInventory = [],
  q2BestBarcodes = [],
  raceStartedDry = true,
  compoundMixAllowed = false,
} = {}) => {
  const fitted = Array.isArray(fittedBarcodes) ? fittedBarcodes : [];
  const inventory = new Set(Array.isArray(registeredInventory) ? registeredInventory.map((b) => b.id) : []);
  const specMap = new Map(Array.isArray(registeredInventory) ? registeredInventory.map((b) => [b.id, b.compound]) : []);

  const unregisteredIds = fitted.filter((id) => !inventory.has(id));
  const compounds = new Set(fitted.map((id) => specMap.get(id)).filter(Boolean));
  const illegalCompoundMix = !compoundMixAllowed && compounds.size > 1;
  const q2MatchOk =
    !raceStartedDry ||
    !Array.isArray(q2BestBarcodes) ||
    q2BestBarcodes.length === 0 ||
    fitted.every((id) => q2BestBarcodes.includes(id));

  const legal = fitted.length === 4 && unregisteredIds.length === 0 && !illegalCompoundMix && q2MatchOk;

  return {
    legal,
    fittedCount: fitted.length,
    unregisteredIds,
    illegalCompoundMix,
    q2MatchOk,
  };
};

export default { auditTireBarcodeSetRules };
