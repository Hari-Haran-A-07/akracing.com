/**
 * Ajith Kumar Racing - Active Yaw Moment & Torque Vectoring Differential Calculator
 * Calculates target yaw rate vs actual IMU yaw rate to determine optimal inner/outer wheel torque split.
 */
export class YawMomentController {
    constructor(wheelbaseM = 2.65, trackWidthM = 1.68) {
        this.wheelbase = wheelbaseM;
        this.trackWidth = trackWidthM;
        this.understeerGradient = 0.0018; // rad/(m/s^2)
    }

    calculateTargetYawRate(steerAngleRad, speedMs) {
        // Linear single-track vehicle yaw rate model
        const speedSquared = Math.pow(speedMs, 2);
        const denom = this.wheelbase * (1.0 + (this.understeerGradient * speedSquared));
        return (speedMs / denom) * steerAngleRad;
    }

    calculateTorqueVectoringSplit(steerAngleDeg, speedKmh, actualYawRateRadPerSec, baseTorqueNm) {
        const speedMs = Math.max(1, speedKmh / 3.6);
        const steerAngleRad = (steerAngleDeg * Math.PI) / 180.0;
        const targetYawRate = this.calculateTargetYawRate(steerAngleRad, speedMs);
        const yawError = targetYawRate - actualYawRateRadPerSec;

        // Corrective yaw moment Mz = Kp * yawError
        const Kp = 3800.0; // Nm / (rad/s)
        const correctiveMomentNm = Kp * yawError;

        // Differential torque delta between outer and inner wheels: deltaT = Mz / (rw / trackWidth)
        const torqueDeltaNm = (correctiveMomentNm * 0.34) / this.trackWidth;
        const clampedDelta = Math.max(-baseTorqueNm * 0.35, Math.min(baseTorqueNm * 0.35, torqueDeltaNm));

        return {
            targetYawRate: parseFloat(targetYawRate.toFixed(4)),
            actualYawRate: parseFloat(actualYawRateRadPerSec.toFixed(4)),
            yawError: parseFloat(yawError.toFixed(4)),
            outerWheelTorqueNm: parseFloat((baseTorqueNm / 2 + clampedDelta).toFixed(1)),
            innerWheelTorqueNm: parseFloat((baseTorqueNm / 2 - clampedDelta).toFixed(1)),
            differentialMode: Math.abs(yawError) > 0.05 ? 'ACTIVE_TORQUE_VECTORING' : 'OPEN_PROGRESSIVE'
        };
    }
}
