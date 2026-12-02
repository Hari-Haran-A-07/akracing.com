import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - 12V Motorsport Electrical Bus & Load Shedding Controller
 * Monitors alternator capacity vs active consumer draw and sheds non-essential loads
 * when battery voltage drops below safe ignition/ECU thresholds.
 */
export class ElectricalLoadManager {
    constructor() {
        this.consumerAmps = {
            ecu_ignition: 12.0,
            fuel_pumps: 18.0,
            abs_unit: 15.0,
            telemetry_logger: 5.0,
            headlights_endurance: 14.0,
            wiper_motor: 8.0,
            cool_suit: 9.0,
            cockpit_blower: 7.0,
        };
        this.shedOrder = ['cockpit_blower', 'cool_suit', 'wiper_motor', 'headlights_endurance'];
    }

    evaluateBus(batteryVoltageV, engineRpm, activeConsumers = [], alternatorHealthy = true) {
        const alternatorCapacityAmps = alternatorHealthy
            ? (engineRpm >= 2000 ? clamp(45 + (engineRpm - 2000) * 0.015, 45, 110) : 25.0)
            : 0.0;

        const totalDrawAmps = activeConsumers.reduce((sum, name) => sum + (this.consumerAmps[name] || 0), 0);
        const netBalanceAmps = alternatorCapacityAmps - totalDrawAmps;

        const isCriticalVoltage = batteryVoltageV < 12.1 || (!alternatorHealthy && batteryVoltageV < 12.6);
        const isDeficit = netBalanceAmps < -5.0;

        const shedConsumers = [];
        if (isCriticalVoltage || (isDeficit && engineRpm > 3500)) {
            let recoveredAmps = 0;
            for (const candidate of this.shedOrder) {
                if (activeConsumers.includes(candidate)) {
                    shedConsumers.push(candidate);
                    recoveredAmps += this.consumerAmps[candidate];
                    if (netBalanceAmps + recoveredAmps >= 0 && batteryVoltageV >= 12.1) break;
                }
            }
        }

        let busStatus = 'NOMINAL';
        if (shedConsumers.length > 0 || isCriticalVoltage) {
            busStatus = 'CRITICAL_LOAD_SHED_ACTIVE';
        } else if (isDeficit) {
            busStatus = 'ALTERNATOR_DEFICIT_WARNING';
        }

        return {
            batteryVoltageV: parseFloat(batteryVoltageV.toFixed(2)),
            alternatorCapacityAmps: parseFloat(alternatorCapacityAmps.toFixed(1)),
            totalDrawAmps: parseFloat(totalDrawAmps.toFixed(1)),
            netBalanceAmps: parseFloat(netBalanceAmps.toFixed(1)),
            shedConsumers,
            busStatus,
        };
    }
}
