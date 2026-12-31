/**
 * Ajith Kumar Racing - Sunlit vs Tree-Shaded Corner Thermal Grip Split Model
 */
export class ShadedCornerGripModel {
    computeGripSplit(sunlitAsphaltC, shadedAsphaltC) {
        const tempDropC = Math.max(0, sunlitAsphaltC - shadedAsphaltC);
        const shadedGripLossPct = tempDropC * 0.28;

        return {
            tempDropC: parseFloat(tempDropC.toFixed(1)),
            shadedGripLossPct: parseFloat(shadedGripLossPct.toFixed(2)),
            alert: tempDropC >= 9.0 ? 'WARN_DRIVER_COLD_SHADED_APEX_UNDERSTEER' : 'UNIFORM_TRACK_TEMP',
        };
    }
}
