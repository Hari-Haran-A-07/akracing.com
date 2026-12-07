/**
 * Ajith Kumar Racing - Qualifying Theoretical Best-Sector Predictor
 * Computes theoretical purple lap and isolates the highest-gain sector for driver feedback.
 */
export class TheoreticalLapPredictor {
    analyzeSectors(laps = []) {
        if (!laps.length) {
            return { theoreticalBestMs: 0, actualBestMs: 0, unrealizedGainMs: 0, prioritySector: null };
        }

        const bestS1 = Math.min(...laps.map((l) => l.s1Ms));
        const bestS2 = Math.min(...laps.map((l) => l.s2Ms));
        const bestS3 = Math.min(...laps.map((l) => l.s3Ms));

        const theoreticalBestMs = bestS1 + bestS2 + bestS3;
        const bestLap = laps.reduce((minLap, l) => {
            const total = l.s1Ms + l.s2Ms + l.s3Ms;
            return total < (minLap.s1Ms + minLap.s2Ms + minLap.s3Ms) ? l : minLap;
        }, laps[0]);

        const actualBestMs = bestLap.s1Ms + bestLap.s2Ms + bestLap.s3Ms;
        const unrealizedGainMs = actualBestMs - theoreticalBestMs;

        const sectorLosses = [
            { sector: 'S1', lossMs: bestLap.s1Ms - bestS1 },
            { sector: 'S2', lossMs: bestLap.s2Ms - bestS2 },
            { sector: 'S3', lossMs: bestLap.s3Ms - bestS3 },
        ].sort((a, b) => b.lossMs - a.lossMs);

        return {
            theoreticalBestMs,
            actualBestMs,
            unrealizedGainMs,
            prioritySector: unrealizedGainMs > 0 ? sectorLosses[0].sector : 'OPTIMAL_COMBINED_LAP',
            maxSectorLossMs: sectorLosses[0].lossMs,
        };
    }
}
