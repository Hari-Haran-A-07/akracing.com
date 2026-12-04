import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - GPS-IMU Sensor Fusion & Lap Beacon Sync Verifier
 * Audits satellite HDOP quality, wheel-vs-GPS speed drift, and start/finish beacon latency.
 */
export class GpsBeaconVerifier {
    constructor(maxHdop = 1.8, maxSpeedDriftPct = 3.5) {
        this.maxHdop = maxHdop;
        this.maxSpeedDriftPct = maxSpeedDriftPct;
    }

    auditLockQuality(satelliteCount, hdop, gpsSpeedKmh, wheelRefSpeedKmh, beaconJitterMs = 2.0) {
        const refSpeed = Math.max(10.0, gpsSpeedKmh);
        const speedDriftPct = Math.abs(wheelRefSpeedKmh - gpsSpeedKmh) / refSpeed * 100.0;

        const gpsLockHealthy = satelliteCount >= 7 && hdop <= this.maxHdop;
        const speedMatchHealthy = speedDriftPct <= this.maxSpeedDriftPct;
        const timingGrade = beaconJitterMs <= 5.0 ? 'FIA_HOMOLOGATED_TIMING' : 'BEACON_JITTER_WARNING';

        const confidenceScore = clamp(
            100 - Math.max(0, 8 - satelliteCount) * 8 - Math.max(0, hdop - 1.2) * 15 - speedDriftPct * 4,
            0,
            100
        );

        return {
            satelliteCount,
            hdop: parseFloat(hdop.toFixed(2)),
            speedDriftPct: parseFloat(speedDriftPct.toFixed(2)),
            gpsLockHealthy,
            speedMatchHealthy,
            timingGrade,
            sensorFusionConfidencePct: parseFloat(confidenceScore.toFixed(1)),
        };
    }
}
