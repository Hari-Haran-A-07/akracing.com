/**
 * Ajith Kumar Racing - Upshift Ignition-Cut Torsional Drivetrain Spike Monitor
 */
export class GearCutTorqueSpikeMonitor {
    evaluateUpshiftShock(peakHalfshaftTorqueNm, nominalEngineTorqueNm = 520.0) {
        const shockFactor = peakHalfshaftTorqueNm / Math.max(100, nominalEngineTorqueNm);
        return {
            shockFactor: parseFloat(shockFactor.toFixed(2)),
            excessiveShock: shockFactor >= 1.85,
            calibrationAdvice: shockFactor >= 1.85 ? 'INCREASE_UPSHIFT_CUT_DURATION_+6MS' : 'SHIFT_RECLOSURE_SMOOTH',
        };
    }
}
