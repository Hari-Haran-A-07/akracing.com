import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Titanium Splitter Skid-Block & Brake Duct Scoop Fatigue Tracker
 */
export class SplitterSkidWearTracker {
    constructor(initialSkidMm = 8.0, minSkidMm = 3.0) {
        this.currentSkidMm = initialSkidMm;
        this.minSkidMm = minSkidMm;
        this.scoopDebrisHits = 0;
    }

    logStintCurbWear(severeKerbsCount, splitterScrapeMeters, gravelHits = 0) {
        this.scoopDebrisHits += gravelHits;
        const wearMm = (severeKerbsCount * 0.015) + (splitterScrapeMeters * 0.004);
        this.currentSkidMm = Math.max(0.5, this.currentSkidMm - wearMm);

        const usableThicknessPct = clamp(
            ((this.currentSkidMm - this.minSkidMm) / (8.0 - this.minSkidMm)) * 100,
            0,
            100
        );

        return {
            currentSkidMm: parseFloat(this.currentSkidMm.toFixed(2)),
            usableThicknessPct: parseFloat(usableThicknessPct.toFixed(1)),
            scoopDebrisHits: this.scoopDebrisHits,
            maintenanceCall: usableThicknessPct <= 15 || this.scoopDebrisHits >= 3
                ? 'INSPECT_SPLITTER_SKIDS_AND_BRAKE_DUCTS'
                : 'FRONT_AERO_HARDWARE_OK',
        };
    }
}
