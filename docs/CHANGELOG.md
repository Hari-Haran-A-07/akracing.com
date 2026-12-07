# 📜 Changelog - Ajith Kumar Racing Ecosystem

## [3.10.0-fortress] - 2026-12-07

### 🛡️ Security Hardening & Utility Resilience
- **Constant-Time Webhook Verification (`server/middleware/webhookSignature.js`)**: Switched HMAC digest comparison to `crypto.timingSafeEqual` with buffer length checks.
- **mTLS Socket Verification (`server/middleware/mtlsVerification.js`)**: Rejected empty `{}` peer certificates and unauthorized sockets in production.
- **Safe Telemetry CSV Exporter (`server/utils/csvExport.js`)**: Added RFC 4180 escaping, formula-injection neutralization, and nullish fuel defaults (`?? 3.8`).
- **Pagination Bounds Guard (`server/utils/responseHelpers.js`)**: Eliminated zero/negative `limit` division errors in `sendPaginated`.

### 🏎️ Chassis, Pit Hardware & Race Strategy Systems
- **Roll Stiffness & LLTD Analyzer (`server/automation/telemetry/rollStiffnessAnalyzer.js`)**: Computes front-to-rear roll distribution from ARB blades and spring rates.
- **Hydraulic Shift Accumulator Monitor (`server/automation/telemetry/hydraulicShiftMonitor.js`)**: Guards against shift lockouts below `36.0 bar` and slow nitrogen accumulator recovery.
- **Heat Exchanger & Grille Fouling Monitor (`server/automation/telemetry/heatExchangerMonitor.js`)**: Flags radiator debris pickup from oil-coolant temperature spreads.
- **Stint Bottleneck Solver (`server/automation/strategy/stintBottleneckSolver.js`)**: Resolves fuel tank capacity vs tire degradation cliff pit lap limits.
- **Wheel-Nut Torque Monitor (`server/automation/strategy/wheelNutTorqueMonitor.js`)**: Verifies 4-corner centerlock peak torque (`>= 520 Nm`) and thread engagement before pit release.
- **Red-Flag Restart Auditor (`server/automation/stewards/redFlagRestartAuditor.js`)**: Audits parc fermé refueling, tire, and setup permissions during red flags.
- **Track Rubbering & Marbles Model (`server/automation/weather/trackRubberingModel.js`)**: Models groove grip gain and off-line rubber marble risk.
- **Steering Linkage Fatigue Tracker (`server/automation/inventory/steeringLinkageFatigueTracker.js`)**: Accumulates tie-rod and ball-joint shock impacts from curbs and contact.
- **Theoretical Lap Predictor (`server/automation/ai/theoreticalLapPredictor.js`)**: Computes purple combined sector time and highest-opportunity sector feedback.

### 🧪 Automated Testing & Documentation
- **Strict Assertion Suites (`server/tests/securityAndUtilsHardeningTest.js`, `server/tests/raceSystemsIntegrationTest.js`)**: Integrated into `npm test` (21 total automated suites).
- **Technical Manual (`docs/SECURITY_AND_CHASSIS_SYSTEMS_GUIDE.md`)**: Documented security controls, LLTD roll tuning, hydraulic limits, and wheel-gun verification rules.

---

## [3.9.0-precision] - 2026-12-06

### 🏁 Telemetry Validation, Starts & Pit Operations
- **Hardened Frame Validation (`server/automation/telemetry/telemetryValidator.js`)**: Rejected `NaN`/`Infinity` sensor channels using `Number.isFinite` and enforced integer bounds on `gear`.
- **Launch Control Optimizer (`server/automation/telemetry/launchControlOptimizer.js`)**: Surface-adjusted target launch RPMs, bite-point slip targets, bog-down anti-stall alerts, and wheelspin detection.
- **Two-Car Double-Stack Solver (`server/automation/strategy/doubleStackSolver.js`)**: Compares teammate track spacing against stationary pit service + clearance delay to decide double-stack vs split strategy.
- **Slow Zone Compliance Monitor (`server/automation/stewards/slowZoneComplianceMonitor.js`)**: Tracks `60 km/h` endurance Slow Zone entry approach and corridor speed enforcement.
