/**
 * Ajith Kumar Racing - Suspension Wishbone Titanium Clevis Load-Cycle Monitor
 */
export class WishboneClevisMonitor {
    evaluateCornerLoads(corner, peakLateralG, wheelContactEvents = 0) {
        const crackInspectionRequired = wheelContactEvents > 0 || peakLateralG >= 3.8;
        return {
            corner,
            crackInspectionRequired,
            action: crackInspectionRequired ? `NDT_CRACK_CHECK_${corner.toUpperCase()}_WISHBONE_CLEVIS` : 'CLEVIS_NOMINAL',
        };
    }
}
