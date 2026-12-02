# ⚡ Chassis Braking Stability & 12V Electrical Load Shedding Handbook

Operational guidelines for GT3 endurance stints covering dynamic brake bias migration, ABS slip modulation, and 12V power bus resilience.

## 1. Dynamic Brake Bias Migration

- **Static GT3 Balance**: Typically `46%` front / `54%` rear static weight.
- **High-G Braking Transfer**: At `1.8 G` longitudinal deceleration, dynamic axle load shifts forward past `74%` front; brake bias below ideal front distribution triggers rear-axle instability (`REAR_LOCKING_RISK`).
- **Pit Wall Action**: Instruct driver to click bias forward (`+1.0%` to `+2.5%`) as fuel burns off and rear tire grip degrades.

## 2. ABS & Wheel Lockup Thresholds

| Slip Band | State | Telemetry Diagnostic |
|---|---|---|
| `< 12%` | `FREE_ROLLING` | Optimal threshold braking before ABS trigger |
| `12% – 34%` | `ABS_MODULATING` | Controlled hydraulic pulse intervention |
| `>= 35%` | `FLAT_SPOT_LOCKUP` | Severe wheel lockup; inspect tire carcass vibration |

## 3. 12V Endurance Load Shedding Tiers

When alternator output fails or bus voltage falls below `12.1 V`, consumers are shed automatically in priority order:
1. `cockpit_blower` (7 A)
2. `cool_suit` (9 A)
3. `wiper_motor` (8 A, dry tracks)
4. `headlights_endurance` (14 A, daytime backup only)
