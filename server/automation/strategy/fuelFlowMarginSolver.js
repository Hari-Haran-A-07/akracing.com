/**
 * Ajith Kumar Racing - Endurance Fuel Rig Flow Calibration & Margin Solver
 */
export class FuelFlowMarginSolver {
    calculateRigStopTime(fuelRequiredLiters, measuredFlowLitersPerSec = 2.32, connectDisconnectSec = 2.4) {
        const safeFlow = Math.max(0.5, measuredFlowLitersPerSec);
        const nozzleOpenSec = fuelRequiredLiters / safeFlow;
        const totalRigSec = nozzleOpenSec + connectDisconnectSec;

        return {
            nozzleOpenSec: parseFloat(nozzleOpenSec.toFixed(2)),
            totalRigSec: parseFloat(totalRigSec.toFixed(2)),
        };
    }
}
