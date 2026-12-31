# 🔩 Powertrain VVT, Intercooler, Knock Retard & CRC-16 Verification Spec

Diagnostic thresholds for the 20 new `v4.0.0-millennium` telemetry channels.

## 1. Powertrain Limits

| Channel | Threshold | Diagnostic Action |
|---|---|---|
| `IntercoolerEfficiencyMonitor` | Efficiency `< 65%` or manifold `> 62 °C` | Trigger intake thermal timing retard |
| `VvtCamPhaserMonitor` | Target vs actual `> 3.5°` | Check oil pressure (`< 3.0 bar`) vs solenoid bind |
| `KnockRetardMonitor` | Peak retard `>= 6.0°` or `>= 3` cylinders | Switch ECU to conservative rich fuel map |
| `PacketCrcIntegrityVerifier` | CRC-16-CCITT (`0x1021`) mismatch | Discard corrupted telemetry UDP/CAN packet |
