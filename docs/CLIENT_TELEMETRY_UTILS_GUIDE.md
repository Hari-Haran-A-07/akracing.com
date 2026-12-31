# 🖥️ Client Telemetry Bridges, Formatting Helpers & API Resilience Guide

Engineering notes for the `v4.0.0-millennium` frontend utility restoration and WebSocket / HTTP bridge hardening.

## 1. Restored Client Formatting & Geometry Utilities

- **Lap Time & Delta Formatters (`client/src/utils/formatters.js`)**: Zero-padded `m:ss.SSS` formatting, signed deltas, and NaN/null guards.
- **Engineering Unit Helpers (`client/src/utils/numberFormatters.js`)**: Verified `kHz`, `PSI`, `kW`, and `lb-ft` conversion scaling.
- **DOM & Geo Guards (`client/src/utils/domUtils.js`, `client/src/utils/geoCalculations.js`)**: Safe SSR checks and clamped Haversine radicand (`[0, 1]`).

## 2. Service Bridges & Controller Security

- **API Client (`client/src/services/apiClient.js`)**: SSR-safe `localStorage` and `import.meta.env` guards plus 204/non-JSON fallback handling.
- **Telemetry WebSocket Bridge (`client/src/services/telemetryEngineBridge.js`)**: Prevents runaway reconnect loops once `disconnect()` is called explicitly.
- **Auth Controller (`server/controllers/authController.js`)**: Eliminated email substring role escalation and wired zero-dependency `jwtHelpers.js`.
