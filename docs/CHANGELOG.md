# 📜 Changelog - Ajith Kumar Racing Ecosystem

## [3.6.0-velocity] - 2026-12-03

### ⚙️ Powertrain, Chassis Sensors & Telemetry Normalization
- **Cosworth ICD Telemetry Support (`server/utils/telemetryNormalizer.js`)**: Implemented full Cosworth channel mapping alongside MoTeC and Bosch Motorsport formats.
- **Gearbox Oil Thermal Monitor (`server/automation/telemetry/gearboxOilThermalMonitor.js`)**: Monitors sequential transaxle oil temperatures, pump pressure, and cooler fan overrides.
- **Coolant Cavitation Guard (`server/automation/telemetry/coolantCavitationGuard.js`)**: Computes dynamic coolant boiling margin from cap pressure to protect cylinder heads.
- **Counter-Steer Recovery Detector (`server/automation/telemetry/counterSteerDetector.js`)**: Measures steering angular velocity and opposing lateral G loads to flag snap oversteer saves.
- **Laser Ride-Height & Plank Monitor (`server/automation/telemetry/plankWearMonitor.js`)**: Tracks high-speed bottoming strikes against the FIA `9.0 mm` legal skid-block floor.

### 🧠 Strategy, Stewards, Weather, Inventory & AI
- **Wet-to-Intermediate Crossover Planner (`server/automation/strategy/interCrossoverPlanner.js`)**: Evaluates rain fade and full-wet carcass overheating to time intermediate switches.
- **Pit Rejoin Clean-Air Predictor (`server/automation/strategy/pitRejoinPredictor.js`)**: Projects track-position rejoin deltas relative to competitor packs.
- **Fuel Lift-and-Coast Calculator (`server/automation/strategy/liftAndCoastCalculator.js`)**: Computes early lift distance per braking zone and pace cost per liter saved.
- **FCY Countdown Auditor (`server/automation/stewards/fcyCountdownAuditor.js`)**: Audits `80 km/h` Full Course Yellow transitions and deceleration smoothness.
- **Solar Grip Evolution Model (`server/automation/weather/solarGripEvolutionModel.js`)**: Forecasts asphalt temperature shifts from solar irradiance and cloud cover.
- **Driveshaft & CV Fatigue Tracker (`server/automation/inventory/driveshaftFatigueTracker.js`)**: Tracks standing-launch shock loads and curb impacts on rear half-shafts.
- **Out-Lap Warm-Up Advisor (`server/automation/ai/outlapWarmupAdvisor.js`)**: Advises braking/lateral load warm-up tactics out of tire blankets.

### 🧪 Automated Testing & Documentation
- **Strict Assertion Suites (`server/tests/powertrainChassisSensorsTest.js`, `server/tests/raceControlStrategySuiteTest.js`)**: Added full coverage integrated into `npm test`.
- **Technical Manual (`docs/POWERTRAIN_THERMAL_PLANK_MANUAL.md`)**: Documented cooling boiling curves, transaxle caps, and plank thickness limits.

---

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
