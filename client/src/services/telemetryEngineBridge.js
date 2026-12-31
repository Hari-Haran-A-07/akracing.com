/**
 * AKR Telemetry Engine Bridge (akr-telemetry-engine connector)
 * Connects directly to high-performance Rust WebSocket telemetry stream.
 */
class TelemetryEngineBridge {
  constructor(endpoint = 'wss://telemetry.ajithkumarracing.com/ws') {
    this.endpoint = endpoint;
    this.ws = null;
    this.listeners = new Set();
    this.connected = false;
    this.shouldReconnect = false;
    this.reconnectTimer = null;
  }

  connect() {
    this.shouldReconnect = true;
    try {
      this.ws = new WebSocket(this.endpoint);
      this.ws.onopen = () => {
        this.connected = true;
        console.log('[TelemetryBridge] Connected to akr-telemetry-engine');
      };
      this.ws.onmessage = (event) => {
        try {
          const frame = JSON.parse(event.data);
          this.listeners.forEach((listener) => listener(frame));
        } catch {
          // Ignore malformed telemetry packets
        }
      };
      this.ws.onclose = () => {
        this.connected = false;
        if (this.shouldReconnect) {
          this.reconnectTimer = setTimeout(() => this.connect(), 3000);
          if (this.reconnectTimer.unref) this.reconnectTimer.unref();
        }
      };
    } catch {
      this.connected = false;
    }
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  disconnect() {
    this.shouldReconnect = false;
    this.connected = false;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }
}

export const telemetryEngineBridge = new TelemetryEngineBridge();
export default telemetryEngineBridge;
