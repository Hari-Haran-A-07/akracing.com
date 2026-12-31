/**
 * Ajith Kumar Racing - CRC-16-CCITT Telemetry Packet Frame Integrity Verifier
 */
export class PacketCrcIntegrityVerifier {
    computeCrc16(buffer) {
        let crc = 0xFFFF;
        for (let i = 0; i < buffer.length; i++) {
            crc ^= buffer[i] << 8;
            for (let b = 0; b < 8; b++) {
                crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) & 0xFFFF : (crc << 1) & 0xFFFF;
            }
        }
        return crc;
    }

    verifyPacket(payloadBuffer, expectedCrc16) {
        const actual = this.computeCrc16(payloadBuffer);
        return {
            valid: actual === expectedCrc16,
            actualCrc16: actual,
        };
    }
}
