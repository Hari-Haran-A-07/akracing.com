/**
 * Ajith Kumar Racing - Post-Race FIA Parc Fermé Weight & Residual Fuel Sample Auditor
 */
export class PostRaceScrutineeringAuditor {
    constructor(minHomologatedKg = 1285.0, minFuelSampleLiters = 1.0) {
        this.minHomologatedKg = minHomologatedKg;
        this.minFuelSampleLiters = minFuelSampleLiters;
    }

    auditPostRaceCar(measuredScaleKg, extractedFuelSampleLiters) {
        const weightMarginKg = measuredScaleKg - this.minHomologatedKg;
        const fuelSampleMarginL = extractedFuelSampleLiters - this.minFuelSampleLiters;

        const failures = [];
        if (weightMarginKg < 0) failures.push(`UNDERWEIGHT_${Math.abs(weightMarginKg).toFixed(1)}KG`);
        if (fuelSampleMarginL < 0) failures.push('INSUFFICIENT_1L_FUEL_SAMPLE');

        return {
            weightMarginKg: parseFloat(weightMarginKg.toFixed(2)),
            fuelSampleMarginL: parseFloat(fuelSampleMarginL.toFixed(2)),
            scrutineeringPassed: failures.length === 0,
            failures,
            stewardOutcome: failures.length === 0 ? 'PARC_FERME_LEGAL' : 'DSQ_TECHNICAL_INFRINGEMENT',
        };
    }
}
