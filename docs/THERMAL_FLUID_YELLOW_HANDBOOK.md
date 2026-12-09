# 🌡️ Fluid Boil, Dewpoint Condensation & Yellow-Flag Compliance Guide

Operational specifications for `v3.12.0-titan` telemetry safety limits, night racing moisture, and race control audits.

## 1. DOT4 Fluid & Damper Thermal Limits

- **Caliper Soak Margin**: Maintain `> 22.0 °C` below moisture-adjusted boiling threshold (`270–310 °C`) and `< 7.0 mm` pedal travel creep.
- **Damper Pressure**: Below `75%` nitrogen retention (`14.0 bar` nominal) indicates seal weep requiring damper replacement.

## 2. Night Dewpoint & Yellow-Flag Rules

| Condition | Threshold | Engineering / Driver Action |
|---|---|---|
| `Dewpoint Spread <= 1.2 °C` | `CRITICAL_SURFACE_DEW_GREASY_TRACK` | Warn driver of sudden loss of mechanical grip on painted curbs |
| `Single / Double Yellow` | `>= 20%` throttle lift & `8–15%` speed drop | Abandon personal-best sector attempt to avoid steward lap deletion |
| `Cockpit High Workload` | `|latG| >= 1.8 G` or `brake >= 65%` | Defer non-priority radio calls until straightaway |
