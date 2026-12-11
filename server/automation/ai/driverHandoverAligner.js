/**
 * Ajith Kumar Racing - Pro-to-Am Multi-Driver Cockpit Preset Handover Aligner
 */
export class DriverHandoverAligner {
    computeHandoverClicks(outgoingDriverPrefs, incomingDriverPrefs) {
        const biasDeltaPct = incomingDriverPrefs.brakeBiasPct - outgoingDriverPrefs.brakeBiasPct;
        const tcDelta = incomingDriverPrefs.tcLevel - outgoingDriverPrefs.tcLevel;
        const absDelta = incomingDriverPrefs.absLevel - outgoingDriverPrefs.absLevel;

        return {
            brakeBiasAdjustmentPct: parseFloat(biasDeltaPct.toFixed(1)),
            tcClickDelta: tcDelta,
            absClickDelta: absDelta,
            pitWallChecklist: [
                `BIAS_${biasDeltaPct >= 0 ? '+' : ''}${biasDeltaPct.toFixed(1)}%`,
                `TC_${tcDelta >= 0 ? '+' : ''}${tcDelta}`,
                `ABS_${absDelta >= 0 ? '+' : ''}${absDelta}`,
            ],
        };
    }
}
