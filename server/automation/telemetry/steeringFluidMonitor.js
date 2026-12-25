/**
 * Ajith Kumar Racing - Electro-Hydraulic Power Steering Fluid Thermal & Cavitation Monitor
 */
export class SteeringFluidMonitor {
    evaluateSteeringCircuit(fluidTempC, pumpPressureBar, minNominalBar = 72.0) {
        const fluidHot = fluidTempC >= 115.0;
        const cavitationDrop = pumpPressureBar < minNominalBar;

        return {
            fluidHot,
            cavitationDrop,
            steeringAlert: cavitationDrop
                ? 'PUMP_CAVITATION_ASSIST_LOSS_WARNING'
                : (fluidHot ? 'STEERING_FLUID_HOT_REDUCE_KERB_LOAD' : 'STEERING_HYDRAULICS_OK'),
        };
    }
}
