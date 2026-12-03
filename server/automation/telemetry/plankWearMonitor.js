/**
 * Ajith Kumar Racing - Laser Ride-Height Bottoming & FIA Skid-Block Plank Monitor
 * Tracks high-speed floor impacts and forecasts remaining legal post-race plank thickness.
 */
export class PlankWearMonitor {
    constructor(initialThicknessMm = 10.0, minLegalThicknessMm = 9.0) {
        this.thicknessMm = initialThicknessMm;
        this.minLegalThicknessMm = minLegalThicknessMm;
        this.bottomingStrikes = 0;
    }

    recordRideHeightSample(frontLaserMm, rearLaserMm, speedKmh) {
        let strikeSeverity = 0;

        if (speedKmh >= 200 && (frontLaserMm <= 6.0 || rearLaserMm <= 8.0)) {
            this.bottomingStrikes++;
            const depthPenalty = Math.max(0, 6.5 - Math.min(frontLaserMm, rearLaserMm));
            strikeSeverity = (speedKmh / 280.0) * (0.003 + depthPenalty * 0.0012);
            this.thicknessMm = Math.max(7.0, this.thicknessMm - strikeSeverity);
        }

        const marginAboveMinMm = this.thicknessMm - this.minLegalThicknessMm;
        let legalityStatus = 'FIA_LEGAL_MARGIN';
        if (marginAboveMinMm < 0) {
            legalityStatus = 'DSQ_RISK_PLANK_EXCEEDED';
        } else if (marginAboveMinMm < 0.25) {
            legalityStatus = 'RAISE_FRONT_PACKERS_WARNING';
        }

        return {
            remainingThicknessMm: parseFloat(this.thicknessMm.toFixed(3)),
            marginAboveMinMm: parseFloat(marginAboveMinMm.toFixed(3)),
            bottomingStrikes: this.bottomingStrikes,
            strikeDetected: strikeSeverity > 0,
            legalityStatus,
        };
    }
}
