# 📜 Changelog - Ajith Kumar Racing Ecosystem

## [3.9.0-precision] - 2026-12-06

### 🏁 Telemetry Validation, Starts & Pit Operations
- **Hardened Frame Validation (`server/automation/telemetry/telemetryValidator.js`)**: Rejected `NaN`/`Infinity` sensor channels using `Number.isFinite` and enforced integer bounds on `gear`.
- **Launch Control Optimizer (`server/automation/telemetry/launchControlOptimizer.js`)**: Surface-adjusted target launch RPMs, bite-point slip targets, bog-down anti-stall alerts, and wheelspin detection.
- **Two-Car Double-Stack Solver (`server/automation/strategy/doubleStackSolver.js`)**: Compares teammate track spacing against stationary pit service + clearance delay to decide double-stack vs split strategy.
- **Slow Zone Compliance Monitor (`server/automation/stewards/slowZoneComplianceMonitor.js`)**: Tracks `60 km/h` endurance Slow Zone entry approach and corridor speed enforcement.

### 🧪 Automated Testing & Documentation
- **Strict Assertion Suite (`server/tests/startAndPitQueueSuiteTest.js`)**: Added full coverage integrated into `npm test` (19 total test suites).
- **Technical Manual (`docs/LAUNCH_DOUBLESTACK_HANDBOOK.md`)**: Documented standing launch windows, double-stack delay formulas, and Slow Zone speed corridors.

---

## [3.8.0-integrity] - 2026-12-05

### 🔧 Server Syntax Integrity & Core Restoration
- **15-Module Server Restoration**: Restored broken template literals, UTF-8 encoding, and unref'd background timers across `cryptoHelpers.js`, `fileUpload.js`, `cacheControl.js`, `timing.js`, `automatedTelemetrySummarizer.js`, `lapCommentaryFlow.js`, `pressTranslationFlow.js`, `telemetryStreamer.js`, `storageOptimizationFlow.js`, `cloudTasksQueue.js`, `workflowEngine.js`, `paddockAlertDispatcher.js`, `canBusParser.js`, `fuelConsumptionCalculator.js`, and `pitStopCrewOptimizer.js`.

### 🏎️ Drivetrain, Power & Endurance Safety Modules
- **Differential Lock Analyzer (`server/automation/telemetry/differentialLockAnalyzer.js`)**, **Alternator Health Monitor (`server/automation/telemetry/alternatorHealthMonitor.js`)**, **Fuel Starvation Guard (`server/automation/strategy/fuelStarvationGuard.js`)**, **Thermal Undercut Solver (`server/automation/strategy/thermalUndercutSolver.js`)**, **Grid Box Alignment Auditor (`server/automation/stewards/gridBoxAlignmentAuditor.js`)**, **Crosswind Gust Analyzer (`server/automation/weather/crosswindGustAnalyzer.js`)**, **Wheel Bearing Fatigue Monitor (`server/automation/inventory/wheelBearingFatigueMonitor.js`)**, and **Race Briefing Synthesizer (`server/automation/ai/raceBriefingSynthesizer.js`)**.
