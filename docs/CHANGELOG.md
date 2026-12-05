# 📜 Changelog - Ajith Kumar Racing Ecosystem

## [3.8.0-integrity] - 2026-12-05

### 🔧 Server Syntax Integrity & Core Restoration
- **15-Module Server Restoration**: Restored broken template literals, UTF-8 encoding, and unref'd background timers across `cryptoHelpers.js`, `fileUpload.js`, `cacheControl.js`, `timing.js`, `automatedTelemetrySummarizer.js`, `lapCommentaryFlow.js`, `pressTranslationFlow.js`, `telemetryStreamer.js`, `storageOptimizationFlow.js`, `cloudTasksQueue.js`, `workflowEngine.js`, `paddockAlertDispatcher.js`, `canBusParser.js`, `fuelConsumptionCalculator.js`, and `pitStopCrewOptimizer.js`.

### 🏎️ Drivetrain, Power & Endurance Safety Modules
- **Differential Lock Analyzer (`server/automation/telemetry/differentialLockAnalyzer.js`)**: Evaluates power vs coast ramp locking and rear wheel differential spin.
- **Alternator Health Monitor (`server/automation/telemetry/alternatorHealthMonitor.js`)**: Monitors stator temperatures and AC rectifier diode ripple.
- **Fuel Starvation Guard (`server/automation/strategy/fuelStarvationGuard.js`)**: Flags collector pick-up starvation risks under high-G sweepers at low tank levels.
- **Thermal Undercut Solver (`server/automation/strategy/thermalUndercutSolver.js`)**: Solves 3-lap undercut vs overcut time deltas factoring cold tire warm-up.
- **Grid Box Alignment Auditor (`server/automation/stewards/gridBoxAlignmentAuditor.js`)**: Detects pre-lights creep and standing-start box alignment offsets.
- **Crosswind Gust Analyzer (`server/automation/weather/crosswindGustAnalyzer.js`)**: Calculates yaw angles and lateral aero side forces under crosswind gusts.
- **Wheel Bearing Fatigue Monitor (`server/automation/inventory/wheelBearingFatigueMonitor.js`)**: Tracks hub RMS vibration and bearing grease thermal wear across all 4 corners.
- **Race Briefing Synthesizer (`server/automation/ai/raceBriefingSynthesizer.js`)**: Prioritizes critical telemetry and strategy calls for pit-wall engineers.

### 🧪 Automated Testing & Documentation
- **Strict Assertion Suites (`server/tests/restoredCoreModulesTest.js`, `server/tests/drivetrainThermalStrategyTest.js`, `server/tests/gridWeatherBearingBriefingTest.js`)**: Added full coverage integrated into `npm test` (18 total test scripts).
- **Technical Manual (`docs/DRIVETRAIN_SYNTAX_AUDIT_HANDBOOK.md`)**: Documented the server restoration sweep, LSD tuning rules, and fuel reserve thresholds.

---

## [3.7.0-apex-gt] - 2026-12-04

### 🔋 Hybrid Power, Camber Diagnostics & Sensor Fusion
- **High-Res Sub-Millisecond Timers (`server/utils/performanceTimer.js`)**: Added `stopExactMs()` and `stopUs()` microsecond precision telemetry benchmarks.
- **MGU-K Hybrid Harvest Controller (`server/automation/telemetry/hybridHarvestController.js`)**: Enforces lap regen caps, SOC ceilings, and `56 °C` battery thermal derating.
- **IMO Camber Gradient Analyzer (`server/automation/telemetry/camberGradientAnalyzer.js`)**: Evaluates inner/middle/outer infrared tire tread spreads for camber and inflation setup tuning.
- **GPS-IMU & Beacon Verifier (`server/automation/telemetry/gpsBeaconVerifier.js`)**: Validates HDOP lock quality, wheel-vs-GPS speed drift, and FIA transponder jitter.
