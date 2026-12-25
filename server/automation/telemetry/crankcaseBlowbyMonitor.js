/**
 * Ajith Kumar Racing - Dry-Sump Crankcase Blowby Vacuum & Ring-Seal Monitor
 */
export class CrankcaseBlowbyMonitor {
    evaluateVacuum(crankcasePressureMbar, rpm) {
        // Healthy dry-sump maintains negative crankcase vacuum (-80 to -35 mbar) under load
        const positiveBlowby = crankcasePressureMbar > 15.0 && rpm > 4000;
        const weakScavengeVacuum = crankcasePressureMbar > -20.0 && rpm > 6500;

        let ringHealth = 'RING_SEAL_VACUUM_HEALTHY';
        if (positiveBlowby) ringHealth = 'CRITICAL_BLOWBY_PISTON_RING_OR_SCAVENGE_FAULT';
        else if (weakScavengeVacuum) ringHealth = 'INSPECT_SCAVENGE_STAGE_SEALS';

        return {
            crankcasePressureMbar: parseFloat(crankcasePressureMbar.toFixed(1)),
            positiveBlowby,
            ringHealth,
        };
    }
}
