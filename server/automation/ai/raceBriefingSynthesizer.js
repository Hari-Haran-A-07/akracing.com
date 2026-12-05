/**
 * Ajith Kumar Racing - Multi-Stint Race Engineer Radio Briefing Synthesizer
 */
export class RaceBriefingSynthesizer {
    synthesizeBriefing({ fuelCritical = false, tireBlistering = false, alternatorFault = false, undercutAvailable = false }) {
        const actionItems = [];

        if (alternatorFault) actionItems.push({ priority: 1, call: 'SHED_AUX_LOADS_CHECK_12V_BUS' });
        if (fuelCritical) actionItems.push({ priority: 2, call: 'ENGAGE_LIFT_AND_COAST_MAP_3' });
        if (tireBlistering) actionItems.push({ priority: 3, call: 'COOL_FRONT_TIRES_AVOID_KERBS' });
        if (undercutAvailable) actionItems.push({ priority: 4, call: 'BOX_THIS_LAP_FOR_UNDERCUT' });

        if (actionItems.length === 0) {
            actionItems.push({ priority: 5, call: 'ALL_SYSTEMS_GREEN_MAINTAIN_PACE' });
        }

        return {
            priorityTopCall: actionItems[0].call,
            actionCount: actionItems.length,
            actionItems,
        };
    }
}
