/**
 * Ajith Kumar Racing - 24H Night-Stint Driver Rest & Rotation Scheduler
 */
export class NightRotationFatiguePlanner {
    selectFreshDriver(drivers = []) {
        // drivers: [{ name, hoursSinceLastStint, completedStints, nightSpecialist }, ...]
        if (!drivers.length) return null;
        const scored = [...drivers].sort((a, b) => {
            const aScore = (a.hoursSinceLastStint * 2) + (a.nightSpecialist ? 3 : 0) - a.completedStints;
            const bScore = (b.hoursSinceLastStint * 2) + (b.nightSpecialist ? 3 : 0) - b.completedStints;
            return bScore - aScore;
        });
        return {
            nextDriver: scored[0].name,
            hoursRested: scored[0].hoursSinceLastStint,
        };
    }
}
