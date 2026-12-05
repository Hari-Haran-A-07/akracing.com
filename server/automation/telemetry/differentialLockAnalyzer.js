import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Mechanical LSD Preload & Ramp-Angle Lockup Analyzer
 * Evaluates driven rear wheel speed differential under coast (entry) vs drive (exit) ramps.
 */
export class DifferentialLockAnalyzer {
    constructor(powerRampDeg = 45, coastRampDeg = 60, preloadNm = 95) {
        this.powerRampDeg = powerRampDeg;
        this.coastRampDeg = coastRampDeg;
        this.preloadNm = preloadNm;
    }

    evaluateLockingBehavior(leftRearKmh, rightRearKmh, throttlePct, brakePct) {
        const avgSpeed = Math.max(5.0, (leftRearKmh + rightRearKmh) / 2.0);
        const speedDiffKmh = Math.abs(leftRearKmh - rightRearKmh);
        const diffRatioPct = (speedDiffKmh / avgSpeed) * 100.0;

        let phase = 'COAST_NEUTRAL';
        let activeRampDeg = this.coastRampDeg;

        if (throttlePct > 25) {
            phase = 'POWER_EXIT';
            activeRampDeg = this.powerRampDeg;
        } else if (brakePct > 15) {
            phase = 'COAST_ENTRY_BRAKING';
            activeRampDeg = this.coastRampDeg;
        }

        // Lower ramp angle yields higher mechanical locking factor
        const theoreticalLockPct = clamp((1.0 - activeRampDeg / 90.0) * 100 + (this.preloadNm / 10.0), 15, 95);
        const isExcessiveOpenSpin = diffRatioPct > 9.5 && throttlePct > 60;

        return {
            phase,
            speedDiffKmh: parseFloat(speedDiffKmh.toFixed(2)),
            diffRatioPct: parseFloat(diffRatioPct.toFixed(2)),
            theoreticalLockPct: parseFloat(theoreticalLockPct.toFixed(1)),
            diagnosis: isExcessiveOpenSpin ? 'CLUTCH_PLATES_SLIPPING_INCREASE_PRELOAD' : 'LSD_LOCK_NOMINAL',
        };
    }
}
