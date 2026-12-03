/**
 * Ajith Kumar Racing - Out-Lap Tire Warm-Up Pace & Energy Injection Advisor
 */
export class OutlapWarmupAdvisor {
    generateAdvice(blanketExitTempC, targetGreenFlagTempC, trackTempC) {
        const tempDeficitC = targetGreenFlagTempC - blanketExitTempC;
        const coldTrackFactor = trackTempC < 24.0;

        if (tempDeficitC <= 4.0 && !coldTrackFactor) {
            return {
                tempDeficitC: parseFloat(tempDeficitC.toFixed(1)),
                focusSector: 'SECTOR_3_EXIT',
                coachingCall: 'NORMAL_OUTLAP_PUSH_CLEAN_AIR',
                targetBrakeHeatBalance: 'STANDARD',
            };
        }

        return {
            tempDeficitC: parseFloat(tempDeficitC.toFixed(1)),
            focusSector: 'ALL_SECTORS_BRAKING_AND_LATERAL',
            coachingCall: coldTrackFactor
                ? 'HEAVY_TRAIL_BRAKE_AND_HIGH_LATERAL_LOAD'
                : 'FIRM_STRAIGHT_BRAKING_BUILD_CARCASS_HEAT',
            targetBrakeHeatBalance: 'FRONT_BIASED_RADIATE_RIM_HEAT',
        };
    }
}
