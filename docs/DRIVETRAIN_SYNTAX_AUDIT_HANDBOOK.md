# 🛡️ Server Integrity Audit, Drivetrain LSD & Endurance Safety Handbook

Technical reference covering the `v3.8.0-integrity` server-wide template-literal restoration and newly introduced drivetrain/endurance safety monitors.

## 1. Server Syntax Integrity Restoration

Full `node --check` sweep across `server/` identified and restored corrupted template literals and UTF-8 BOM headers across 15 core modules:
- **Utilities & Middleware**: `cryptoHelpers.js`, `fileUpload.js`, `cacheControl.js`, `timing.js`
- **AI & Cloud Pipelines**: `automatedTelemetrySummarizer.js`, `lapCommentaryFlow.js`, `pressTranslationFlow.js`, `telemetryStreamer.js`, `storageOptimizationFlow.js`, `cloudTasksQueue.js`, `workflowEngine.js`, `paddockAlertDispatcher.js`
- **Telemetry & Pit Strategy**: `canBusParser.js`, `fuelConsumptionCalculator.js`, `pitStopCrewOptimizer.js`

## 2. Mechanical LSD & Fuel Starvation Thresholds

- **LSD Preload & Ramps**: Excessive wheel-speed differential (`> 9.5%`) under `> 60%` throttle indicates clutch plate wear; increase static preload torque.
- **Fuel Collector Reserve**: Below `5.5 L` onboard fuel, sustained lateral acceleration (`>= 1.65 G`) risks fuel pick-up starvation (`CRITICAL_FUEL_STARVATION_BOX_THIS_LAP`).
