/**
 * Ajith Kumar Racing - Piezo Knock Sensor Ignition Retard & Octane Safety Guard
 */
export class KnockRetardMonitor {
    evaluateKnockEvents(cylinderKnockRetardDeg = []) {
        if (!cylinderKnockRetardDeg.length) return { maxRetardDeg: 0, knockState: 'CLEAN_COMBUSTION' };
        const maxRetardDeg = Math.max(...cylinderKnockRetardDeg);
        const activeCylinders = cylinderKnockRetardDeg.filter((d) => d > 1.5).length;

        let knockState = 'CLEAN_COMBUSTION';
        if (maxRetardDeg >= 6.0 || activeCylinders >= 3) knockState = 'SEVERE_DETONATION_SWITCH_RICH_MAP';
        else if (maxRetardDeg >= 2.5) knockState = 'MODERATE_KNOCK_RETARD_ACTIVE';

        return {
            maxRetardDeg: parseFloat(maxRetardDeg.toFixed(1)),
            activeCylinders,
            knockState,
        };
    }
}
