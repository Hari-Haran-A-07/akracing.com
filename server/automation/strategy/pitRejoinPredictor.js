/**
 * Ajith Kumar Racing - Pit Lane Rejoin Track-Position & Clean-Air Predictor
 * Projects rejoin gaps relative to competitor cars after serving pit lane time loss.
 */
export class PitRejoinPredictor {
    predictRejoin(pitLossSec, competitors = []) {
        // competitors: [{ car: '#51', gapBehindUsSec: 18.0 }, ...] (positive = behind us, negative = ahead)
        const projectedDeltas = competitors.map((c) => {
            // Positive rejoinedGapSec means competitor is behind us after our pit stop; negative means ahead
            const rejoinedGapSec = c.gapBehindUsSec - pitLossSec;
            return {
                car: c.car,
                rejoinedGapSec: parseFloat(rejoinedGapSec.toFixed(2)),
            };
        });

        const carsAhead = projectedDeltas.filter((c) => c.rejoinedGapSec < 0).sort((a, b) => b.rejoinedGapSec - a.rejoinedGapSec);
        const closestAhead = carsAhead[0] || null;
        const gapToClosestAheadSec = closestAhead ? Math.abs(closestAhead.rejoinedGapSec) : 99.9;

        const cleanAir = gapToClosestAheadSec >= 2.5;

        return {
            closestAheadCar: closestAhead ? closestAhead.car : null,
            gapToClosestAheadSec: parseFloat(gapToClosestAheadSec.toFixed(2)),
            cleanAir,
            rejoinVerdict: cleanAir ? 'CLEAN_AIR_REJOIN_GO' : 'TRAFFIC_REJOIN_DELAY_STOP',
        };
    }
}
