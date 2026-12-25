# 🔧 Powertrain Thermal Soak, Diffuser Stall & TPS Plausibility Manual

Engineering reference for `v3.15.0-apex-51` telemetry integrity diagnostics and chassis hardware safety limits.

## 1. Powertrain & Electrical Thresholds

- **Dual-Track TPS Guard (`ThrottlePlausibilityGuard`)**: Divergence `> 4.0%` between pedal tracks triggers `LIMP_HOME_TPS_TRACK_MISMATCH`.
- **12V Surge & Brownout (`VoltageTransientMonitor`)**: Operating band `11.8 V – 15.2 V`; spikes outside limits log surge counts and warn ECU protection.
- **Crankcase Blowby (`CrankcaseBlowbyMonitor`)**: Dry-sump engines require negative crankcase vacuum under load; positive pressure (`> 15 mbar`) signals piston ring or scavenge seal wear.

## 2. Rim Soak, Calipers & Diffuser Margins

| Monitor | Critical Threshold | Trackside Response |
|---|---|---|
| `RimThermalSoakMonitor` | Rim temp `>= 145.0 °C` | Flag pressure-spike risk on bead soak |
| `CaliperDustBootMonitor` | Caliper body `>= 215.0 °C` | Rebuild piston seals at next service |
| `DiffuserStallDetector` | Rear ride height `<= 36 mm` or `< 72%` load @ `>= 210 km/h` | Adjust rear packers to un-choke diffuser |
| `KerbPinchFlatMonitor` | Hot `< 23.8 PSI` + `>= 3.2 G` vertical spike | Inspect tire pressure decay for pinch-flat |
