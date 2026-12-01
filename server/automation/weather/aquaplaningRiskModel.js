import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Dynamic Aquaplaning Critical Speed & Standing Water Risk Model
 * Computes dynamic hydroplaning onset speed based on tire inflation pressure, tread depth,
 * and standing water depth on track sectors.
 */
export class AquaplaningRiskModel {
    /**
     * Calculate critical aquaplaning speed (km/h) based on Horne/NASA hydroplaning scaling
     * adapted for grooved GT3 racing wet tires.
     */
    calculateCriticalSpeedKmh(tirePressurePsi, treadDepthMm = 5.5, standingWaterMm = 2.0) {
        // NASA baseline smooth-tire onset (~16.67 * sqrt(P_psi) km/h) scaled by racing wet groove evacuation (~3.06x)
        const baseGroovedSpeedKmh = 16.67 * Math.sqrt(Math.max(18, tirePressurePsi)) * 3.06;
        const normalizedTread = clamp(treadDepthMm / 6.0, 0.35, 1.15);
        const waterPenalty = clamp(1.0 - (Math.max(0, standingWaterMm - 1.5) * 0.085), 0.55, 1.0);

        const criticalSpeedKmh = baseGroovedSpeedKmh * normalizedTread * waterPenalty;
        return parseFloat(clamp(criticalSpeedKmh, 95.0, 340.0).toFixed(1));
    }

    assessSectorRisk(carSpeedKmh, tirePressurePsi, treadDepthMm, standingWaterMm) {
        const criticalSpeedKmh = this.calculateCriticalSpeedKmh(tirePressurePsi, treadDepthMm, standingWaterMm);
        const marginKmh = criticalSpeedKmh - carSpeedKmh;
        const riskIndex = clamp((carSpeedKmh / criticalSpeedKmh) * 100, 0, 100);

        let riskLevel = 'LOW';
        if (marginKmh <= 0) {
            riskLevel = 'CRITICAL_AQUAPLANING';
        } else if (marginKmh <= 25) {
            riskLevel = 'HIGH_HYDRO_RISK';
        } else if (marginKmh <= 55) {
            riskLevel = 'MODERATE_SPRAY';
        }

        return {
            carSpeedKmh,
            criticalSpeedKmh,
            safetyMarginKmh: parseFloat(marginKmh.toFixed(1)),
            riskIndexPct: parseFloat(riskIndex.toFixed(1)),
            riskLevel,
            recommendedAction: marginKmh <= 0 ? 'LIFT_THROTTLE_STRAIGHT_WHEEL' : 'MAINTAIN_WET_LINE',
        };
    }
}
