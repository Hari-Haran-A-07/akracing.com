/**
 * Ajith Kumar Racing - Race Weekend Tire Set Inventory & Heat-Cycle Allocator
 */
export class TireSetAllocationPlanner {
    recommendSetForSession(availableSets = [], sessionType = 'RACE') {
        const eligible = availableSets.filter((s) => s.condition !== 'PUNCTURED');
        if (!eligible.length) return { selectedSetId: null, action: 'NO_ELIGIBLE_TIRE_SETS' };

        const sorted = [...eligible].sort((a, b) => {
            if (sessionType === 'QUALI') {
                return a.heatCycles - b.heatCycles || a.lapsRun - b.lapsRun;
            }
            return a.lapsRun - b.lapsRun || a.heatCycles - b.heatCycles;
        });

        return {
            selectedSetId: sorted[0].id,
            heatCycles: sorted[0].heatCycles,
            action: `MOUNT_SET_${sorted[0].id}_FOR_${sessionType}`,
        };
    }
}
