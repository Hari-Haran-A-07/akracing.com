/**
 * Ajith Kumar Racing - Endurance Refueling Pit-Crew PPE & Fire Extinguisher Auditor
 */
export class PitCrewPpeAuditor {
    auditRefuelSafety(crewChecklist = {}) {
        const {
            allVisorsClosed = false,
            balaclavasWorn = false,
            fireExtinguisherManned = false,
            deadmanValveTested = false,
        } = crewChecklist;

        const violations = [];
        if (!allVisorsClosed) violations.push('OPEN_HELMET_VISOR');
        if (!balaclavasWorn) violations.push('MISSING_NOMEX_BALACLAVA');
        if (!fireExtinguisherManned) violations.push('UNMANNED_FIRE_EXTINGUISHER');
        if (!deadmanValveTested) violations.push('DEADMAN_VALVE_UNVERIFIED');

        return {
            refuelAuthorized: violations.length === 0,
            violations,
            stewardVerdict: violations.length === 0 ? 'FIA_REFUEL_SAFETY_COMPLIANT' : 'HOLD_REFUEL_FINE_AND_PENALTY_RISK',
        };
    }
}
