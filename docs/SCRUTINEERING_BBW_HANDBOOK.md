# 🏆 Scrutineering, Brake-by-Wire & Rate-Limit Security Guide

Reference documentation for `v3.13.0-zenith` parc fermé scrutineering compliance, BBW fail-safe tolerances, and API security middleware.

## 1. API Middleware Hardening

- **Rate Limiter (`server/middleware/rateLimiter.js`)**: Uses safe `req.socket?.remoteAddress` lookup, sets HTTP `Retry-After` on 429 responses, and unrefs background cleanup timers.
- **Security Headers (`server/middleware/securityHeaders.js`)**: Enforces `Cross-Origin-Opener-Policy: same-origin` and `Strict-Transport-Security` in production.
- **Auth Guard (`server/middleware/auth.js`)**: Verifies `x-admin-key` via `crypto.timingSafeEqual` and disables `akr-demo-token` shortcuts in `production`.

## 2. Post-Race Scrutineering & Trackside Systems

| System | Threshold / Spec | Action |
|---|---|---|
| `PostRaceScrutineeringAuditor` | `>= 1285.0 kg` scale mass & `>= 1.0 L` fuel sample | Required for `PARC_FERME_LEGAL` |
| `BrakeByWireMonitor` | Rear hydraulic tracking error `<= 4.5 bar` | Fallback to passive rear bypass above limit |
| `ShiftActuatorMonitor` | Pneumatic bottle `>= 5.8 bar` & `<= 65 ms` shift | Inspect air compressor or lines on slow shifts |
