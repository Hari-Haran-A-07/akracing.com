# 📜 Changelog - Ajith Kumar Racing Ecosystem

## [3.16.0-horizon] - 2026-12-30

### 🛠️ Core Store, Controllers & Client Guardrails
- **DataStore Merge & ID Uniqueness (`server/utils/store.js`)**: Fixed nested `telemetry.liveStatus` merging and added monotonic sequence suffixes to prevent same-ms ID collisions.
- **Telemetry Controller Whitelisting (`server/controllers/telemetryController.js`)**: Filtered mutable payload keys in `updateTelemetry` and guarded finite numeric live bounds.
- **Tire Geometry Guards (`client/src/utils/tireCalculations.js`)**: Added zero/negative roll-radius checks preventing `Infinity` or `NaN` in `calculateWheelRpsFromSpeed`.
- **Health Endpoint Alignment (`server/controllers/healthController.js`)**: Dynamic version resolution and `telemetryBus` readiness indicator.

### 🏎️ Telemetry, Strategy, Stewards, Weather, Inventory & AI
- **Telemetry Monitors**: `toneWheelDropoutDetector.js`, `fuelRailPulseMonitor.js`, `drsFlapLagMonitor.js`.
- **Strategy & Visibility**: `scPackCompressionEstimator.js`, `compoundCrossoverComparator.js`, `cockpitVisibilityScheduler.js`.
- **Stewards, Weather, Inventory & AI**: `pitCrewPpeAuditor.js`, `vscEndingBufferMonitor.js`, `twilightCoolingCurveModel.js`, `brakeBobbinPlayMonitor.js`, `qualiPushAbortAdvisor.js`.

### 🧪 Automated Testing & Documentation
- **Strict Assertion Suites (`server/tests/storeControllersAndClientUtilsTest.js`, `server/tests/enduranceDec30SuiteTest.js`)**: Integrated into `npm test` (36 total automated suites).
- **Technical Manual (`docs/STORE_DRS_AND_DUSK_MANUAL.md`)**: Documented store merge safety, DRS closing tolerances, and sunset cooling pressure offsets.

---

## [3.15.0-apex-51] - 2026-12-25

### 🔒 Core Middleware, Utilities & AI Fixes
- **SSE & Header Guards (`server/middleware/compressionConfig.js`, `server/middleware/telemetryCompression.js`)**, **Transponder Secret Verification (`server/middleware/rateLimitExempt.js`)**, **Protobuf & JWT Fallbacks (`server/utils/protoHelpers.js`, `server/utils/jwtHelpers.js`, `server/utils/dateHelpers.js`)**, and **True Purple Sectors & AI Diagnostics**.
