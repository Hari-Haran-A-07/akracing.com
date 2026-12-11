/**
 * Ajith Kumar Racing - Real-Time Microsector Cumulative Delta & Pace Tracker
 */
export class MicroSectorDeltaTracker {
    evaluateLapProgress(referenceMicroSectorsMs = [], liveMicroSectorsMs = []) {
        const count = Math.min(referenceMicroSectorsMs.length, liveMicroSectorsMs.length);
        if (count === 0) {
            return { completedMicroSectors: 0, cumulativeDeltaSec: 0, sectorColor: 'NEUTRAL' };
        }

        let refSumMs = 0;
        let liveSumMs = 0;
        let gainedCount = 0;

        for (let i = 0; i < count; i++) {
            refSumMs += referenceMicroSectorsMs[i];
            liveSumMs += liveMicroSectorsMs[i];
            if (liveMicroSectorsMs[i] < referenceMicroSectorsMs[i]) gainedCount++;
        }

        const cumulativeDeltaSec = (liveSumMs - refSumMs) / 1000.0;
        const sectorColor = cumulativeDeltaSec < -0.05
            ? 'PURPLE_PERSONAL_BEST_PACE'
            : (cumulativeDeltaSec <= 0.15 ? 'GREEN_ON_TARGET' : 'YELLOW_LOSING_TIME');

        return {
            completedMicroSectors: count,
            gainedMicroSectors: gainedCount,
            cumulativeDeltaSec: parseFloat(cumulativeDeltaSec.toFixed(3)),
            sectorColor,
        };
    }
}
