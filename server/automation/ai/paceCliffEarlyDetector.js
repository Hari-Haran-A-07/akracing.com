/**
 * Ajith Kumar Racing - Real-Time Stint Tire Cliff Early-Warning Detector
 */
export class PaceCliffEarlyDetector {
    detectCliffSlope(lastThreeLapTimesSec = []) {
        if (lastThreeLapTimesSec.length < 3) return { cliffDetected: false };
        const [l1, l2, l3] = lastThreeLapTimesSec;
        const delta12 = l2 - l1;
        const delta23 = l3 - l2;
        const acceleratingDrop = delta12 > 0.35 && delta23 > delta12 * 1.4;

        return {
            delta12Sec: parseFloat(delta12.toFixed(3)),
            delta23Sec: parseFloat(delta23.toFixed(3)),
            cliffDetected: acceleratingDrop,
            call: acceleratingDrop ? 'TIRE_CLIFF_DETECTED_OPEN_PIT_WINDOW_NOW' : 'DEGRADATION_LINEAR',
        };
    }
}
