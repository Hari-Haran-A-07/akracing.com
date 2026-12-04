# 📜 Changelog - Ajith Kumar Racing Ecosystem

## [3.7.0-apex-gt] - 2026-12-04

### 🔋 Hybrid Power, Camber Diagnostics & Sensor Fusion
- **High-Res Sub-Millisecond Timers (`server/utils/performanceTimer.js`)**: Added `stopExactMs()` and `stopUs()` microsecond precision telemetry benchmarks.
- **MGU-K Hybrid Harvest Controller (`server/automation/telemetry/hybridHarvestController.js`)**: Enforces lap regen caps, SOC ceilings, and `56 °C` battery thermal derating.
- **IMO Camber Gradient Analyzer (`server/automation/telemetry/camberGradientAnalyzer.js`)**: Evaluates inner/middle/outer infrared tire tread spreads for camber and inflation setup tuning.
- **GPS-IMU & Beacon Verifier (`server/automation/telemetry/gpsBeaconVerifier.js`)**: Validates HDOP lock quality, wheel-vs-GPS speed drift, and FIA transponder jitter.

### 🏁 Race Operations, Pit Safety & Endurance Wear
- **Safety Car Wave-By Planner (`server/automation/strategy/waveByPlanner.js`)**: Predicts whether intervening lapped cars clear before green-flag restarts.
- **Fuel-Load Weight Sensitivity (`server/automation/strategy/fuelWeightSensitivity.js`)**: Calculates per-kilogram lap time sensitivity across qualifying trim vs full endurance fuel loads.
- **Pit Box Hardware Safety Interlock (`server/automation/stewards/pitSafetyInterlock.js`)**: Enforces fuel nozzle, airjack retraction, 4-wheel gun torque, and pit lane clearance before release.
- **Night & Wet-Spray Visibility Model (`server/automation/weather/nightSprayVisibilityModel.js`)**: Estimates driver sightline index under night headlight backscatter and heavy rain spray.
- **Carbon Clutch Fatigue Auditor (`server/automation/inventory/clutchPackFatigueAuditor.js`)**: Tracks launch slip energy (kJ) and surface glazing incidents.

### 🧪 Automated Testing & Documentation
- **Strict Assertion Suites (`server/tests/hybridCamberGpsTest.js`, `server/tests/enduranceSafetyLogisticsTest.js`)**: Added full coverage integrated into `npm test` (15 total automated suites).
- **Technical Manual (`docs/HYBRID_CAMBER_INTERLOCK_GUIDE.md`)**: Documented hybrid derating, IMO alignment tables, and pit release interlock rules.

---

## [3.6.0-velocity] - 2026-12-03

### ⚙️ Powertrain, Chassis Sensors & Telemetry Normalization
- **Cosworth ICD Telemetry Support (`server/utils/telemetryNormalizer.js`)**: Implemented full Cosworth channel mapping alongside MoTeC and Bosch Motorsport formats.
- **Gearbox Oil Thermal Monitor (`server/automation/telemetry/gearboxOilThermalMonitor.js`)**: Monitors sequential transaxle oil temperatures, pump pressure, and cooler fan overrides.
- **Coolant Cavitation Guard (`server/automation/telemetry/coolantCavitationGuard.js`)**: Computes dynamic coolant boiling margin from cap pressure to protect cylinder heads.
- **Counter-Steer Recovery Detector (`server/automation/telemetry/counterSteerDetector.js`)**: Measures steering angular velocity and opposing lateral G loads to flag snap oversteer saves.
- **Laser Ride-Height & Plank Monitor (`server/automation/telemetry/plankWearMonitor.js`)**: Tracks high-speed bottoming strikes against the FIA `9.0 mm` legal skid-block floor.
