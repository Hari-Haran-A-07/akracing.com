/**
 * Ajith Kumar Racing - Endurance Dry-Break Fuel Coupling Vent & Lock Monitor
 */
export class FuelCouplingPressureMonitor {
    auditRefuelCoupling(couplingLocked, ventVaporPressureMbar) {
        const vaporLockRisk = ventVaporPressureMbar > 180.0;
        return {
            safeToFlow: couplingLocked && !vaporLockRisk,
            alert: !couplingLocked
                ? 'DRY_BREAK_UNLATCHED_ABORT_FLOW'
                : (vaporLockRisk ? 'TANK_VENT_RESTRICTED_SLOW_FILL_RATE' : 'FUEL_RIG_SEALED_FLOW_OK'),
        };
    }
}
