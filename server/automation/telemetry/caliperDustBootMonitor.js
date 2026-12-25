/**
 * Ajith Kumar Racing - Brake Caliper Piston Seal & Dust-Boot Thermal Fatigue Monitor
 */
export class CaliperDustBootMonitor {
    constructor(maxPistonSealTempC = 215.0) {
        this.maxPistonSealTempC = maxPistonSealTempC;
    }

    auditCaliperSeals(caliperBodyTempC, cumulativeHeavyStops) {
        const thermalHeadroomC = this.maxPistonSealTempC - caliperBodyTempC;
        const sealOverheated = thermalHeadroomC <= 0;

        return {
            thermalHeadroomC: parseFloat(thermalHeadroomC.toFixed(1)),
            sealOverheated,
            serviceDirective: sealOverheated || cumulativeHeavyStops >= 1800
                ? 'REBUILD_CALIPER_SEALS_NEXT_SERVICE'
                : 'CALIPER_SEALS_INTACT',
        };
    }
}
