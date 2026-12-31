# 📊 Championship Strategy Playbook (24H & Sprint GT3)

Pit-wall reference covering stint cost modeling, Safety Car pit closure fuel conservation, and late-race defensive energy budgets.

## 1. Key Strategy Thresholds

- **Pit Closure Fuel Stretch (`PitClosureFuelStretchCalc`)**: Preserves `1.8 L` minimum tank collector reserve while checking SC burn (`~1.45 L/lap`).
- **Undercut Reaction (`UndercutUrgencyRanker`)**: Flags `BOX_IMMEDIATELY_COVER_UNDERCUT` when projected rival out-lap threat reaches `-0.3 s` or tire wear `>= 75%`.
- **Fastest-Lap Bonus (`FastestLapBonusEvaluator`)**: Authorizes soft-tire stop only when gap behind exceeds `pitLossSec + 2.5 s` inside top 10.
- **Defensive ERS Reserve (`DefensiveEnergyReservePlanner`)**: Raises minimum SOC reserve from `12%` to `28%` when trailing competitor gap `<= 1.2 s` (`1.8 s` with DRS).
