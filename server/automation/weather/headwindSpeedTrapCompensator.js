/**
 * Ajith Kumar Racing - Straight-Line Headwind / Tailwind Aerodynamic Airspeed Compensator
 */
export class HeadwindSpeedTrapCompensator {
    analyzeStraightAero(groundSpeedKmh, windSpeedKmh, windRelativeDeg) {
        // 0 deg = pure headwind; 180 deg = pure tailwind
        const rad = (windRelativeDeg * Math.PI) / 180.0;
        const headwindComponentKmh = windSpeedKmh * Math.cos(rad);
        const trueAirspeedKmh = Math.max(0, groundSpeedKmh + headwindComponentKmh);

        // Aero downforce & drag scale with airspeed squared vs ground speed squared
        const aeroPressureMultiplier = Math.pow(trueAirspeedKmh / Math.max(10, groundSpeedKmh), 2);
        const brakingAdjustmentM = headwindComponentKmh * 0.45; // Tailwind requires earlier braking

        return {
            headwindComponentKmh: parseFloat(headwindComponentKmh.toFixed(1)),
            trueAirspeedKmh: parseFloat(trueAirspeedKmh.toFixed(1)),
            aeroPressureMultiplier: parseFloat(aeroPressureMultiplier.toFixed(3)),
            brakingMarkerShiftMeters: parseFloat((-brakingAdjustmentM).toFixed(1)),
        };
    }
}
