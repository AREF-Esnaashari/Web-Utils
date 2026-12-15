import { describe, expect, it } from "vitest";
import { parseWav, stereoToMonoWav } from "@/lib/audio-ops";
import { runCatalogTool } from "@/lib/catalog-ops";

interface WavOptions {
    channels: number;
    bitsPerSample: number;
    samples: number[];
    sampleRate?: number;
    audioFormat?: number;
    extraChunk?: { id: string; body: Uint8Array };
}

function writeAscii(bytes: Uint8Array, offset: number, text: string): void {
    for (let i = 0; i < text.length; i += 1) bytes[offset + i] = text.charCodeAt(i);
}

function writeSample(view: DataView, offset: number, bitsPerSample: number, value: number): void {
    if (bitsPerSample === 8) {
        view.setUint8(offset, value);
    } else if (bitsPerSample === 16) {
        view.setInt16(offset, value, true);
    } else if (bitsPerSample === 24) {
        view.setUint8(offset, value & 0xff);
        view.setUint8(offset + 1, (value >> 8) & 0xff);
        view.setUint8(offset + 2, (value >> 16) & 0xff);
    } else {
        view.setInt32(offset, value, true);
    }
}

function readSample(view: DataView, offset: number, bitsPerSample: number): number {
    if (bitsPerSample === 8) return view.getUint8(offset);
    if (bitsPerSample === 16) return view.getInt16(offset, true);
    if (bitsPerSample === 24) return view.getUint8(offset) | (view.getUint8(offset + 1) << 8) | (view.getInt8(offset + 2) << 16);
    return view.getInt32(offset, true);
}

function makeWav({ channels, bitsPerSample, samples, sampleRate = 8000, audioFormat = 1, extraChunk }: WavOptions): Uint8Array {
    const bytesPerSample = bitsPerSample / 8;
    const dataLength = samples.length * bytesPerSample;
    const extraLength = extraChunk ? 8 + extraChunk.body.length + (extraChunk.body.length % 2) : 0;
    const bytes = new Uint8Array(44 + extraLength + dataLength);
    const view = new DataView(bytes.buffer);
    writeAscii(bytes, 0, "RIFF");
    view.setUint32(4, bytes.length - 8, true);
    writeAscii(bytes, 8, "WAVE");
    writeAscii(bytes, 12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, audioFormat, true);
    view.setUint16(22, channels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * channels * bytesPerSample, true);
    view.setUint16(32, channels * bytesPerSample, true);
    view.setUint16(34, bitsPerSample, true);
    let offset = 36;
    if (extraChunk) {
        writeAscii(bytes, offset, extraChunk.id);
        view.setUint32(offset + 4, extraChunk.body.length, true);
        bytes.set(extraChunk.body, offset + 8);
        offset += 8 + extraChunk.body.length + (extraChunk.body.length % 2);
    }
    writeAscii(bytes, offset, "data");
    view.setUint32(offset + 4, dataLength, true);
    offset += 8;
    samples.forEach((sample, index) => writeSample(view, offset + index * bytesPerSample, bitsPerSample, sample));
    return bytes;
}

function monoData(bytes: Uint8Array): DataView {
    return new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
}

describe("stereo mono converter", () => {
    it("parses WAV chunks and finds the data payload after an extra chunk", () => {
        const wav = makeWav({
            channels: 2,
            bitsPerSample: 16,
            samples: [1, 2, 3, 4],
            extraChunk: { id: "LIST", body: new Uint8Array([1, 2, 3]) },
        });
        const info = parseWav(wav);
        expect(info).not.toBeNull();
        expect(info?.channels).toBe(2);
        expect(info?.sampleRate).toBe(8000);
        expect(info?.bitsPerSample).toBe(16);
        expect(info?.dataOffset).toBe(44 + 8 + 4);
        expect(info?.dataLength).toBe(8);
    });

    it("averages stereo channels into mono and keeps the sample rate", () => {
        const wav = makeWav({ channels: 2, bitsPerSample: 16, samples: [100, 300, -100, -300], sampleRate: 44100 });
        const mono = stereoToMonoWav(wav);
        expect(mono).not.toBeNull();
        const info = parseWav(mono as Uint8Array);
        expect(info).toMatchObject({ channels: 1, sampleRate: 44100, bitsPerSample: 16, dataLength: 4 });
        const view = monoData(mono as Uint8Array);
        expect(view.getInt16(44, true)).toBe(200);
        expect(view.getInt16(46, true)).toBe(-200);
    });

    it("converts 8-bit unsigned and 24-bit signed stereo samples", () => {
        const eightBit = stereoToMonoWav(makeWav({ channels: 2, bitsPerSample: 8, samples: [0, 200] }));
        expect(eightBit).not.toBeNull();
        expect(eightBit?.[44]).toBe(100);

        const twentyFourBit = stereoToMonoWav(makeWav({ channels: 2, bitsPerSample: 24, samples: [0x100000, 0x300000] }));
        expect(twentyFourBit).not.toBeNull();
        const view = monoData(twentyFourBit as Uint8Array);
        expect(readSample(view, 44, 24)).toBe(0x200000);
    });

    it("keeps mono input mono and leaves the samples unchanged", () => {
        const wav = makeWav({ channels: 1, bitsPerSample: 16, samples: [1234, -5678] });
        const mono = stereoToMonoWav(wav);
        expect(mono).not.toBeNull();
        const view = monoData(mono as Uint8Array);
        expect(view.getInt16(44, true)).toBe(1234);
        expect(view.getInt16(46, true)).toBe(-5678);
    });

    it("rejects non-WAV, non-PCM and empty payloads", () => {
        expect(parseWav(new Uint8Array([1, 2, 3]))).toBeNull();
        expect(stereoToMonoWav(new TextEncoder().encode("not a wav file"))).toBeNull();
        expect(stereoToMonoWav(makeWav({ channels: 2, bitsPerSample: 16, samples: [1, 2], audioFormat: 3 }))).toBeNull();
        expect(stereoToMonoWav(makeWav({ channels: 2, bitsPerSample: 16, samples: [] }))).toBeNull();
    });

    it("runs through the catalog tool and names the output file", async () => {
        const wav = makeWav({ channels: 2, bitsPerSample: 16, samples: [50, 150, -50, -150] });
        const file = new File([wav.buffer as ArrayBuffer], "song.wav", { type: "audio/wav" });
        const result = await runCatalogTool("stereo-mono-converter", { files: [file], text: "", fields: {} });
        expect(result.files).toHaveLength(1);
        expect(result.files?.[0].name).toBe("song-mono.wav");
        expect(result.files?.[0].mime).toBe("audio/wav");
        expect(parseWav(result.files?.[0].bytes as Uint8Array)?.channels).toBe(1);
    });

    it("explains what to do when the file is not a supported WAV", async () => {
        const file = new File(["nope"], "song.mp3", { type: "audio/mpeg" });
        await expect(runCatalogTool("stereo-mono-converter", { files: [file], text: "", fields: {} })).rejects.toThrow(
            /uncompressed WAV audio/,
        );
    });
});
