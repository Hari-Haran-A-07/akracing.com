/**
 * Ajith Kumar Racing - Dual-Car Qualifying Staggered Slipstream Choreographer
 */
export class StaggeredTowChoreographer {
    planReleaseOffset(targetGapSec = 2.2, pitSpeedKmh = 60, circuitTrackSpeedKmh = 210) {
        const releaseDelaySec = targetGapSec * (circuitTrackSpeedKmh / Math.max(40, circuitTrackSpeedKmh - pitSpeedKmh));
        return {
            car2ReleaseDelaySec: parseFloat(releaseDelaySec.toFixed(1)),
        };
    }
}
