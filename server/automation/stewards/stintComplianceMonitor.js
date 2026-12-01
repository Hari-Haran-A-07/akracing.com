/**
 * Ajith Kumar Racing - Endurance Driver Stint Limit & Mandatory Pit Stop Duration Auditor
 * Enforces FIA GT3 / 24H Series maximum continuous driving stint caps and minimum pit lane dwell times.
 */
export class StintComplianceMonitor {
    constructor(maxStintMinutes = 65.0, minMandatoryPitSeconds = 75.0) {
        this.maxStintMinutes = maxStintMinutes;
        this.minMandatoryPitSeconds = minMandatoryPitSeconds;
    }

    auditDriverStint(driverName, elapsedStintMinutes, avgLapTimeMinutes) {
        const remainingAllowedMinutes = this.maxStintMinutes - elapsedStintMinutes;
        const estimatedLapsBeforePenalty = Math.floor(remainingAllowedMinutes / Math.max(0.5, avgLapTimeMinutes));

        let status = 'STINT_LEGAL';
        if (remainingAllowedMinutes <= 0) {
            status = 'PENALTY_MAX_STINT_EXCEEDED';
        } else if (estimatedLapsBeforePenalty <= 2) {
            status = 'BOX_IMMEDIATELY_STINT_LIMIT';
        } else if (estimatedLapsBeforePenalty <= 5) {
            status = 'PREPARE_DRIVER_SWAP';
        }

        return {
            driverName,
            elapsedStintMinutes: parseFloat(elapsedStintMinutes.toFixed(2)),
            remainingAllowedMinutes: parseFloat(Math.max(0, remainingAllowedMinutes).toFixed(2)),
            estimatedLapsBeforePenalty: Math.max(0, estimatedLapsBeforePenalty),
            status,
        };
    }

    auditPitDwellTime(pitEntryTimestampMs, pitExitTimestampMs) {
        const dwellSeconds = Math.max(0, (pitExitTimestampMs - pitEntryTimestampMs) / 1000.0);
        const deltaSeconds = dwellSeconds - this.minMandatoryPitSeconds;

        return {
            dwellSeconds: parseFloat(dwellSeconds.toFixed(2)),
            minRequiredSeconds: this.minMandatoryPitSeconds,
            deltaSeconds: parseFloat(deltaSeconds.toFixed(2)),
            compliant: deltaSeconds >= 0,
            verdict: deltaSeconds >= 0 ? 'MANDATORY_STOP_VALID' : 'STOP_AND_GO_SHORT_PIT_VIOLATION',
        };
    }
}
