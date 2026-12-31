/**
 * Ajith Kumar Racing - Real-Time Tire Graining vs Blistering Driver Coaching Advisor
 */
export class TireRemediationAdvisor {
    recommendFix(condition) {
        if (condition === 'GRAINING_DETECTED') {
            return { condition, instruction: 'SMOOTH_STEERING_INPUTS_CLEAN_PHASE_3_LAPS_TO_CLEAR_GRAINING' };
        }
        if (condition === 'CRITICAL_BLISTERING') {
            return { condition, instruction: 'REDUCE_ENTRY_SPEED_AVOID_LONG_HIGH_G_LOADS_PREPARE_BOX' };
        }
        return { condition, instruction: 'PUSH_NORMAL_TIRE_CARCASS_HEALTHY' };
    }
}
