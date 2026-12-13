export interface WavInfo {
    audioFormat: number;
    channels: number;
    sampleRate: number;
    bitsPerSample: number;
    dataOffset: number;
    dataLength: number;
}

function readAscii(bytes: Uint8Array, offset: number, length: number): string {
    let text = "";
    for (let i = 0; i < length; i += 1) text += String.fromCharCode(bytes[offset + i]);
    return text;
}

function writeAscii(bytes: Uint8Array, offset: number, text: string): void {
    for (let i = 0; i < text.length; i += 1) bytes[offset + i] = text.charCodeAt(i);
}

export function parseWav(bytes: Uint8Array): WavInfo | null {
    if (bytes.length < 12 || readAscii(bytes, 0, 4) !== "RIFF" || readAscii(bytes, 8, 4) !== "WAVE") return null;
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let audioFormat = 0;
    let channels = 0;
    let sampleRate = 0;
    let bitsPerSample = 0;
    let dataOffset = -1;
    let dataLength = 0;
    let offset = 12;
    while (offset + 8 <= bytes.length) {
        const id = readAscii(bytes, offset, 4);
        const size = view.getUint32(offset + 4, true);
        const body = offset + 8;
        if (id === "fmt " && size >= 16 && body + 16 <= bytes.length) {
            audioFormat = view.getUint16(body, true);
            channels = view.getUint16(body + 2, true);
            sampleRate = view.getUint32(body + 4, true);
            bitsPerSample = view.getUint16(body + 14, true);
        } else if (id === "data") {
            dataOffset = body;
            dataLength = Math.min(size, bytes.length - body);
        }
        offset = body + size + (size % 2);
    }
    if (!channels || !sampleRate || !bitsPerSample || dataOffset < 0) return null;
    return { audioFormat, channels, sampleRate, bitsPerSample, dataOffset, dataLength };
}

function readSample(view: DataView, offset: number, bitsPerSample: number): number {
    if (bitsPerSample === 8) return view.getUint8(offset) - 128;
    if (bitsPerSample === 16) return view.getInt16(offset, true);
    if (bitsPerSample === 24) {
        return view.getUint8(offset) | (view.getUint8(offset + 1) << 8) | (view.getInt8(offset + 2) << 16);
    }
    return view.getInt32(offset, true);
}

function clamp(value: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, value));
}

function writeSample(view: DataView, offset: number, bitsPerSample: number, value: number): void {
    if (bitsPerSample === 8) {
        view.setUint8(offset, clamp(Math.round(value) + 128, 0, 255));
    } else if (bitsPerSample === 16) {
        view.setInt16(offset, clamp(Math.round(value), -32768, 32767), true);
    } else if (bitsPerSample === 24) {
        const sample = clamp(Math.round(value), -8388608, 8388607);
        view.setUint8(offset, sample & 0xff);
        view.setUint8(offset + 1, (sample >> 8) & 0xff);
        view.setUint8(offset + 2, (sample >> 16) & 0xff);
    } else {
        view.setInt32(offset, clamp(Math.round(value), -2147483648, 2147483647), true);
    }
}

export function stereoToMonoWav(bytes: Uint8Array): Uint8Array | null {
    const info = parseWav(bytes);
    if (!info || info.audioFormat !== 1) return null;
    const bytesPerSample = info.bitsPerSample / 8;
    if (![8, 16, 24, 32].includes(info.bitsPerSample)) return null;
    const frameSize = info.channels * bytesPerSample;
    const frames = Math.floor(info.dataLength / frameSize);
    if (!frames) return null;
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const dataLength = frames * bytesPerSample;
    const output = new Uint8Array(44 + dataLength);
    const out = new DataView(output.buffer);
    writeAscii(output, 0, "RIFF");
    out.setUint32(4, 36 + dataLength, true);
    writeAscii(output, 8, "WAVE");
    writeAscii(output, 12, "fmt ");
    out.setUint32(16, 16, true);
    out.setUint16(20, 1, true);
    out.setUint16(22, 1, true);
    out.setUint32(24, info.sampleRate, true);
    out.setUint32(28, info.sampleRate * bytesPerSample, true);
    out.setUint16(32, bytesPerSample, true);
    out.setUint16(34, info.bitsPerSample, true);
    writeAscii(output, 36, "data");
    out.setUint32(40, dataLength, true);
    for (let frame = 0; frame < frames; frame += 1) {
        let sum = 0;
        for (let channel = 0; channel < info.channels; channel += 1) {
            sum += readSample(view, info.dataOffset + frame * frameSize + channel * bytesPerSample, info.bitsPerSample);
        }
        writeSample(out, 44 + frame * bytesPerSample, info.bitsPerSample, sum / info.channels);
    }
    return output;
}
