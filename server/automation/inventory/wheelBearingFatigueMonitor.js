import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - 4-Corner Wheel Bearing Vibration & Hub Play Fatigue Monitor
 */
export class WheelBearingFatigueMonitor {
    constructor(maxVibrationRmsG = 3.2, maxHubTempC = 118.0) {
        this.maxVibrationRmsG = maxVibrationRmsG;
        this.maxHubTempC = maxHubTempC;
    }

    inspectCorner(corner, vibrationRmsG, hubTempC, distanceKm) {
        const vibOverload = vibrationRmsG >= this.maxVibrationRmsG;
        const thermalOverload = hubTempC >= this.maxHubTempC;
        const wearIndexPct = clamp((distanceKm / 4500.0) * 65 + (vibrationRmsG / this.maxVibrationRmsG) * 35, 0, 100);

        let verdict = 'BEARING_NOMINAL';
        if (vibOverload && thermalOverload) {
            verdict = `CRITICAL_REPLACE_${corner.toUpperCase()}_HUB_IMMEDIATELY`;
        } else if (vibOverload || thermalOverload || wearIndexPct >= 85) {
            verdict = `INSPECT_${corner.toUpperCase()}_HUB_AXIAL_PLAY`;
        }

        return {
            corner,
            wearIndexPct: parseFloat(wearIndexPct.toFixed(1)),
            verdict,
        };
    }
}
