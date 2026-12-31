/**
 * Ajith Kumar Racing - Variable Valve Timing (VVT) Cam-Phaser Response Monitor
 */
export class VvtCamPhaserMonitor {
    constructor(maxPhaseErrorDeg = 3.5) {
        this.maxPhaseErrorDeg = maxPhaseErrorDeg;
    }

    evaluatePhasers(targetIntakeDeg, actualIntakeDeg, oilPressureBar) {
        const phaseErrorDeg = Math.abs(targetIntakeDeg - actualIntakeDeg);
        const fault = phaseErrorDeg > this.maxPhaseErrorDeg;

        return {
            phaseErrorDeg: parseFloat(phaseErrorDeg.toFixed(2)),
            fault,
            diagnosis: fault
                ? (oilPressureBar < 3.0 ? 'LOW_OIL_PRESSURE_CAUSING_PHASER_LAG' : 'VVT_SOLENOID_SLUDGE_OR_STICK')
                : 'CAM_PHASING_ACCURATE',
        };
    }
}
