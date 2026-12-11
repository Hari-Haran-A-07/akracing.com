# ⚡ Pipeline Hardening, Track Operations & Driver Handover Guide

Technical reference for `v3.14.0-vanguard` middleware integrity fixes and endurance trackside operational tooling.

## 1. Middleware & Validator Fixes

- **Request Logger (`server/middleware/requestLogger.js`)**: Restored ANSI template string formatting preventing runtime `ReferenceError`.
- **Maintenance Interceptor (`server/middleware/maintenanceMode.js`)**: Blocks bypass when `MAINTENANCE_BYPASS_KEY` is unset and verifies header tokens via `crypto.timingSafeEqual` with HTTP `Retry-After: 300`.
- **Request ID Hygiene (`server/middleware/requestId.js`)**: Rejects CRLF/oversized `X-Request-ID` headers in favor of fresh UUIDs.
- **Null-Safe Validators (`server/utils/validators.js`)**: Preserves valid falsy values (`0`, `false`) in `validateRequired`.

## 2. Trackside & Endurance Operational Thresholds

| Module | Threshold | Pit Wall Directive |
|---|---|---|
| `BumpStopAnalyzer` | `>= 85%` elastomer saturation @ `>= 1.5 G` | Adjust spring/packer stack to avoid mid-corner balance snap |
| `MinRefuelTimeAuditor` | `fuelAdded / 2.35 L/s + 3.0s` minimum dwell | Hold car on airjacks until mandatory timer clears |
| `LightningProximityMonitor` | Strike `<= 10.0 km` | Clear marshals & pit crew to shelter immediately |
| `ExhaustFatigueAuditor` | `>= 80%` thermal exposure score | Schedule dye-penetrant manifold weld inspection |
