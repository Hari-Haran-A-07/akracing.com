/**
 * Ajith Kumar Racing - Two-Car Endurance Double-Stack Pit Queue Solver
 * Quantifies pit-box stacking delay for Car #2 vs staying out an extra lap.
 */
export class DoubleStackSolver {
    evaluateDoubleStack(gapBetweenCarsSec, car1ServiceSec = 22.0, extraLapPaceLossSec = 3.2) {
        const safeGap = Math.max(0, gapBetweenCarsSec);
        // Car #2 waits behind Car #1 whenever track gap is smaller than Car #1 stationary service + release clearance
        const clearanceBufferSec = 2.0;
        const queueDelaySec = Math.max(0, (car1ServiceSec + clearanceBufferSec) - safeGap);
        const stayOutPreferred = queueDelaySec > extraLapPaceLossSec;

        return {
            gapBetweenCarsSec: parseFloat(safeGap.toFixed(2)),
            estimatedQueueWaitSec: parseFloat(queueDelaySec.toFixed(2)),
            extraLapPaceLossSec: parseFloat(extraLapPaceLossSec.toFixed(2)),
            recommendation: stayOutPreferred
                ? 'SPLIT_STRATEGY_CAR2_STAY_OUT_ONE_LAP'
                : 'DOUBLE_STACK_BOTH_CARS_THIS_LAP',
        };
    }
}
