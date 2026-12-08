# 🛡️ Middleware Hardening, Aero Porpoising & Endurance Safety Guide

Engineering reference for `v3.11.0-shield` middleware security defenses and endurance trackside monitoring modules.

## 1. Middleware Hardening Controls

- **Recursive Sanitization (`server/middleware/payloadSanitizer.js`)**: Recursively strips `<`/`>` across nested objects and arrays while dropping `__proto__`, `constructor`, and `prototype` keys.
- **API Key Timing Safety (`server/middleware/apiKeyAuth.js`)**: Rejects non-string array query inputs and validates keys via `crypto.timingSafeEqual`.
- **Control Room IP Normalization (`server/middleware/ipFilter.js`)**: Strips `::ffff:` IPv4-mapped IPv6 prefixes and safely reads `req.socket?.remoteAddress`.

## 2. Trackside Aero, Belt & Endurance Interlocks

| Module | Critical Trigger | Pit Wall / Engineering Action |
|---|---|---|
| `AeroStallPorpoisingDetector` | Ride height `<= 26 mm` + `>= 0.85 G` @ `>= 3.5 Hz` | Raise front ride height `+2 mm` & stiffen heave spring |
| `BeltSlipMonitor` | Crank-to-alternator slip `>= 6.5%` (`>= 14%` critical) | Monitor bus voltage; inspect serpentine tensioner |
| `RainRedFlagPredictor` | Standing water approaching `8.0 mm` in `<= 12 min` | Hold routine pit stops ahead of imminent red flag |
| `DriverSwapSafetyAuditor` | Unlatched harness, HANS, window net, or silent radio | Hold car in pit box until all 4 cockpit restraints verify |
| `AirboxFilterMonitor` | WOT plenum pressure drop `>= 38.0 mbar` | Swap airbox dust pre-filter element on next stint |
