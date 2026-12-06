/**
 * Ajith Kumar Racing - 24H Series / FIA Endurance Slow Zone (60 km/h) Monitor
 */
export class SlowZoneComplianceMonitor {
    constructor(zoneLimitKmh = 60.0) {
        this.zoneLimitKmh = zoneLimitKmh;
    }

    auditSlowZone(zoneActive, currentSpeedKmh, distanceToBoardM = 0) {
        if (!zoneActive) {
            return {
                zoneActive: false,
                compliant: true,
                verdict: 'GREEN_SECTOR_FULL_SPEED',
            };
        }

        // Entering slow zone countdown (approaching board)
        if (distanceToBoardM > 0) {
            const marginKmh = currentSpeedKmh - this.zoneLimitKmh;
            return {
                zoneActive: true,
                phase: 'APPROACH_BOARD',
                compliant: true,
                verdict: marginKmh > 40 && distanceToBoardM < 60
                    ? 'BRAKE_FIRM_SLOW_ZONE_AHEAD'
                    : 'APPROACHING_SLOW_ZONE_ON_TARGET',
            };
        }

        // Inside active slow zone corridor (0.5 km/h tolerance)
        const overspeedKmh = Math.max(0, currentSpeedKmh - this.zoneLimitKmh);
        const compliant = currentSpeedKmh <= this.zoneLimitKmh + 0.5;

        return {
            zoneActive: true,
            phase: 'IN_CORRIDOR',
            overspeedKmh: parseFloat(overspeedKmh.toFixed(1)),
            compliant,
            verdict: compliant ? 'SLOW_ZONE_COMPLIANT' : 'STOP_AND_GO_SLOW_ZONE_SPEEDING',
        };
    }
}
