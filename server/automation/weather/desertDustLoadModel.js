/**
 * Ajith Kumar Racing - Desert Endurance Circuit Dust Particulate Load Model
 */
export class DesertDustLoadModel {
    evaluateDustLoad(pm10UgPerM3, lapsRun) {
        const accumulatedDustIndex = (pm10UgPerM3 / 100.0) * lapsRun;
        return {
            accumulatedDustIndex: parseFloat(accumulatedDustIndex.toFixed(1)),
            recommendIntakeClean: accumulatedDustIndex >= 65.0,
        };
    }
}
