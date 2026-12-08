import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Front Splitter Aero Stall & Porpoising Oscillation Detector
 * Detects vertical bouncing resonance and sudden high-speed downforce drops.
 */
export class AeroStallPorpoisingDetector {
    constructor(maxSafeVerticalG = 0.85, minFrontRideHeightMm = 26.0) {
        this.maxSafeVerticalG = maxSafeVerticalG;
        this.minFrontRideHeightMm = minFrontRideHeightMm;
    }

    evaluateAeroStability(speedKmh, verticalOscillationG, frontRideHeightMm, oscillationFreqHz = 0) {
        const highSpeedZone = speedKmh >= 220.0;
        const splitterStalling = highSpeedZone && frontRideHeightMm <= this.minFrontRideHeightMm;
        const porpoisingResonance = highSpeedZone && verticalOscillationG >= this.maxSafeVerticalG && oscillationFreqHz >= 3.5;

        const severityIndex = clamp(
            (verticalOscillationG / this.maxSafeVerticalG) * 55 + (splitterStalling ? 45 : 0),
            0,
            100
        );

        let aeroState = 'LAMINAR_STABLE';
        let engineeringFix = 'RIDE_HEIGHT_OPTIMAL';

        if (porpoisingResonance && splitterStalling) {
            aeroState = 'CRITICAL_PORPOISING_SPLITTER_STALL';
            engineeringFix = 'RAISE_FRONT_RIDE_HEIGHT_+2MM_STIFFEN_HEAVE_SPRING';
        } else if (splitterStalling) {
            aeroState = 'SPLITTER_STALL_WARNING';
            engineeringFix = 'ADD_FRONT_BUMP_RUBBER_PACKER_+1MM';
        } else if (porpoisingResonance) {
            aeroState = 'HIGH_SPEED_PORPOISING_DETECTED';
            engineeringFix = 'INCREASE_HIGH_SPEED_REBOUND_DAMPING';
        }

        return {
            highSpeedZone,
            splitterStalling,
            porpoisingResonance,
            severityIndex: parseFloat(severityIndex.toFixed(1)),
            aeroState,
            engineeringFix,
        };
    }
}
