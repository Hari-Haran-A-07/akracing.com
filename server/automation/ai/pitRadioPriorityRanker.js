/**
 * Ajith Kumar Racing - High-G Cockpit Radio Suppression & Callout Priority Ranker
 * Suppresses non-critical radio chatter during peak lateral cornering or threshold braking.
 */
export class PitRadioPriorityRanker {
    rankAndFilter(alerts = [], lateralG = 0, brakePct = 0) {
        const highWorkload = Math.abs(lateralG) >= 1.8 || brakePct >= 65.0;

        // Priority 1 = critical safety/mechanical; 2 = strategy; 3 = advisory info
        const sorted = [...alerts].sort((a, b) => a.priority - b.priority);
        const deliverableNow = highWorkload
            ? sorted.filter((a) => a.priority === 1)
            : sorted;

        return {
            highWorkload,
            deliverableNow,
            deferredCount: sorted.length - deliverableNow.length,
        };
    }
}
