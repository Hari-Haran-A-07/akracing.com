# 🏁 Store Integrity, DRS Flap Safety & Dusk Cooling Manual

Reference handbook for `v3.16.0-horizon` runtime fixes and endurance trackside modules.

## 1. Core API & Client Guards

- **DataStore (`server/utils/store.js`)**: Monotonic `_seq` ID generation eliminates same-millisecond collisions; `update('telemetry', 'liveStatus', ...)` merges cleanly into `this.telemetry.liveStatus`.
- **Telemetry Controller (`server/controllers/telemetryController.js`)**: Enforces strict field whitelisting on `PUT` updates and finite bounds on live jitter.
- **Tire Calculations (`client/src/utils/tireCalculations.js`)**: Guards `rollRadiusMm <= 0` so wheel RPS never divides by zero.

## 2. Trackside Safety Thresholds

| Module | Trigger | Action |
|---|---|---|
| `ToneWheelDropoutDetector` | Single wheel `> 35%` below median @ `> 40 km/h` | Inspect Hall sensor / ABS tone ring |
| `DrsFlapLagMonitor` | Close latency `> 140 ms` or open `> 120 km/h` | Increase brake margin / disable DRS |
| `TwilightCoolingCurveModel` | Asphalt drop rate `12 °C/hr` at sunset | Bump cold inflation `+0.24 PSI` per 30m |
