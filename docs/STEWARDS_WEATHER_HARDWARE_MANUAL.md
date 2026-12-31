# 🏁 FIA Steward Compliance, Fog Safety & Hardware Inspection Manual

Trackside race control, microclimate weather, and endurance component fatigue thresholds.

## 1. Race Control & Microclimate Triggers

- **Unsafe Pit Release (`UnsafeWheelReleaseAuditor`)**: Fast-lane incoming car ETA `< 2.6 s` blocks pit merge.
- **Wet Rain-Light (`RainLightComplianceMonitor`)**: Must draw `>= 450 mA` when wet track is declared.
- **Radiation Fog (`FogOnsetWarningModel`)**: Dewpoint spread `<= 1.5 °C` with wind `<= 6 km/h` signals imminent visibility cutoff.

## 2. Structural & Mechanical Life Limits

- **FT3 Fuel Bladder (`FuelBladderLifeTracker`)**: Replace at `60 months` or upon foam baffle crumbling.
- **Dry-Sump Oil Hoses (`OilHoseCycleTracker`)**: Accelerate fatigue factor `1.45x` above `125 °C` oil temps up to `60h` service ceiling.
