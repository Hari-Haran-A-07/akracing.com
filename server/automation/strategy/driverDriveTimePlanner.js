/**
 * Ajith Kumar Racing - Endurance Multi-Driver Minimum & Maximum Total Drive-Time Planner
 */
export class DriverDriveTimePlanner {
    auditRaceDriveBalance(loggedMinutes, remainingRaceMinutes, minRequiredMinutes = 180, maxAllowedMinutes = 540) {
        const deficitToMin = Math.max(0, minRequiredMinutes - loggedMinutes);
        const headroomToMax = Math.max(0, maxAllowedMinutes - loggedMinutes);
        const canMeetMinimum = deficitToMin <= remainingRaceMinutes;

        return {
            deficitToMinMinutes: deficitToMin,
            headroomToMaxMinutes: headroomToMax,
            canMeetMinimum,
            rosterDirective: !canMeetMinimum
                ? 'IMPOSSIBLE_MIN_DRIVE_TIME_RISK'
                : (headroomToMax <= 25 ? 'CAP_REACHED_SWAP_DRIVER_IMMEDIATELY' : 'DRIVE_TIME_WITHIN_REGULATIONS'),
        };
    }
}
