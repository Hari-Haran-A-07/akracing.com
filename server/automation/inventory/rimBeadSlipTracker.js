/**
 * Ajith Kumar Racing - Forged Wheel Rim Bead-Knurling Tire Slip Tracker
 */
export class RimBeadSlipTracker {
    auditTireRotation(corner, angularSlipDeg) {
        const slipExceeded = Math.abs(angularSlipDeg) > 12.0;
        return {
            corner,
            angularSlipDeg: parseFloat(angularSlipDeg.toFixed(1)),
            rebalanceNeeded: slipExceeded,
            action: slipExceeded ? `REBALANCE_${corner.toUpperCase()}_ASSEMBLY_CHECK_KNURLING` : 'TIRE_BEAD_LOCKED',
        };
    }
}
