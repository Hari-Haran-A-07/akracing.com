/**
 * Ajith Kumar Racing - Night-Stint Driver Cognitive Fatigue & Brake-Marker Drift Monitor
 */
export class DriverFatigueDriftMonitor {
    evaluateStintFatigue(baselineReactionMs, currentReactionMs, missedApexCountLast5Laps, stintMinutes) {
        const reactionSlowdownMs = currentReactionMs - baselineReactionMs;
        const fatigueDetected = reactionSlowdownMs >= 85 || missedApexCountLast5Laps >= 3 || (stintMinutes > 110 && reactionSlowdownMs >= 50);

        return {
            reactionSlowdownMs,
            fatigueDetected,
            pitWallAlert: fatigueDetected ? 'DRIVER_FATIGUE_PREPARE_NEXT_STINT_SWAP' : 'DRIVER_SHARP',
        };
    }
}
