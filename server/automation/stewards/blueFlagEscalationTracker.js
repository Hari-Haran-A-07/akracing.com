/**
 * Ajith Kumar Racing - Blue-Flag Panel Ignore Warning Escalation Tracker
 */
export class BlueFlagEscalationTracker {
    constructor(maxPanelsBeforePenalty = 3) {
        this.maxPanelsBeforePenalty = maxPanelsBeforePenalty;
        this.ignoredPanels = 0;
    }

    recordPanelPassage(yieldedToLeader) {
        if (yieldedToLeader) {
            this.ignoredPanels = 0;
            return { ignoredPanels: 0, riskLevel: 'CLEARED' };
        }
        this.ignoredPanels++;
        return {
            ignoredPanels: this.ignoredPanels,
            riskLevel: this.ignoredPanels >= this.maxPanelsBeforePenalty
                ? 'IMMEDIATE_PENALTY_YIELD_NEXT_STRAIGHT'
                : 'BLUE_FLAG_WARNING_COUNTING',
        };
    }
}
