# 🤖 AI Race Engineer Advisors & Reliability Scoring Guide

Documentation for automated pit-wall decision-support advisors in `v4.0.0-millennium`.

## 1. Advisor Modules

- **Tire Remediation (`TireRemediationAdvisor`)**: Distinguishes surface graining (smooth inputs / 3 cool-clean laps) vs carcass blistering (reduce entry G load).
- **Braking Marker Grader (`BrakingMarkerGrader`)**: Evaluates corner repeatability using braking-point standard deviation (`m`).
- **Pit Script Builder (`PitScriptBuilder`)**: Synthesizes concise driver radio callouts combining box, bias click, and target lap time.
- **Reliability Aggregator (`ReliabilityRiskAggregator`)**: Weights engine (`32%`), gearbox (`28%`), brakes (`22%`), and electrical (`18%`) risk scores.
