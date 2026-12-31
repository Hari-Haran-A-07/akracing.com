/**
 * Ajith Kumar Racing - FIA FT3 Safety Fuel Cell Bladder & Foam Baffle Expiry Tracker
 */
export class FuelBladderLifeTracker {
    auditCertification(monthsInService, maxCertifiedMonths = 60, foamDebrisFound = false) {
        const expired = monthsInService >= maxCertifiedMonths;
        return {
            legalToRace: !expired && !foamDebrisFound,
            directive: expired || foamDebrisFound ? 'REPLACE_FT3_FUEL_CELL_BLADDER' : 'FUEL_CELL_HOMOLOGATED',
        };
    }
}
