# 📜 Changelog - Ajith Kumar Racing Ecosystem

## [3.5.0-endurance] - 2026-12-02

### 🛠️ Chassis, Braking & Power Systems
- **UTF-8 BOM Configuration Fix (`ecosystem.config.json`)**: Stripped stray UTF-8 BOM restoring clean JSON parsing in CI and `ecosystemTest.js`.
- **Brake Bias Migration Stabilizer (`server/automation/telemetry/brakeBiasStabilizer.js`)**: Computes longitudinal braking weight transfer and recommends bias clicks to prevent rear lockups.
- **12V Electrical Load Manager (`server/automation/telemetry/electricalLoadManager.js`)**: Monitors alternator output vs consumer draw with tiered load shedding under low-voltage faults.
- **ABS & Wheel Lockup Monitor (`server/automation/telemetry/absLockupMonitor.js`)**: Tracks 4-corner wheel slip vs GPS ground speed for ABS duty cycle and flat-spot detection.

### 🏁 Endurance Strategy, Stewards & Analytics
- **Multi-Class Traffic Loss Estimator (`server/automation/strategy/trafficLossEstimator.js`)**: Forecasts lap delay across slower GT3-Am/GT4 traffic and blue-flag compliance rates.
- **Qualifying Slipstream Tow Planner (`server/automation/strategy/slipstreamTowPlanner.js`)**: Models straight-line draft benefit against dirty-air cornering wash.
- **Pit Blend-Line Auditor (`server/automation/stewards/pitBlendLineMonitor.js`)**: Detects white blend-line crossings at pit entry and pit exit.
- **Engine Mileage & Over-Rev Auditor (`server/automation/inventory/engineMileageAuditor.js`)**: Tracks weighted power-unit hours and downshift over-rev fatigue.
- **Driver Consistency Scorer (`server/automation/ai/driverConsistencyScorer.js`)**: Evaluates lap time and apex speed standard deviations across stints.

### 🧪 Automated Testing & Documentation
- **Unit Test Suites (`server/tests/chassisElectricalTest.js`, `server/tests/enduranceOpsTest.js`)**: Strict `node:assert/strict` coverage integrated into `npm test` alongside `ecosystemTest.js`.
- **Technical Manual (`docs/CHASSIS_ELECTRICAL_HANDBOOK.md`)**: Documented braking weight transfer, ABS slip bands, and 12V load shedding hierarchy.

---

## [3.4.0-apex] - 2026-12-01

### 🛞 Telemetry, Traction & Tire Engineering
- **Tire Pressure Thermal Compensator (`server/automation/telemetry/tirePressureCompensator.js`)**: Ideal Gas Law cold-to-hot inflation predictor and live contact-patch window auditor.
- **Traction Control Slip Modulator (`server/automation/telemetry/tractionControlModulator.js`)**: Dynamic wheel-slip excess controller with two-stage ignition retard and cylinder fuel-cut logic.

### 🏁 Race Operations, Stewards & Wet Weather
- **Safety Car Restart Planner (`server/automation/strategy/scRestartPlanner.js`)**: Balances weaving/brake-drag heat retention against fuel margin before green-flag restarts.
- **Stint & Pit Dwell Compliance Monitor (`server/automation/stewards/stintComplianceMonitor.js`)**: Tracks maximum continuous driver stint caps and mandatory minimum pit lane dwell compliance.
- **Dynamic Aquaplaning Risk Model (`server/automation/weather/aquaplaningRiskModel.js`)**: Estimates critical hydroplaning speeds across tire tread wear and standing water depths.

---

## [3.3.0-pinnacle] - 2026-11-30

### 🏎️ Vehicle Dynamics & Active Controls
- **Submodule Configuration Fix (`.gitmodules`)**: Cleaned unescaped quotation syntax resolving git parser warnings.
- **Active Yaw Moment Controller (`server/automation/telemetry/yawMomentController.js`)**: Calculates target yaw rate and active torque-vectoring differential split.
- **Damper Velocity Histogram Analyzer (`server/automation/telemetry/damperVelocityHistogram.js`)**: Categorizes 1000Hz suspension velocity into low-speed handling and high-speed curb bins.
- **Brake Pad Taper Wear Auditor (`server/automation/inventory/brakePadWearAuditor.js`)**: Caliper leading vs trailing edge thickness degradation and thermal friction decay model.
