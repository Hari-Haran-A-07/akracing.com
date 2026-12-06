import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Standing Start Launch Control & Clutch Bite-Point Optimizer
 * Computes target launch RPM and evaluates wheelspin vs bog-down anti-stall risk.
 */
export class LaunchControlOptimizer {
    constructor(antiStallRpm = 3100) {
        this.antiStallRpm = antiStallRpm;
    }

    getTargetLaunchWindow(surfaceCondition = 'DRY', trackTempC = 32.0) {
        const baseRpm = {
            DRY: 5900,
            DAMP: 5100,
            WET: 4500,
        }[surfaceCondition] ?? 5800;

        const thermalAdjust = clamp((trackTempC - 30.0) * 18.0, -250, 350);
        const targetRpm = Math.round(clamp(baseRpm + thermalAdjust, 4100, 6600));

        return {
            surfaceCondition,
            targetRpm,
            bitePointTargetPct: surfaceCondition === 'WET' ? 42.0 : 54.0,
        };
    }

    evaluateLaunchTrace(currentRpm, clutchEngagementPct, rearWheelSlipRatio) {
        let launchState = 'OPTIMAL_TRACTION_LAUNCH';
        let correction = 'HOLD_THROTTLE_FEED_CLUTCH';

        if (currentRpm < this.antiStallRpm && clutchEngagementPct > 70.0) {
            launchState = 'BOG_DOWN_ANTI_STALL_RISK';
            correction = 'PULL_CLUTCH_PADDLE_REBUILD_RPM';
        } else if (rearWheelSlipRatio > 0.24) {
            launchState = 'EXCESSIVE_WHEELSPIN_LAUNCH';
            correction = 'MODULATE_CLUTCH_SHORT_SHIFT_SECOND';
        }

        return {
            currentRpm,
            clutchEngagementPct: parseFloat(clutchEngagementPct.toFixed(1)),
            rearWheelSlipRatio: parseFloat(rearWheelSlipRatio.toFixed(3)),
            launchState,
            correction,
        };
    }
}
