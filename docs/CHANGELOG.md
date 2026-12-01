# 📜 Changelog - Ajith Kumar Racing Ecosystem

## [3.4.0-apex] - 2026-12-01

### 🛞 Telemetry, Traction & Tire Engineering
- **Tire Pressure Thermal Compensator (`server/automation/telemetry/tirePressureCompensator.js`)**: Ideal Gas Law cold-to-hot inflation predictor and live contact-patch window auditor.
- **Traction Control Slip Modulator (`server/automation/telemetry/tractionControlModulator.js`)**: Dynamic wheel-slip excess controller with two-stage ignition retard and cylinder fuel-cut logic.

### 🏁 Race Operations, Stewards & Wet Weather
- **Safety Car Restart Planner (`server/automation/strategy/scRestartPlanner.js`)**: Balances weaving/brake-drag heat retention against fuel margin before green-flag restarts.
- **Stint & Pit Dwell Compliance Monitor (`server/automation/stewards/stintComplianceMonitor.js`)**: Tracks maximum continuous driver stint caps and mandatory minimum pit lane dwell compliance.
- **Dynamic Aquaplaning Risk Model (`server/automation/weather/aquaplaningRiskModel.js`)**: Estimates critical hydroplaning speeds across tire tread wear and standing water depths.

### 🧪 Automated Testing & Documentation
- **Strict Assertion Unit Suites (`server/tests/tirePressureTcTest.js`, `server/tests/raceOpsComplianceTest.js`)**: Added `node:assert/strict` automated regression coverage for pressure compensation, TC modulation, SC prep, stint compliance, and aquaplaning risk.
- **Engineering Handbook (`docs/TIRE_PRESSURE_TC_HANDBOOK.md`)**: Documented cold-to-hot pressure guidelines and TC slip-target tables.

---

## [3.3.0-pinnacle] - 2026-11-30

### 🏎️ Vehicle Dynamics & Active Controls
- **Submodule Configuration Fix (`.gitmodules`)**: Cleaned unescaped quotation syntax resolving git parser warnings.
- **Active Yaw Moment Controller (`server/automation/telemetry/yawMomentController.js`)**: Calculates target yaw rate and active torque-vectoring differential split.
- **Damper Velocity Histogram Analyzer (`server/automation/telemetry/damperVelocityHistogram.js`)**: Categorizes 1000Hz suspension velocity into low-speed handling and high-speed curb bins.
- **Brake Pad Taper Wear Auditor (`server/automation/inventory/brakePadWearAuditor.js`)**: Caliper leading vs trailing edge thickness degradation and thermal friction decay model.

### 🧠 Strategic Intelligence & Race Control
- **VSC Opportunistic Pit Delta Calculator (`server/automation/strategy/vscPitAdvantage.js`)**: Quantifies race time saved when taking cheap stops under Virtual Safety Car.
- **ECU Fuel Mixture Map Selector (`server/automation/strategy/fuelMixtureSelector.js`)**: Dynamic auto-switching between MAP 1 (Attack), MAP 2 (Standard), and MAP 3 (Extreme Save).
- **Surface Evaporation & Wind Chill Model (`server/automation/weather/evaporationThermalModel.js`)**: Tetens vapor pressure formula predicting track drying rates.
- **Multi-Sensor Anomaly Clustering (`server/automation/ai/faultSignatureClassifier.js`)**: Automated classification of boost leaks, scavenge pump drops, and wheel vibration.

### 🧪 Automated Testing & Technical Handbooks
- **Automated Unit Tests (`server/tests/yawMomentTest.js`, `server/tests/vscStrategyTest.js`)**: Verified torque splits, damper velocity bins, VSC deltas, and fuel map transitions.
- **Damper Tuning Handbook (`docs/DAMPER_VELOCITY_GUIDE.md`)**: Comprehensive engineering manual on 4-way damper histograms and curb compliance.
- **FIA GT3 BoP Regulation Handbook (`docs/BOP_REGULATION_STANDARDS.md`)**: Balance of performance specifications, ballast rules, and air restrictor parameters.

---

## [3.2.0-championship] - 2026-11-28

### 🏎️ Telemetry & Vehicle Dynamics Enhancements
- Tire Graining & Blistering Detector, EPS Torque Feedback Analyzer, Cylinder EGT Balancing.
- Wet-to-Dry Crossover Predictor, Undercut Probability Matrix, Track Limits Violation Auditor.
