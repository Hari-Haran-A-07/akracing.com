# 📜 Changelog - Ajith Kumar Racing Ecosystem

## [3.11.0-shield] - 2026-12-08

### 🛡️ Security & Request Pipeline Hardening
- **Recursive Payload Sanitization (`server/middleware/payloadSanitizer.js`)**: Added recursive object/array sanitization and prototype-pollution key filtering (`__proto__`, `constructor`, `prototype`).
- **Timing-Safe API Key Auth (`server/middleware/apiKeyAuth.js`)**: Rejected non-string query array inputs and enforced `crypto.timingSafeEqual` key matching.
- **Control Room IP Normalization (`server/middleware/ipFilter.js`)**: Normalized `::ffff:` IPv4-mapped IPv6 addresses with safe `req.socket` fallback.

### 🏎️ Aero Stability, Drivetrain & Endurance Safety
- **Front Splitter Stall & Porpoising Detector (`server/automation/telemetry/aeroStallPorpoisingDetector.js`)**: Identifies high-speed ride-height stall and vertical oscillation resonance.
- **Serpentine Belt Slip Monitor (`server/automation/telemetry/beltSlipMonitor.js`)**: Audits crank-to-alternator RPM drive ratios for tensioner slip and shredding.
- **Rain Red-Flag Cutoff Predictor (`server/automation/strategy/rainRedFlagPredictor.js`)**: Forecasts minutes until standing water depth exceeds FIA `8.0 mm` limits.
- **Driver Swap Restraint Auditor (`server/automation/stewards/driverSwapSafetyAuditor.js`)**: Verifies 6-point harness, HANS tethers, window net, and radio intercom checks before release.
- **Airbox Filter Restriction Monitor (`server/automation/inventory/airboxFilterMonitor.js`)**: Tracks WOT intake plenum vacuum drop (`mbar`) across dusty endurance stints.

### 🧪 Automated Testing & Documentation
- **Strict Assertion Suites (`server/tests/middlewareHardeningSuiteTest.js`, `server/tests/aeroEnduranceSafetySuiteTest.js`)**: Added full coverage integrated into `npm test` (23 total suites).
- **Technical Manual (`docs/MIDDLEWARE_AERO_SAFETY_GUIDE.md`)**: Documented middleware hardening rules and trackside safety triggers.

---

## [3.10.0-fortress] - 2026-12-07

### 🛡️ Security Hardening & Utility Resilience
- **Constant-Time Webhook Verification (`server/middleware/webhookSignature.js`)**: Switched HMAC digest comparison to `crypto.timingSafeEqual` with buffer length checks.
- **mTLS Socket Verification (`server/middleware/mtlsVerification.js`)**: Rejected empty `{}` peer certificates and unauthorized sockets in production.
- **Safe Telemetry CSV Exporter (`server/utils/csvExport.js`)**: Added RFC 4180 escaping, formula-injection neutralization, and nullish fuel defaults (`?? 3.8`).
- **Pagination Bounds Guard (`server/utils/responseHelpers.js`)**: Eliminated zero/negative `limit` division errors in `sendPaginated`.
