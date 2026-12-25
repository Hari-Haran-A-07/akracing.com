/**
 * Ajith Kumar Racing - Championship Points & Clinch Target Calculator
 */
export class ChampionshipPointsCalculator {
    evaluateTitleScenario(ourPoints, rivalPoints, remainingRaces, maxPointsPerRace = 25) {
        const maxRemainingPoints = remainingRaces * maxPointsPerRace;
        const gap = ourPoints - rivalPoints;
        const mathematicallyClinched = gap > maxRemainingPoints;
        const pointsNeededToClinch = Math.max(0, (rivalPoints + maxRemainingPoints + 1) - ourPoints);

        return {
            pointsLead: gap,
            mathematicallyClinched,
            pointsNeededToClinch,
        };
    }
}
