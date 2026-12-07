# 🛡️ Security Hardening, LLTD Roll Balance & Endurance Pit Hardware Guide

Operational documentation for `v3.10.0-fortress` middleware security controls, CSV safety, and chassis/pit hardware diagnostics.

## 1. API & Inter-Service Security Controls

- **Webhook HMAC Verification (`server/middleware/webhookSignature.js`)**: Enforces length validation and constant-time `crypto.timingSafeEqual` verification to mitigate timing side-channels.
- **mTLS Mesh Verification (`server/middleware/mtlsVerification.js`)**: Validates non-empty peer certificate objects and `socket.authorized` state in production deployments.
- **CSV Export Safety (`server/utils/csvExport.js`)**: Escapes RFC 4180 quotes/delimiters and prefixes spreadsheet formula triggers (`=`, `+`, `-`, `@`).

## 2. Roll Stiffness & Hydraulic Shift Windows

- **Front LLTD Target**: Maintain `48.5% – 56.5%` front lateral load transfer distribution; adjust ARB blades by 1 click per `2%` imbalance.
- **Hydraulic Shift Pressure**: Keep paddle-shift accumulator above `36.0 bar` to prevent missed-shift lockouts; schedule nitrogen recharge when recovery exceeds `420 ms`.

## 3. Wheel-Gun Torque & Red-Flag Parc Fermé

- **Centerlock Verification**: Every pit stop requires `>= 520 Nm` peak torque and `>= 4.2` engagement turns across all 4 corners before releasing the car.
- **Red-Flag Compliance**: Refueling, tire changes, or setup adjustments without Race Control authorization result in pit-lane start demotion.
