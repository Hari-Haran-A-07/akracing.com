/**
 * Ajith Kumar Racing - Mandatory FIA Rear Rain-Light Electrical Compliance Monitor
 */
export class RainLightComplianceMonitor {
    auditRainLight(wetTrackDeclared, rearRainLightCurrentMa) {
        const ledActive = rearRainLightCurrentMa >= 450;
        return {
            compliant: !wetTrackDeclared || ledActive,
            alert: wetTrackDeclared && !ledActive ? 'BLACK_ORANGE_FLAG_RISK_FIX_RAIN_LIGHT' : 'RAIN_LIGHT_COMPLIANT',
        };
    }
}
