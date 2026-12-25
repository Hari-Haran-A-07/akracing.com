# 📜 Changelog - Ajith Kumar Racing Ecosystem

## [3.15.0-apex-51] - 2026-12-25

### 🔒 Core Middleware, Utilities & AI Fixes
- **SSE & Header Guards (`server/middleware/compressionConfig.js`, `server/middleware/telemetryCompression.js`)**: Handled missing headers and substring `text/event-stream` detection.
- **Transponder Secret Verification (`server/middleware/rateLimitExempt.js`)**: Replaced plain string header check with `crypto.timingSafeEqual` transponder secret validation.
- **Protobuf & JWT Fallbacks (`server/utils/protoHelpers.js`, `server/utils/jwtHelpers.js`, `server/utils/dateHelpers.js`)**: Added binary buffer length bounds, int8 gear clamping, zero-dependency HS256 sync JWT fallback, and `Invalid Date` guards.
- **True Purple Sectors & AI Diagnostics (`server/automation/bigquery/lapAnalyticsWorkflow.js`, `server/automation/ai/fanSentimentAnalyzer.js`, `server/automation/ai/telemetryDiagnosisFlow.js`)**: Computed true min-sector `theoreticalBestMs`, activated negative keyword scoring, and wired `oilTemp` + `downforceFrontKg` anomaly checks.

### 🏎️ 34 New Telemetry, Strategy, Steward, Weather, Inventory & AI Modules
- **Telemetry Diagnostics (`server/automation/telemetry/`)**: `rimThermalSoakMonitor.js`, `voltageTransientMonitor.js`, `pitchSensitivityMonitor.js`, `throttlePlausibilityGuard.js`, `revLimiterBounceMonitor.js`, `caliperDustBootMonitor.js`, `crankcaseBlowbyMonitor.js`, `pitLimiterCalibrator.js`, `steeringFluidMonitor.js`, `diffuserStallDetector.js`, `trailBrakingScorer.js`, `kerbPinchFlatMonitor.js`.
- **Race Strategy (`server/automation/strategy/`)**: `driverDriveTimePlanner.js`, `mandatoryPitWindowOptimizer.js`, `tireSetAllocationPlanner.js`, `fuelFlowMarginSolver.js`, `fcyEarlyBoxSolver.js`, `qualiTowSpacingPredictor.js`, `wetDryReadinessTimer.js`, `championshipPointsCalculator.js`, `dawnGripShiftForecaster.js`, `hybridDeploySectorPlanner.js`.
- **Stewards, Weather, Inventory & AI**: `pitEntryBollardAuditor.js`, `formationLapAuditor.js`, `garageRepairTimeTracker.js`, `blueFlagEscalationTracker.js`, `barometricStormDetector.js`, `sprayHeadlightScatterModel.js`, `altitudeAirMassModel.js`, `propshaftBacklashTracker.js`, `batteryImpedanceMonitor.js`, `rimBeadSlipTracker.js`, `driverFatigueDriftMonitor.js`, `anomalyRootCauseExplainer.js`.

### 🧪 Automated Testing & Documentation
- **5 New Strict Test Suites**: `coreHardeningDec25Test.js`, `telemetryDiagnosticsBatch1Test.js`, `telemetryDiagnosticsBatch2Test.js`, `enduranceStrategySuiteDec25Test.js`, `stewardsWeatherInventoryAiTest.js` integrated into `npm test` (34 total automated suites).
- **Engineering Manuals**: `docs/POWERTRAIN_CHASSIS_SAFETY_MANUAL.md` and `docs/ENDURANCE_RACE_STRATEGY_HANDBOOK.md`.

---

## [3.14.0-vanguard] - 2026-12-11

### 🔒 Request Pipeline & Validator Hardening
- **Request Logger Restoration (`server/middleware/requestLogger.js`)**, **Maintenance Bypass Guard (`server/middleware/maintenanceMode.js`)**, **Request ID Injection Filter (`server/middleware/requestId.js`)**, and **Input Validator Resilience (`server/utils/validators.js`)**.
