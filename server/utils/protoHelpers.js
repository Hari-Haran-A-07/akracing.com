/**
 * Protobuf Serializer / Deserializer Helpers
 * Encodes telemetry batches into ultra-compact binary byte buffers for polyglot mesh.
 */
const FRAME_BYTE_LENGTH = 24;
const MIN_FRAME_BYTES = 21;

export const encodeTelemetryFrameBinary = (frame = {}) => {
  const safeSpeed = Number.isFinite(frame.speedKmh) ? frame.speedKmh : 0;
  const safeRpm = Number.isFinite(frame.rpm) ? Math.trunc(frame.rpm) : 0;
  const rawGear = Number.isFinite(frame.gear) ? Math.trunc(frame.gear) : 0;
  const safeGear = Math.max(-128, Math.min(127, rawGear));
  const safeThrottle = Number.isFinite(frame.throttlePct) ? frame.throttlePct : 0;
  const safeBrake = Number.isFinite(frame.brakePct) ? frame.brakePct : 0;

  const buffer = Buffer.alloc(FRAME_BYTE_LENGTH);
  buffer.writeDoubleBE(safeSpeed, 0);
  buffer.writeInt32BE(safeRpm, 8);
  buffer.writeInt8(safeGear, 12);
  buffer.writeFloatBE(safeThrottle, 13);
  buffer.writeFloatBE(safeBrake, 17);
  return buffer;
};

export const decodeTelemetryFrameBinary = (buffer) => {
  if (!Buffer.isBuffer(buffer) || buffer.length < MIN_FRAME_BYTES) {
    throw new RangeError(`Telemetry frame buffer must be at least ${MIN_FRAME_BYTES} bytes`);
  }

  return {
    speedKmh: buffer.readDoubleBE(0),
    rpm: buffer.readInt32BE(8),
    gear: buffer.readInt8(12),
    throttlePct: buffer.readFloatBE(13),
    brakePct: buffer.readFloatBE(17),
  };
};

export default { encodeTelemetryFrameBinary, decodeTelemetryFrameBinary };
