import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Magnus Dewpoint & Night Track Condensation Risk Model
 */
export class DewpointCondensationModel {
    calculateDewpointC(ambientTempC, relativeHumidityPct) {
        const rh = clamp(relativeHumidityPct, 5, 100);
        const a = 17.625;
        const b = 243.04;
        const alpha = Math.log(rh / 100.0) + (a * ambientTempC) / (b + ambientTempC);
        return parseFloat(((b * alpha) / (a - alpha)).toFixed(2));
    }

    assessCondensationRisk(ambientTempC, trackSurfaceTempC, relativeHumidityPct) {
        const dewpointC = this.calculateDewpointC(ambientTempC, relativeHumidityPct);
        const spreadC = trackSurfaceTempC - dewpointC;

        let surfaceGripOutlook = 'DRY_NO_CONDENSATION';
        if (spreadC <= 1.2) {
            surfaceGripOutlook = 'CRITICAL_SURFACE_DEW_GREASY_TRACK';
        } else if (spreadC <= 3.0) {
            surfaceGripOutlook = 'APPROACHING_DEWPOINT_MONITOR_KERB_GRIP';
        }

        return {
            dewpointC,
            trackSurfaceSpreadC: parseFloat(spreadC.toFixed(2)),
            surfaceGripOutlook,
        };
    }
}
