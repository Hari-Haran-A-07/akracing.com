/**
 * Ajith Kumar Racing - FCY Tire Cooling & Cold Pressure Drop Compensator
 */
export class FcyPressureLossCompensator {
    estimateRestartDropPsi(hotPressurePsi, hotCarcassTempC, expectedFcyTempDropC) {
        const kelvinsHot = hotCarcassTempC + 273.15;
        const kelvinsCold = Math.max(250, (hotCarcassTempC - expectedFcyTempDropC) + 273.15);
        const absHot = hotPressurePsi + 14.696;
        const absAfter = absHot * (kelvinsCold / kelvinsHot);
        const pressureAfterPsi = absAfter - 14.696;

        return {
            projectedPressurePsi: parseFloat(pressureAfterPsi.toFixed(2)),
            psiDrop: parseFloat((hotPressurePsi - pressureAfterPsi).toFixed(2)),
        };
    }
}
