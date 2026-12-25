/**
 * Ajith Kumar Racing - Full Course Yellow Pit-Entry Early-Box Anticipation Solver
 */
export class FcyEarlyBoxSolver {
    evaluateLateCommit(distanceToPitEntryMeters, speedKmh, fuelWindowOpen = false, tiresWorn = false) {
        const timeToPitEntrySec = distanceToPitEntryMeters / Math.max(5.0, speedKmh / 3.6);
        const decisionWindowValid = timeToPitEntrySec >= 2.2 && timeToPitEntrySec <= 12.0;
        const shouldCommitBox = decisionWindowValid && (fuelWindowOpen || tiresWorn);

        return {
            timeToPitEntrySec: parseFloat(timeToPitEntrySec.toFixed(2)),
            shouldCommitBox,
            radioCall: shouldCommitBox ? 'BOX_BOX_NOW_COMMIT_PIT_ENTRY' : 'STAY_OUT_COMMIT_PAST_BOLLARD',
        };
    }
}
