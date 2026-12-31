/**
 * Ajith Kumar Racing - Concise Pit-Wall Driver Radio Message Builder
 */
export class PitScriptBuilder {
    buildCallout({ boxThisLap = false, targetLapTime = null, tireCompound = 'MEDIUM', biasShift = null }) {
        const parts = [];
        if (boxThisLap) parts.push(`BOX THIS LAP FOR ${tireCompound}`);
        if (biasShift) parts.push(`BIAS ${biasShift}`);
        if (targetLapTime) parts.push(`TARGET ${targetLapTime}`);
        return parts.length ? parts.join(' — ') : 'MODE GREEN KEEP PUSHING';
    }
}
