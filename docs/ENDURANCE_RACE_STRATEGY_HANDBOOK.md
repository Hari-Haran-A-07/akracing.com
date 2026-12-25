# ⏱️ Endurance Drive-Time, Mandatory Pit Window & Steward Compliance Handbook

Race control and pit-wall strategic reference for 24H Series and GT3 endurance events.

## 1. Driver Roster & Blue-Flag Rules

- **Minimum & Maximum Drive Time (`DriverDriveTimePlanner`)**: Track live driving minutes against minimum classification quotas (`180 min`) and safety caps (`540 min`).
- **Blue-Flag Escalation (`BlueFlagEscalationTracker`)**: Ignoring `>= 3` consecutive blue-flag light panels escalates immediately to time-penalty warning.
- **Pit-Entry Bollard (`PitEntryBollardAuditor`)**: Passing on the incorrect side of the entry bollard incurs a 5-second penalty.

## 2. Crossover, Fuel Rig & Root-Cause Diagnostics

- **Fuel Rig Calibration (`FuelFlowMarginSolver`)**: Accounts for `2.4 s` dry-break coupling overhead plus calibrated rig flow rate (`~2.32 L/s`).
- **Root-Cause Correlation (`AnomalyRootCauseExplainer`)**: Correlates simultaneous oil overheat + coolant overheat + front downforce loss to front grille debris blockage (`CLEAR_NOSE_INTAKE_AT_NEXT_STOP`).
