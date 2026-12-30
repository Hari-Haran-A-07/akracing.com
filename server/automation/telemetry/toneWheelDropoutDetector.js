/**
 * Ajith Kumar Racing - Wheel Speed Hall Sensor & ABS Tone-Wheel Dropout Detector
 */
export class ToneWheelDropoutDetector {
    detectDropouts(wheelSpeeds = {}, brakeActive = false) {
        const values = ['fl', 'fr', 'rl', 'rr'].map((c) => ({ corner: c, speed: wheelSpeeds[c] ?? 0 }));
        const sorted = [...values].sort((a, b) => a.speed - b.speed);
        const medianSpeed = (sorted[1].speed + sorted[2].speed) / 2.0;

        if (medianSpeed < 40.0 || brakeActive) {
            return { dropoutCorners: [], faultDetected: false, status: 'WHEEL_SENSORS_PLAUSIBLE' };
        }

        const dropoutCorners = values
            .filter((v) => (medianSpeed - v.speed) / medianSpeed > 0.35)
            .map((v) => v.corner);

        return {
            medianSpeedKmh: parseFloat(medianSpeed.toFixed(1)),
            dropoutCorners,
            faultDetected: dropoutCorners.length > 0,
            status: dropoutCorners.length > 0
                ? `HALL_SENSOR_OR_TONE_RING_FAULT_${dropoutCorners.join('_').toUpperCase()}`
                : 'WHEEL_SENSORS_PLAUSIBLE',
        };
    }
}
