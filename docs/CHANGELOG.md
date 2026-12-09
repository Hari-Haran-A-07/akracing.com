# 📜 Changelog - Ajith Kumar Racing Ecosystem

## [3.12.0-titan] - 2026-12-09

### 🔒 Middleware & Utility Resilience
- **CORS Policy Hardening (`server/middleware/corsPolicy.js`)**: Enforced `Vary: Origin`, tightened `.akracing.com` subdomain matching, and blocked disallowed preflight origins.
- **Error Handler Safety (`server/middleware/errorHandler.js`)**: Added `res.headersSent` guard, honored `err.statusCode`, and masked internal 5xx error messages in production.
- **Null-Safe Slugs (`server/utils/slug.js`)**: Handled `null`/`undefined` inputs safely across `slugify`, `deslugify`, and `uniqueSlug`.

### 🏎️ Chassis, Strategy, Weather & Race Control Systems
- **Brake Fluid Boil Monitor (`server/automation/telemetry/brakeFluidBoilMonitor.js`)**: Evaluates moisture-adjusted DOT4 boiling margins and pedal creep.
- **Damper Thermal Fade Monitor (`server/automation/telemetry/damperFadeMonitor.js`)**: Monitors nitrogen gas retention and damper body viscosity fade.
- **Turbo Compressor Surge Monitor (`server/automation/telemetry/turboSurgeMonitor.js`)**: Detects lift-off compressor flutter and blow-off valve lag.
- **4-Corner Weight Analyzer (`server/automation/telemetry/cornerWeightAnalyzer.js`)**: Computes front/rear distribution and 50% diagonal cross-weight balance.
- **Splash-and-Dash Solver (`server/automation/strategy/splashDashSolver.js`)**: Compares late-race lean fuel-save pace loss against splash stop delta.
- **Overtake Lap Predictor (`server/automation/strategy/overtakeLapPredictor.js`)**: Forecasts closing rate catch lap and passing feasibility.
- **Endurance Power Scheduler (`server/automation/strategy/enduranceThermalPowerScheduler.js`)**: Balances night LED high-beams and cool-suit duty cycle under tight alternator headroom.
- **Yellow-Flag Lift Auditor (`server/automation/stewards/yellowSectorLiftAuditor.js`)**: Audits qualifying single/double yellow throttle lift and speed drop compliance.
- **Magnus Dewpoint Model (`server/automation/weather/dewpointCondensationModel.js`)**: Warns of greasy night tarmac condensation near dewpoint.
- **Aero Structural Fatigue Tracker (`server/automation/inventory/aeroStructuralFatigueTracker.js`)**: Tracks gravel excursions and rear diffuser/endplate tap impulses.
- **Cockpit Radio Priority Ranker (`server/automation/ai/pitRadioPriorityRanker.js`)**: Suppresses low-priority chatter during high-G cornering or heavy braking.

### 🧪 Automated Testing & Documentation
- **Strict Assertion Suites (`server/tests/middlewareAndSlugHardeningTest.js`, `server/tests/enduranceEngineeringBatchTest.js`)**: Added full coverage integrated into `npm test` (25 total automated suites).
- **Technical Manual (`docs/THERMAL_FLUID_YELLOW_HANDBOOK.md`)**: Documented DOT4 boil tolerances, night dewpoint thresholds, and yellow-flag lift compliance.

---

## [3.11.0-shield] - 2026-12-08

### 🛡️ Security & Request Pipeline Hardening
- **Recursive Payload Sanitization (`server/middleware/payloadSanitizer.js`)**, **Timing-Safe API Key Auth (`server/middleware/apiKeyAuth.js`)**, and **Control Room IP Normalization (`server/middleware/ipFilter.js`)**.
