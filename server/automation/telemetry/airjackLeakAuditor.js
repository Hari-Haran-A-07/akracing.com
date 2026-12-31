/**
 * Ajith Kumar Racing - Pneumatic Airjack Cylinder & Check-Valve Leak Auditor
 */
export class AirjackLeakAuditor {
    auditHoldPressure(initialBar, pressureAfter5SecBar) {
        const dropBar = Math.max(0, initialBar - pressureAfter5SecBar);
        return {
            dropBar: parseFloat(dropBar.toFixed(2)),
            leakDetected: dropBar > 1.2,
            action: dropBar > 1.2 ? 'PLACE_SAFETY_STANDS_AIRJACK_SEALS_LEAKING' : 'AIRJACK_PRESSURE_HELD',
        };
    }
}
