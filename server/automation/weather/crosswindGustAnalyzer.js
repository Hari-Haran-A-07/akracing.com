/**
 * Ajith Kumar Racing - Crosswind Gust Sensitivity & Aero Side-Force Analyzer
 */
export class CrosswindGustAnalyzer {
    analyzeGustLoad(carSpeedKmh, crosswindKmh, sideAreaM2 = 4.6) {
        const airDensity = 1.225;
        const windMs = crosswindKmh / 3.6;
        const carMs = Math.max(10.0, carSpeedKmh / 3.6);
        const yawAngleDeg = (Math.atan2(windMs, carMs) * 180.0) / Math.PI;

        const dynamicPress = 0.5 * airDensity * (Math.pow(carMs, 2) + Math.pow(windMs, 2));
        const lateralSideForceN = dynamicPress * sideAreaM2 * Math.sin((yawAngleDeg * Math.PI) / 180.0) * 1.15;

        return {
            yawAngleDeg: parseFloat(yawAngleDeg.toFixed(2)),
            lateralSideForceN: parseFloat(lateralSideForceN.toFixed(1)),
            stabilityWarning: yawAngleDeg > 6.5 || lateralSideForceN > 1400,
        };
    }
}
