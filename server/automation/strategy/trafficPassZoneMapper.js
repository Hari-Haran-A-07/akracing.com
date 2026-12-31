/**
 * Ajith Kumar Racing - Multi-Class Traffic Low-Risk Passing Zone Mapper
 */
export class TrafficPassZoneMapper {
    evaluatePassingSector(sectorType, speedDeltaKmh) {
        const safePass = (sectorType === 'LONG_STRAIGHT' || sectorType === 'WIDE_HAIRPIN_BRAKING') && speedDeltaKmh >= 18;
        return {
            safePass,
            tactic: safePass ? 'COMMIT_CLEAN_OUTSIDE_OR_INSIDE_PASS' : 'HOLD_EXIT_LINE_PASS_NEXT_STRAIGHT',
        };
    }
}
