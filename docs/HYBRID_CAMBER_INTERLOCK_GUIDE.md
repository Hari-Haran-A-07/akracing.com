# 🔋 Hybrid Harvest, IMO Camber Gradient & Pit Safety Interlock Guide

Operational checklist for GT3 / Hybrid endurance telemetry, suspension setup diagnostics, and pit box release automation.

## 1. MGU-K Hybrid Energy & Cell Thermal Management

- **Lap Harvest Ceiling**: Default `2.0 MJ` per lap before automated regen cut-off.
- **Cell Thermal Derate**: Above `56.0 °C`, harvest power drops from `120 kW` to `35 kW` (`THERMAL_DERATE_COAST_COOLING`) and deploy is locked out.

## 2. Inner / Middle / Outer (IMO) Tire Tread Spreads

| Metric | Threshold | Recommended Alignment Adjustment |
|---|---|---|
| `Inner - Outer > +14.0 °C` | `EXCESSIVE_NEGATIVE_CAMBER` | Reduce negative camber by `+0.3°` |
| `Inner - Outer < -8.0 °C` | `INSUFFICIENT_NEGATIVE_CAMBER_OUTER_SCRUB` | Add negative camber `-0.3°` |
| `Middle - EdgeAvg > +7.5 °C` | `CENTER_CROWN_OVERINFLATED` | Bleed cold pressure `-0.6 PSI` |
| `Middle - EdgeAvg < -7.5 °C` | `SHOULDER_HEATING_UNDERINFLATED` | Increase cold pressure `+0.6 PSI` |

## 3. Pit Box Release Interlock Checklist

Release (`GREEN_RELEASE_NOW`) is granted only when all four interlocks pass simultaneously:
1. `fuelHoseDetached === true`
2. `airjacksRetracted === true`
3. `wheelGunsLocked === 4`
4. `pitLaneTrafficClear === true`
