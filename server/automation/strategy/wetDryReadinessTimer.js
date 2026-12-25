/**
 * Ajith Kumar Racing - Crossover Pit Crew Tire Blanket Readiness Timer
 */
export class WetDryReadinessTimer {
    evaluateCrewReadiness(slickBlanketTempC, targetBlanketTempC = 75.0, crewStagedInPitBox = false) {
        const tempReady = slickBlanketTempC >= targetBlanketTempC - 4.0;
        const readyForInstantStop = tempReady && crewStagedInPitBox;

        return {
            tempReady,
            crewStagedInPitBox,
            readyForInstantStop,
            status: readyForInstantStop ? 'CREW_AND_SLICKS_READY_GREEN' : 'STAGING_SLICK_BLANKETS_WAIT',
        };
    }
}
