# 2027 Powertrain Diagnostics, Strategy & Race Operations Playbook

## Telemetry Diagnostics (`server/automation/telemetry/`)
- **Wastegate Boost Creep (`wastegateBoostCreepMonitor.js`)**: Flags high-RPM overboost above target kPa thresholds and outputs wastegate preload adjustment guidance.
- **Dry-Sump Scavenge Aeration (`oilScavengeAerationMonitor.js`)**: Tracks return/gallery oil pressure ratios and tank drawdown cavitation risk under sustained lateral G.
- **Brake Pad Knock-Back (`brakeKnockBackSensor.js`)**: Models kerb-impact piston knock-back dead pedal travel to alert drivers before heavy braking zones.
- **Injector Dead-Time Drift (`injectorDeadtimeDriftMonitor.js`)**: Monitors opening lag drift during voltage drops and high rail pressures.
- **Pit Speed Limiter Ripple (`pitSpeedLimiterRippleMonitor.js`)**: Measures cut-frequency speed ripple and pit-speed penalty margin.

## Strategy, Stewards, Weather, Inventory & AI (`server/automation/`)
- **Strategy**: Joker lap merge (`jokerLapMergeCalculator.js`), safety car wave-around margin (`safetyCarWaveAroundMarginCalc.js`), cold fuel mass compensation (`fuelDensityTempCompensator.js`), endurance brake fade bias schedule (`enduranceBrakeFadeReservePlanner.js`), and sprint quali out-lap spacing (`sprintQualiOutlapSpacePlanner.js`).
- **Race Operations & AI**: VSC mini-sector delta compliance, RFID tire barcode set legality, track spill grip decay, FIA 8865 fire bottle pressure check, FIA 8853 harness impact/expiry verification, and AI overtake confidence scoring.
