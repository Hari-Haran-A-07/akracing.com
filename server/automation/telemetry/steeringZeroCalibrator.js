/**
 * Ajith Kumar Racing - Steering Column Optical Sensor Zero-Point Drift Calibrator
 */
export class SteeringZeroCalibrator {
    computeZeroTrim(straightLineAvgSteerDeg, lateralG) {
        if (Math.abs(lateralG) > 0.08) return { validSample: false, zeroOffsetDeg: 0 };
        const needsRecal = Math.abs(straightLineAvgSteerDeg) > 1.8;

        return {
            validSample: true,
            zeroOffsetDeg: parseFloat((-straightLineAvgSteerDeg).toFixed(2)),
            needsRecal,
        };
    }
}
