# 📜 Changelog - Ajith Kumar Racing Ecosystem

## [3.14.0-vanguard] - 2026-12-11

### 🔒 Request Pipeline & Validator Hardening
- **Request Logger Restoration (`server/middleware/requestLogger.js`)**: Restored missing ANSI template literal backticks fixing runtime `ReferenceError` on response finish.
- **Maintenance Bypass Guard (`server/middleware/maintenanceMode.js`)**: Blocked unset-key bypass vulnerability, switched to `crypto.timingSafeEqual`, and added HTTP `Retry-After: 300`.
- **Request ID Injection Filter (`server/middleware/requestId.js`)**: Validated incoming `X-Request-ID` against strict alphanumeric regex to prevent CRLF injection.
- **Input Validator Resilience (`server/utils/validators.js`)**: Guarded `null` bodies/queries and preserved valid `0`/`false` values in `validateRequired`.

### 🏎️ Trackside Operations, Strategy & Endurance Reliability
- **Bump-Stop Travel Analyzer (`server/automation/telemetry/bumpStopAnalyzer.js`)**: Detects front/rear elastomer saturation during high-G cornering.
- **Microsector Delta Tracker (`server/automation/telemetry/microSectorDeltaTracker.js`)**: Computes cumulative microsector pace color and delta vs personal-best reference splits.
- **Safety-Car Fuel Extension Calculator (`server/automation/strategy/scFuelExtensionCalculator.js`)**: Quantifies liters saved under SC to extend green-flag stint length.
- **Qualifying Track Evolution Model (`server/automation/strategy/qualiTrackEvolutionModel.js`)**: Calculates optimal garage hold seconds before dispatching for the final flying lap.
- **Minimum Refueling Dwell Auditor (`server/automation/stewards/minRefuelTimeAuditor.js`)**: Audits stationary pit dwell time against regulated `2.35 L/s` fuel flow rules.
- **Lightning Proximity Monitor (`server/automation/weather/lightningProximityMonitor.js`)**: Triggers amber standby (`<= 16 km`) and red-alert shelter directives (`<= 10 km`).
- **Titanium Exhaust Fatigue Auditor (`server/automation/inventory/exhaustFatigueAuditor.js`)**: Tracks high-EGT exposure minutes and anti-lag thermal shocks.
- **Driver Handover Aligner (`server/automation/ai/driverHandoverAligner.js`)**: Computes brake bias, TC, and ABS click adjustments for Pro/Am driver swaps.

### 🧪 Automated Testing & Documentation
- **Strict Assertion Suites (`server/tests/requestPipelineAndValidatorsTest.js`, `server/tests/enduranceTrackOpsBatchTest.js`)**: Integrated into `npm test` (29 total automated suites).
- **Technical Manual (`docs/PIPELINE_AND_TRACK_OPS_HANDBOOK.md`)**: Documented pipeline fixes and trackside safety thresholds.

---

## [3.13.0-zenith] - 2026-12-10

### 🛡️ Middleware, Auth & Rate-Limit Hardening
- **Rate Limiter Resilience (`server/middleware/rateLimiter.js`)**, **Security Headers Hardening (`server/middleware/securityHeaders.js`)**, and **Auth Middleware Timing Safety (`server/middleware/auth.js`)**.
