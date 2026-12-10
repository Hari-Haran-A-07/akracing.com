# 📜 Changelog - Ajith Kumar Racing Ecosystem

## [3.13.0-zenith] - 2026-12-10

### 🛡️ Middleware, Auth & Rate-Limit Hardening
- **Rate Limiter Resilience (`server/middleware/rateLimiter.js`)**: Added socket fallback, `Retry-After` HTTP headers on 429s, and `.unref()` cleanup timer.
- **Security Headers Hardening (`server/middleware/securityHeaders.js`)**: Added COOP header, guarded `res.removeHeader`, and enforced production HSTS.
- **Auth Middleware Timing Safety (`server/middleware/auth.js`)**: Verified `x-admin-key` via `crypto.timingSafeEqual`, added zero-dependency HS256 crypto fallback, and disabled `akr-demo-token` bypass in `production`.

### 🏎️ Actuators, Strategy, Scrutineering & Weather
- **Pneumatic Shift Actuator Monitor (`server/automation/telemetry/shiftActuatorMonitor.js`)**: Detects low air bottle pressure, sluggish shifts, and neutral drops.
- **Brake-by-Wire Monitor (`server/automation/telemetry/brakeByWireMonitor.js`)**: Audits rear hydraulic pressure tracking vs MGU-K regenerative blend.
- **Pit Track-Position Estimator (`server/automation/strategy/pitDeltaTrackPositionEstimator.js`)**: Computes projected running position and post-pit buffer across pack intervals.
- **Qualifying Release Timer (`server/automation/strategy/qualiReleaseTimer.js`)**: Schedules garage release gaps to keep out-laps clear of fast-lap traffic.
- **Post-Race Scrutineering Auditor (`server/automation/stewards/postRaceScrutineeringAuditor.js`)**: Checks minimum homologated BoP scale mass and `1.0 L` residual fuel samples.
- **Headwind Speed-Trap Compensator (`server/automation/weather/headwindSpeedTrapCompensator.js`)**: Adjusts aerodynamic pressure and braking marker offsets for straight-line wind direction.
- **Splitter Skid Wear Tracker (`server/automation/inventory/splitterSkidWearTracker.js`)**: Monitors titanium skid-block wear and brake duct gravel hits.

### 🧪 Automated Testing & Documentation
- **Strict Assertion Suites (`server/tests/rateLimitSecurityAuthTest.js`, `server/tests/enduranceScrutineeringSuiteTest.js`)**: Integrated into `npm test` (27 total automated suites).
- **Technical Manual (`docs/SCRUTINEERING_BBW_HANDBOOK.md`)**: Documented post-race BoP rules, BBW fail-safe tolerances, and API middleware safeguards.

---

## [3.12.0-titan] - 2026-12-09

### 🔒 Middleware & Utility Resilience
- **CORS Policy Hardening (`server/middleware/corsPolicy.js`)**, **Error Handler Safety (`server/middleware/errorHandler.js`)**, and **Null-Safe Slugs (`server/utils/slug.js`)**.
