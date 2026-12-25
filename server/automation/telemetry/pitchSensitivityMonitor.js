import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Chassis Pitch Angle & Braking Aero Balance Migration Monitor
 */
export class PitchSensitivityMonitor {
    evaluatePitchShift(frontRideHeightMm, rearRideHeightMm, speedKmh) {
        const rakeMm = rearRideHeightMm - frontRideHeightMm;
        const frontAeroShiftPct = clamp(rakeMm * 0.16, -6.0, 9.0);
        const aeroSensitive = speedKmh >= 190 && Math.abs(frontAeroShiftPct) >= 5.5;

        return {
            rakeMm: parseFloat(rakeMm.toFixed(1)),
            frontAeroShiftPct: parseFloat(frontAeroShiftPct.toFixed(2)),
            aeroSensitive,
            chassisAdvice: frontAeroShiftPct >= 5.5
                ? 'HIGH_NOSE_DIVE_STIFFEN_FRONT_BUMP'
                : (frontAeroShiftPct <= -2.0 ? 'SQUAT_UNDER_THROTTLE_UNDERSTEER' : 'AERO_PLATFORM_BALANCED'),
        };
    }
}
