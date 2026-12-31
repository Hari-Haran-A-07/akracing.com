/**
 * Ajith Kumar Racing - FIA Endurance Mandatory Driver Off-Track Rest Interval Auditor
 */
export class DriverRestComplianceAuditor {
    auditRestInterval(minutesSinceLastStint, minMandatoryRestMinutes = 60) {
        const clearedToDrive = minutesSinceLastStint >= minMandatoryRestMinutes;
        return {
            clearedToDrive,
            minutesRemaining: Math.max(0, minMandatoryRestMinutes - minutesSinceLastStint),
        };
    }
}
