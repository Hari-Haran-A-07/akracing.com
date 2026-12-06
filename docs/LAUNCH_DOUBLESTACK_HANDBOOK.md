# 🏁 Standing Start Launch Control, Double-Stack Pit & Slow Zone Handbook

Operational standards for standing launches, two-car endurance pit stacking, and Slow Zone (`60 km/h`) speed corridors.

## 1. Launch Control Calibration

| Surface | Target Launch RPM (`30 °C`) | Bite-Point Target | Anti-Stall Trigger |
|---|---|---|---|
| `DRY` | `5900 RPM` | `54%` | `< 3100 RPM` at `> 70%` clutch |
| `DAMP` | `5100 RPM` | `54%` | `< 3100 RPM` at `> 70%` clutch |
| `WET` | `4500 RPM` | `42%` | `< 3100 RPM` at `> 70%` clutch |

## 2. Two-Car Endurance Double-Stack Threshold

- **Formula**: `queueWaitSec = max(0, (car1ServiceSec + 2.0s clearance) - gapBetweenCarsSec)`.
- **Decision Rule**: If `queueWaitSec > extraLapPaceLossSec`, split strategy (`SPLIT_STRATEGY_CAR2_STAY_OUT_ONE_LAP`).

## 3. Slow Zone (`60 km/h`) Enforcement

- Engage pit-lane/slow-zone `60 km/h` limiter prior to crossing the illuminated Slow Zone entry board (`0.5 km/h` tolerance inside corridor).
