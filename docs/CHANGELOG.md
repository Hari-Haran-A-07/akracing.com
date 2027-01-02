# Changelog - Ajith Kumar Racing Ecosystem

## [4.1.0-apex] - 2027-01-02

### Client Services, Hooks & Controller Hardening
- **Client Auth & SSR Resilience**: Fixed `setAuthToken` calling `localStorage.getItem`, removed hardcoded admin headers in `client/src/services/api.js`, guarded `colorUtils.js`, and added SSR/invalid-date protection to `useLocalStorage.js` and `useCountdown.js`.
- **Controller Validation & Math Guards**: Hardened `newsController.js`, `storyController.js`, `mediaController.js`, `teamController.js`, `newsletterController.js`, `contactController.js`, `driverController.js`, `ecosystemController.js`, and `server/utils/mathHelpers.js`.

### 16 New Telemetry, Strategy, Stewards, Weather, Inventory & AI Modules
- **Telemetry**: `wastegateBoostCreepMonitor.js`, `oilScavengeAerationMonitor.js`, `brakeKnockBackSensor.js`, `injectorDeadtimeDriftMonitor.js`, and `pitSpeedLimiterRippleMonitor.js`.
- **Strategy**: `jokerLapMergeCalculator.js`, `safetyCarWaveAroundMarginCalc.js`, `fuelDensityTempCompensator.js`, `enduranceBrakeFadeReservePlanner.js`, and `sprintQualiOutlapSpacePlanner.js`.
- **Stewards, Weather, Inventory & AI**: `virtualSafetyCarDeltaAuditor.js`, `tireAllocationBarcodeAuditor.js`, `trackSurfaceOilingGripEstimator.js`, `fireBottlePressureTempAuditor.js`, `harnessWebbingExpiryAuditor.js`, and `overtakeOpportunityConfidenceScorer.js`.

### Verification, CI & Docs
- **51 Automated Test Suites**: Added 5 strict `node:assert/strict` suites (`clientServicesAndHooksTest.js`, `controllersHardening2027Test.js`, `telemetryNew2027BatchTest.js`, `strategyNew2027BatchTest.js`, `stewardsWeatherInventoryAi2027Test.js`).
- **Docs & CI**: Added `CLIENT_CONTROLLERS_HARDENING_2027.md`, `POWERTRAIN_STRATEGY_PLAYBOOK_2027.md`, and updated `.github/workflows/multi-repo-ci.yml`.

---

## [4.0.0-millennium] - 2026-12-31

### 🔧 Client Utils, Service Bridges & Controller Fixes
- **Client Syntax & Template Restoration**: Restored broken template literals and unit precision in `client/src/utils/formatters.js`, `numberFormatters.js`, `stringUtils.js`, `analytics.js`, and `client/src/services/cfdEngineBridge.js`.
- **Client Bridges & Edge Guards**: Fixed WebSocket reconnect leak after `disconnect()` in `telemetryEngineBridge.js`, handled 204/SSR globals in `apiClient.js`, and guarded `domUtils.js`, `geoCalculations.js`, and `aeroCalculations.js`.
- **Backend Controller Security**: Removed email substring admin escalation in `authController.js`, implemented season filtering in `raceController.js`, and guarded product/order payloads in `shopController.js`.

### 🏎️ 65 New Telemetry, Strategy, Stewards, Weather, Inventory & AI Modules
- **Telemetry (`server/automation/telemetry/`)**: Added 20 diagnostics covering charge-cooling, VVT phasers, knock retard, active louvers, diff bypass, balance bar bind, flat spots, clutch drift, alternator duty, airjack leaks, damper cavitation, fuel couplings, skid sparks, steering zero, tire warm-up, brake duct blanking, gear-cut spikes, yaw intervention, CRC-16 frames, and DC-DC efficiency.
- **Strategy (`server/automation/strategy/`)**: Added 20 planners for pit closure fuel stretch, compound cost, night driver rotation, drying line delta, restrictor vs tow, cold-tire defense, brake-pad stop overlap, undercut urgency, qualifying traffic probability, finish coasting, FCY cooling PSI drop, multi-class pass zones, staggered qualifying tow, windshield tear-offs, fastest-lap bonus, pre-storm cutoff, mandatory pit buffer, fuel ballast trim, intermediate graining, and defensive ERS reserves.
- **Stewards, Weather, Inventory & AI**: Added 25 compliance auditors, weather models (fog, gusts, shaded grip, drainage, desert dust, coastal breeze), component fatigue trackers (honeycomb splitter, shift forks, oil hoses, wheel studs, wishbone clevises, FT3 bladders), and 6 AI race engineer advisors.

### 🧪 Automated Testing, CI & Engineering Documentation
- **10 New Strict Assertion Suites (`server/tests/`)**: Expanded `npm test` to **46 automated test suites** plus updated `.github/workflows/multi-repo-ci.yml`.
- **5 Technical Handbooks (`docs/`)**: `CLIENT_TELEMETRY_UTILS_GUIDE.md`, `POWERTRAIN_DIAGNOSTICS_2027_SPEC.md`, `CHAMPIONSHIP_STRATEGY_PLAYBOOK.md`, `STEWARDS_WEATHER_HARDWARE_MANUAL.md`, and `AI_RACE_ENGINEER_ADVISORS_GUIDE.md`.

---

## [3.16.0-horizon] - 2026-12-30

### 🛠️ Core Store, Controllers & Client Guardrails
- **DataStore Merge & ID Uniqueness (`server/utils/store.js`)**, **Telemetry Controller Whitelisting (`server/controllers/telemetryController.js`)**, **Tire Geometry Guards (`client/src/utils/tireCalculations.js`)**, and **Health Endpoint Alignment (`server/controllers/healthController.js`)**.
