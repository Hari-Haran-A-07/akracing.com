import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Wheel Speed Sensor Lockup & ABS Pulse Modulation Detector
 * Compares 4-corner wheel speeds against GPS ground reference speed during braking zones.
 */
export class AbsLockupMonitor {
    constructor(lockupSlipThreshold = 0.35, absActiveSlipThreshold = 0.12) {
        this.lockupSlipThreshold = lockupSlipThreshold;
        this.absActiveSlipThreshold = absActiveSlipThreshold;
    }

    analyzeBrakingFrame(gpsSpeedKmh, wheelSpeedsKmh, brakePressureBar) {
        if (gpsSpeedKmh <= 25.0 || brakePressureBar <= 15.0) {
            return {
                brakingActive: false,
                corners: { fl: 'IDLE', fr: 'IDLE', rl: 'IDLE', rr: 'IDLE' },
                flatSpotRisk: false,
                absDutyCyclePct: 0,
            };
        }

        const corners = {};
        let modulatingCount = 0;
        let flatSpotRisk = false;
        let maxSlip = 0;

        for (const corner of ['fl', 'fr', 'rl', 'rr']) {
            const wheelKmh = Math.max(0, wheelSpeedsKmh[corner] ?? gpsSpeedKmh);
            const slip = clamp((gpsSpeedKmh - wheelKmh) / gpsSpeedKmh, 0, 1.0);
            maxSlip = Math.max(maxSlip, slip);

            if (slip >= this.lockupSlipThreshold) {
                corners[corner] = 'FLAT_SPOT_LOCKUP';
                flatSpotRisk = true;
                modulatingCount++;
            } else if (slip >= this.absActiveSlipThreshold) {
                corners[corner] = 'ABS_MODULATING';
                modulatingCount++;
            } else {
                corners[corner] = 'FREE_ROLLING';
            }
        }

        const absDutyCyclePct = modulatingCount > 0 ? clamp((maxSlip / 0.40) * 100, 15, 100) : 0;

        return {
            brakingActive: true,
            corners,
            flatSpotRisk,
            maxSlipRatio: parseFloat(maxSlip.toFixed(3)),
            absDutyCyclePct: parseFloat(absDutyCyclePct.toFixed(1)),
        };
    }
}
