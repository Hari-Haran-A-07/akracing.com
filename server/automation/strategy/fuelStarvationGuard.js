/**
 * Ajith Kumar Racing - Stint-End Fuel Tank Slosh & Pick-Up Starvation Guard
 */
export class FuelStarvationGuard {
    constructor(criticalReserveLiters = 5.5) {
        this.criticalReserveLiters = criticalReserveLiters;
    }

    assessPickupRisk(fuelRemainingLiters, lateralG, collectorPressureBar) {
        const highLateralSlosh = Math.abs(lateralG) >= 1.65;
        const lowTankLevel = fuelRemainingLiters <= this.criticalReserveLiters;
        const railPressureDip = collectorPressureBar < 4.2;

        let riskStatus = 'PICKUP_SUBMERGED_NOMINAL';
        if (railPressureDip || (lowTankLevel && highLateralSlosh && fuelRemainingLiters <= 3.2)) {
            riskStatus = 'CRITICAL_FUEL_STARVATION_BOX_THIS_LAP';
        } else if (lowTankLevel) {
            riskStatus = 'LOW_COLLECTOR_MARGIN_AVOID_KERBS';
        }

        return {
            fuelRemainingLiters: parseFloat(fuelRemainingLiters.toFixed(2)),
            collectorPressureBar: parseFloat(collectorPressureBar.toFixed(2)),
            starvationRisk: riskStatus === 'CRITICAL_FUEL_STARVATION_BOX_THIS_LAP',
            riskStatus,
        };
    }
}
