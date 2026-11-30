/**
 * Ajith Kumar Racing - Brake Pad Taper Wear & Friction Coefficient Decay Auditor
 */
export class BrakePadWearAuditor {
    constructor(initialPadThicknessMm = 28.0) {
        this.leadingEdgeMm = initialPadThicknessMm;
        this.trailingEdgeMm = initialPadThicknessMm;
        this.baseMu = 0.52; // Dry friction coefficient
    }

    logBrakingStint(severeStopsCount, avgPeakTempC) {
        // Caliper piston deflection induces higher wear on the leading edge
        const wearBase = severeStopsCount * 0.0006;
        this.leadingEdgeMm = Math.max(2.0, this.leadingEdgeMm - (wearBase * 1.15));
        this.trailingEdgeMm = Math.max(2.0, this.trailingEdgeMm - (wearBase * 0.85));

        const taperDifferenceMm = Math.abs(this.leadingEdgeMm - this.trailingEdgeMm);

        // Friction decay at extreme temperatures
        let effectiveMu = this.baseMu;
        if (avgPeakTempC > 720) {
            effectiveMu -= Math.min(0.14, (avgPeakTempC - 720) * 0.0007);
        }

        return {
            leadingEdgeMm: parseFloat(this.leadingEdgeMm.toFixed(2)),
            trailingEdgeMm: parseFloat(this.trailingEdgeMm.toFixed(2)),
            taperDifferenceMm: parseFloat(taperDifferenceMm.toFixed(2)),
            effectiveMu: parseFloat(effectiveMu.toFixed(3)),
            padTaperWarning: taperDifferenceMm > 1.8,
            serviceAction: this.leadingEdgeMm < 5.0 ? 'IMMEDIATE_PAD_CHANGE' : 'PADS_LEGAL'
        };
    }
}
