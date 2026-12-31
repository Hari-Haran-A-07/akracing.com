/**
 * Ajith Kumar Racing - Final-Stint Fuel Margin & Post-Finish Cooldown Sample Guard
 */
export class FinishFuelCoastAllocator {
    calculateFinalMargin(fuelLitersRemaining, lapsRemaining, burnPerLapLiters, sampleReserveLiters = 1.2) {
        const projectedRemainingAtFlagL = fuelLitersRemaining - (lapsRemaining * burnPerLapLiters);
        const deficitForSampleL = Math.max(0, sampleReserveLiters - projectedRemainingAtFlagL);

        return {
            projectedRemainingAtFlagL: parseFloat(projectedRemainingAtFlagL.toFixed(2)),
            saveRequiredPerLapL: lapsRemaining > 0 ? parseFloat((deficitForSampleL / lapsRemaining).toFixed(3)) : 0,
            fuelLegalOutlook: projectedRemainingAtFlagL >= sampleReserveLiters ? 'CLEAR_FUEL_MARGIN' : 'SHORT_SHIFT_PROTECT_1L_SAMPLE',
        };
    }
}
