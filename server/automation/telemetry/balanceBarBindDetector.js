/**
 * Ajith Kumar Racing - Dual Master-Cylinder Brake Balance-Bar Bind Detector
 */
export class BalanceBarBindDetector {
    detectBind(commandedBiasPct, frontPressBar, rearPressBar) {
        const totalPress = frontPressBar + rearPressBar;
        if (totalPress < 20.0) return { measuredFrontBiasPct: commandedBiasPct, bound: false };

        const measuredFrontBiasPct = (frontPressBar / totalPress) * 100.0;
        const discrepancyPct = Math.abs(measuredFrontBiasPct - commandedBiasPct);

        return {
            measuredFrontBiasPct: parseFloat(measuredFrontBiasPct.toFixed(1)),
            discrepancyPct: parseFloat(discrepancyPct.toFixed(1)),
            bound: discrepancyPct > 4.5,
        };
    }
}
