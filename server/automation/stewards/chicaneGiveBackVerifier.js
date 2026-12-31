/**
 * Ajith Kumar Racing - Chicane Cut Gained-Time Give-Back Compliance Verifier
 */
export class ChicaneGiveBackVerifier {
    verifyGiveBack(gainedAdvantageSec, microSectorTimeGivenBackSec, positionGained, yieldedPositionBack) {
        const timeReturned = microSectorTimeGivenBackSec >= gainedAdvantageSec + 0.15;
        const posReturned = !positionGained || yieldedPositionBack;
        return {
            compliant: timeReturned && posReturned,
            verdict: timeReturned && posReturned ? 'NO_FURTHER_ACTION' : 'RETURN_ADVANTAGE_IMMEDIATELY',
        };
    }
}
