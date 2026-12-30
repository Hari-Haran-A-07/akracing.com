import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Floating Brake Rotor Bell-Bobbin Radial Play Monitor
 */
export class BrakeBobbinPlayMonitor {
    constructor(maxPlayMm = 0.85) {
        this.maxPlayMm = maxPlayMm;
    }

    inspectCornerBobbins(corner, measuredRadialPlayMm, heavyBrakingHours) {
        const wearPct = clamp(
            (measuredRadialPlayMm / this.maxPlayMm) * 70 + (heavyBrakingHours / 24.0) * 30,
            0,
            100
        );

        return {
            corner,
            wearPct: parseFloat(wearPct.toFixed(1)),
            replaceBobbins: measuredRadialPlayMm >= this.maxPlayMm || wearPct >= 90,
        };
    }
}
