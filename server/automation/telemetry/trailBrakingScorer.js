import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Corner-Entry Trail-Braking Overlap & Apex Rotation Scorer
 */
export class TrailBrakingScorer {
    scoreTurnEntry(brakeAtTurnInPct, brakeAtApexPct, steerAngleAtTurnInDeg) {
        const smoothRelease = brakeAtTurnInPct >= 35.0 && brakeAtApexPct <= 15.0 && brakeAtTurnInPct > brakeAtApexPct;
        const abruptDump = brakeAtTurnInPct >= 60.0 && brakeAtApexPct === 0 && Math.abs(steerAngleAtTurnInDeg) > 45;

        const trailScore = smoothRelease
            ? clamp(95.0 - Math.abs(brakeAtApexPct - 6.0) * 1.8, 60, 100)
            : (abruptDump ? 52.0 : 72.0);

        return {
            trailScore: parseFloat(trailScore.toFixed(1)),
            coachingNote: abruptDump
                ? 'BLEED_BRAKE_PRESSURE_DEEPER_TO_APEX_FOR_NOSE_BITE'
                : (smoothRelease ? 'TEXTBOOK_TRAIL_BRAKE_ROTATION' : 'BUILD_INITIAL_TURN_IN_TRAIL_LOAD'),
        };
    }
}
