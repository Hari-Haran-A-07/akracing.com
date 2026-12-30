/**
 * Ajith Kumar Racing - Qualifying Push-vs-Abort Decision Advisor
 */
export class QualiPushAbortAdvisor {
    evaluateAfterSector2(s1DeltaMs, s2DeltaMs, tireOverheating = false, enoughTimeForAnotherFlyer = true) {
        const cumulativeDeltaMs = s1DeltaMs + s2DeltaMs;
        const losingSignificantly = cumulativeDeltaMs > 450;

        const shouldAbort = (losingSignificantly || tireOverheating) && enoughTimeForAnotherFlyer;

        return {
            cumulativeDeltaMs,
            shouldAbort,
            radioCall: shouldAbort
                ? 'ABORT_FLYER_COOL_TIRES_AND_RECHARGE_FOR_FINAL_PUSH'
                : 'COMMIT_SECTOR_3_FINISH_PUSH_LAP',
        };
    }
}
