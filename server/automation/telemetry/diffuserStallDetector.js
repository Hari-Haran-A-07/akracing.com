/**
 * Ajith Kumar Racing - Rear Diffuser Strake Stall & Vortex Shedding Detector
 */
export class DiffuserStallDetector {
    detectDiffuserStall(rearRideHeightMm, speedKmh, rearAeroLoadKg, expectedMinLoadKg = 340) {
        const chokedFloor = speedKmh >= 210 && rearRideHeightMm <= 36.0;
        const pressureCollapse = speedKmh >= 210 && rearAeroLoadKg < expectedMinLoadKg * 0.72;

        return {
            chokedFloor,
            pressureCollapse,
            diffuserStatus: pressureCollapse || chokedFloor
                ? 'REAR_DIFFUSER_STALLED_SNAP_OVERSTEER_RISK'
                : 'DIFFUSER_EXPANSION_ATTACHED',
        };
    }
}
