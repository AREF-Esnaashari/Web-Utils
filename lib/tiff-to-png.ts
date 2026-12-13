/**
 * DOM-free TIFF decoding and PNG encoding for the TIFF To PNG tool.
 *
 * Browsers cannot reliably decode TIFF via createImageBitmap/<img>, so the
 * (common, well-defined) TIFF subset is decoded here directly: baseline
 * strips, 1/8/16-bit samples, chunky planar configuration, WhiteIsZero /
 * BlackIsZero / RGB / palette photometric interpretations, uncompressed and
 * PackBits data, and optional horizontal predictor (2). Anything outside
 * that subset fails with an actionable message instead of a fake success.
 */

export interface DecodedTiff {
    width: number;
    height: number;
    /** RGBA, row-major, no padding. */
    rgba: Uint8ClampedArray;
}

const MAX_PIXELS = 33_554_432;

const TYPE_SIZES: Record<number, number> = {
    1: 1, // BYTE
    2: 1, // ASCII
    3: 2, // SHORT
    4: 4, // LONG
    5: 8, // RATIONAL
    6: 1, // SBYTE
    7: 1, // UNDEFINED
    8: 2, // SSHORT
    9: 4, // SLONG
    10: 8, // SRATIONAL
    11: 4, // FLOAT
    12: 8, // DOUBLE
};

const TAG = {
    width: 256,
    height: 257,
    bitsPerSample: 258,
    compression: 259,
    photometric: 262,
    stripOffsets: 273,
    samplesPerPixel: 277,
    rowsPerStrip: 278,
    stripByteCounts: 279,
    planarConfig: 284,
    predictor: 317,
    colorMap: 320,
    tileOffsets: 324,
} as const;

function fail(reason: string): never {
    throw new Error(`Could not read this TIFF file. ${reason}`);
}

/** True when the bytes start with a TIFF byte-order mark + magic 42. */
export function isTiff(bytes: Uint8Array): boolean {
    if (bytes.length < 4) return false;
    const little = bytes[0] === 0x49 && bytes[1] === 0x49;
    const big = bytes[0] === 0x4d && bytes[1] === 0x4d;
    if (!little && !big) return false;
    const magic = little ? bytes[2] | (bytes[3] << 8) : (bytes[2] << 8) | bytes[3];
    return magic === 42;
}

interface IfdEntry {
    type: number;
    count: number;
    /** Offset of the value field (inline values start there too). */
    valueOffset: number;
}

class TiffReader {
    private readonly view: DataView;
    private readonly littleEndian: boolean;
    private readonly entries = new Map<number, IfdEntry>();

    constructor(private readonly bytes: Uint8Array) {
        if (bytes.length === 0) fail("The file is empty — choose a TIFF (.tif/.tiff) image to convert.");
        if (!isTiff(bytes)) {
            fail("This file is not a TIFF image. Choose a .tif or .tiff file exported from your image editor or scanner.");
        }
        this.littleEndian = bytes[0] === 0x49;
        this.view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        const ifdOffset = this.u32(4);
        if (ifdOffset <= 0 || ifdOffset + 2 > bytes.length) fail("The TIFF directory is missing or corrupt — re-save the file and try again.");
        const count = this.u16(ifdOffset);
        const entriesEnd = ifdOffset + 2 + count * 12;
        if (entriesEnd > bytes.length) fail("The TIFF directory is truncated — re-save the file and try again.");
        for (let i = 0; i < count; i += 1) {
            const at = ifdOffset + 2 + i * 12;
            const tag = this.u16(at);
            this.entries.set(tag, { type: this.u16(at + 2), count: this.u32(at + 4), valueOffset: at + 8 });
        }
    }

    u16(at: number): number {
        return this.view.getUint16(at, this.littleEndian);
    }

    u32(at: number): number {
        return this.view.getUint32(at, this.littleEndian);
    }

    has(tag: number): boolean {
        return this.entries.has(tag);
    }

    /** Numeric values of a tag, reading inline or from the offset it points to. */
    values(tag: number): number[] {
        const entry = this.entries.get(tag);
        if (!entry) return [];
        const size = TYPE_SIZES[entry.type];
        if (size === undefined) fail(`Tag ${tag} has an unsupported field type.`);
        const total = size * entry.count;
        const start = total <= 4 ? entry.valueOffset : this.u32(entry.valueOffset);
        if (start < 0 || start + total > this.bytes.length) fail("A TIFF tag points outside the file — the file is corrupt. Re-save it and try again.");
        const out: number[] = [];
        for (let i = 0; i < entry.count; i += 1) {
            const at = start + i * size;
            switch (entry.type) {
                case 1:
                case 2:
                case 6:
                case 7:
                    out.push(this.bytes[at]);
                    break;
                case 3:
                    out.push(this.u16(at));
                    break;
                case 8:
                    out.push(this.view.getInt16(at, this.littleEndian));
                    break;
                case 4:
                    out.push(this.u32(at));
                    break;
                case 9:
                    out.push(this.view.getInt32(at, this.littleEndian));
                    break;
                case 11:
                    out.push(this.view.getFloat32(at, this.littleEndian));
                    break;
                default:
                    fail(`Tag ${tag} has a field type this converter does not read.`);
            }
        }
        return out;
    }

    first(tag: number, fallback?: number): number {
        const value = this.values(tag)[0];
        if (value === undefined) {
            if (fallback !== undefined) return fallback;
            fail(`A required TIFF tag (${tag}) is missing — the file may be corrupt.`);
        }
        return value;
    }

    slice(at: number, length: number): Uint8Array {
        if (at < 0 || at + length > this.bytes.length) fail("Image data points outside the file — the file is corrupt or truncated. Re-save it and try again.");
        return this.bytes.subarray(at, at + length);
    }

    get little(): boolean {
        return this.littleEndian;
    }
}

function decodePackBits(data: Uint8Array, expected: number): Uint8Array {
    const out = new Uint8Array(expected);
    let read = 0;
    let written = 0;
    while (read < data.length && written < expected) {
        const header = data[read] < 128 ? data[read] : data[read] - 256;
        read += 1;
        if (header >= 0) {
            const count = header + 1;
            if (read + count > data.length || written + count > expected) fail("The PackBits data is truncated or corrupt — re-save the TIFF and try again.");
            out.set(data.subarray(read, read + count), written);
            read += count;
            written += count;
        } else if (header > -128) {
            if (read >= data.length) fail("The PackBits data is truncated — re-save the TIFF and try again.");
            const count = 1 - header;
            if (written + count > expected) fail("The PackBits data is corrupt (it expands past the image). Re-save the TIFF and try again.");
            out.fill(data[read], written, written + count);
            read += 1;
            written += count;
        }
    }
    if (written < expected) fail("The PackBits data is truncated — re-save the TIFF and try again.");
    return out;
}

/** Unpack one strip's samples (bits are expanded to plain numbers per sample). */
function stripSamples(
    raw: Uint8Array,
    rows: number,
    samplesPerRow: number,
    bitsPerSample: number,
    little: boolean,
): number[] {
    const samples = new Array<number>(rows * samplesPerRow);
    const max = (1 << bitsPerSample) - 1;
    if (bitsPerSample < 8) {
        // 1-bit rows are byte-aligned and packed most-significant-bit first.
        const rowBytes = Math.ceil(samplesPerRow / 8);
        for (let r = 0; r < rows; r += 1) {
            const rowStart = r * rowBytes;
            for (let s = 0; s < samplesPerRow; s += 1) {
                const byte = raw[rowStart + (s >> 3)] ?? 0;
                samples[r * samplesPerRow + s] = (byte >> (7 - (s & 7))) & max;
            }
        }
        return samples;
    }
    if (bitsPerSample === 8) {
        for (let i = 0; i < samples.length; i += 1) samples[i] = raw[i] ?? 0;
    } else {
        for (let i = 0; i < samples.length; i += 1) {
            const at = i * 2;
            samples[i] = little ? (raw[at] | (raw[at + 1] << 8)) : ((raw[at] << 8) | raw[at + 1]);
        }
    }
    return samples;
}

function applyPredictor(samples: number[], rows: number, samplesPerRow: number, samplesPerPixel: number, bitsPerSample: number): void {
    const max = (1 << bitsPerSample) - 1;
    for (let r = 0; r < rows; r += 1) {
        const base = r * samplesPerRow;
        for (let s = samplesPerPixel; s < samplesPerRow; s += 1) {
            samples[base + s] = (samples[base + s] + samples[base + s - samplesPerPixel]) & max;
        }
    }
}

/** Decode a TIFF (first page) to RGBA. Throws an actionable Error on unsupported/corrupt input. */
export function decodeTiff(bytes: Uint8Array): DecodedTiff {
    const reader = new TiffReader(bytes);
    const width = reader.first(TAG.width);
    const height = reader.first(TAG.height);
    if (width <= 0 || height <= 0) fail("The image has no pixels (zero width or height).");
    if (width * height > MAX_PIXELS) fail("This image is too large to convert in the browser (over 33 megapixels). Resize it first and try again.");

    const photometric = reader.first(TAG.photometric);
    if (![0, 1, 2, 3].includes(photometric)) {
        fail(`Photometric interpretation ${photometric} is not supported. Re-save the image as grayscale, RGB or palette TIFF.`);
    }
    const samplesPerPixel = reader.first(TAG.samplesPerPixel, 1);
    if (![1, 2, 3, 4].includes(samplesPerPixel)) fail(`Images with ${samplesPerPixel} samples per pixel are not supported.`);
    const bitsList = reader.values(TAG.bitsPerSample);
    const bitsPerSample = bitsList.length ? bitsList[0] : 1;
    if (![1, 8, 16].includes(bitsPerSample)) fail(`TIFFs with ${bitsPerSample}-bit samples are not supported — re-save as 1, 8 or 16-bit.`);
    for (const bits of bitsList) {
        if (bits !== bitsPerSample) fail("Mixed bit depths per channel are not supported. Re-save with a single bit depth.");
    }
    if (reader.first(TAG.planarConfig, 1) !== 1) fail("Planar (separate-plane) TIFFs are not supported. Re-save as chunky/interleaved.");
    const compression = reader.first(TAG.compression, 1);
    if (compression !== 1 && compression !== 32773) {
        fail(
            compression === 5
                ? "LZW-compressed TIFFs are not supported here. Re-save the file as uncompressed or PackBits and try again."
                : `Compression ${compression} is not supported. Re-save the TIFF as uncompressed or PackBits.`,
        );
    }
    const predictor = reader.first(TAG.predictor, 1);
    if (predictor !== 1 && predictor !== 2) fail(`Predictor ${predictor} is not supported.`);
    if (bitsPerSample === 1 && predictor === 2) fail("Predictor 2 with 1-bit samples is not supported.");
    if (reader.has(TAG.tileOffsets)) fail("Tiled TIFFs are not supported. Re-save the file with strips instead of tiles.");

    const stripOffsets = reader.values(TAG.stripOffsets);
    const stripByteCounts = reader.values(TAG.stripByteCounts);
    if (!stripOffsets.length || stripOffsets.length !== stripByteCounts.length) fail("The TIFF has no usable image strips — re-save the file and try again.");
    const rowsPerStrip = Math.max(1, reader.first(TAG.rowsPerStrip, height));

    const samplesPerRow = width * samplesPerPixel;
    const rowBytes = bitsPerSample < 8 ? Math.ceil(samplesPerRow / 8) : samplesPerRow * (bitsPerSample / 8);
    const maxValue = (1 << bitsPerSample) - 1;
    const toByte = (value: number): number => Math.round((value / maxValue) * 255);

    const colorMap = photometric === 3 ? reader.values(TAG.colorMap) : [];
    if (photometric === 3 && colorMap.length < 3 * (maxValue + 1)) {
        fail("This palette TIFF is missing its colour map — re-save it as RGB instead.");
    }

    const rgba = new Uint8ClampedArray(width * height * 4);
    let nextRow = 0;
    for (let strip = 0; strip < stripOffsets.length && nextRow < height; strip += 1) {
        const rows = Math.min(rowsPerStrip, height - nextRow);
        const expected = rows * rowBytes;
        const stored = reader.slice(stripOffsets[strip], stripByteCounts[strip]);
        const raw = compression === 1 ? stored : decodePackBits(stored, expected);
        if (raw.length < expected) fail("The image data is truncated — re-save the TIFF and try again.");
        const samples = stripSamples(raw, rows, samplesPerRow, bitsPerSample, reader.little);
        if (predictor === 2) applyPredictor(samples, rows, samplesPerRow, samplesPerPixel, bitsPerSample);

        for (let r = 0; r < rows; r += 1) {
            for (let x = 0; x < width; x += 1) {
                const at = (r * samplesPerRow + x * samplesPerPixel);
                const out = ((nextRow + r) * width + x) * 4;
                const s0 = samples[at] ?? 0;
                if (photometric === 3) {
                    const entries = maxValue + 1;
                    rgba[out] = toByte(colorMap[s0] ?? 0);
                    rgba[out + 1] = toByte(colorMap[entries + s0] ?? 0);
                    rgba[out + 2] = toByte(colorMap[entries * 2 + s0] ?? 0);
                    rgba[out + 3] = samplesPerPixel >= 2 ? toByte(samples[at + 1] ?? maxValue) : 255;
                } else if (photometric === 2) {
                    rgba[out] = toByte(s0);
                    rgba[out + 1] = toByte(samples[at + 1] ?? 0);
                    rgba[out + 2] = toByte(samples[at + 2] ?? 0);
                    rgba[out + 3] = samplesPerPixel >= 4 ? toByte(samples[at + 3] ?? maxValue) : 255;
                } else {
                    const gray = photometric === 0 ? maxValue - s0 : s0;
                    rgba[out] = rgba[out + 1] = rgba[out + 2] = toByte(gray);
                    rgba[out + 3] = samplesPerPixel >= 2 ? toByte(samples[at + 1] ?? maxValue) : 255;
                }
            }
        }
        nextRow += rows;
    }
    if (nextRow < height) fail("The image data ends before all rows are present — the file is corrupt. Re-save it and try again.");
    return { width, height, rgba };
}

const CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n += 1) {
        let c = n;
        for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        table[n] = c >>> 0;
    }
    return table;
})();

function crc32(bytes: Uint8Array): number {
    let crc = 0xffffffff;
    for (const byte of bytes) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
}

function adler32(bytes: Uint8Array): number {
    let a = 1;
    let b = 0;
    for (const byte of bytes) {
        a = (a + byte) % 65521;
        b = (b + a) % 65521;
    }
    return ((b << 16) | a) >>> 0;
}

function pngChunk(type: string, data: Uint8Array): Uint8Array {
    const chunk = new Uint8Array(12 + data.length);
    const view = new DataView(chunk.buffer);
    view.setUint32(0, data.length);
    for (let i = 0; i < 4; i += 1) chunk[4 + i] = type.charCodeAt(i);
    chunk.set(data, 8);
    view.setUint32(8 + data.length, crc32(chunk.subarray(4, 8 + data.length)));
    return chunk;
}

/**
 * Encode RGBA pixels as an 8-bit RGBA PNG. The zlib stream uses stored
 * (uncompressed) DEFLATE blocks, so encoding is deterministic and needs no
 * canvas or compression library; files are valid PNGs, just larger.
 */
export function encodePng(rgba: Uint8ClampedArray, width: number, height: number): Uint8Array {
    if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0) {
        throw new Error("Could not encode the PNG: invalid image dimensions.");
    }
    if (rgba.length < width * height * 4) throw new Error("Could not encode the PNG: pixel data is incomplete.");

    const rowBytes = width * 4;
    const scanlines = new Uint8Array(height * (rowBytes + 1));
    for (let y = 0; y < height; y += 1) {
        scanlines[y * (rowBytes + 1)] = 0; // filter: none
        scanlines.set(rgba.subarray(y * rowBytes, (y + 1) * rowBytes), y * (rowBytes + 1) + 1);
    }

    const blocks: Uint8Array[] = [];
    let offset = 0;
    do {
        const take = Math.min(65535, scanlines.length - offset);
        const last = offset + take >= scanlines.length;
        const block = new Uint8Array(5 + take);
        block[0] = last ? 1 : 0;
        block[1] = take & 0xff;
        block[2] = (take >> 8) & 0xff;
        const complement = 0xffff ^ take;
        block[3] = complement & 0xff;
        block[4] = (complement >> 8) & 0xff;
        block.set(scanlines.subarray(offset, offset + take), 5);
        blocks.push(block);
        offset += take;
    } while (offset < scanlines.length);

    const zlib = new Uint8Array(2 + blocks.reduce((n, b) => n + b.length, 0) + 4);
    zlib[0] = 0x78;
    zlib[1] = 0x01;
    let at = 2;
    for (const block of blocks) {
        zlib.set(block, at);
        at += block.length;
    }
    const adler = adler32(scanlines);
    zlib[at] = (adler >>> 24) & 0xff;
    zlib[at + 1] = (adler >>> 16) & 0xff;
    zlib[at + 2] = (adler >>> 8) & 0xff;
    zlib[at + 3] = adler & 0xff;

    const ihdr = new Uint8Array(13);
    const ihdrView = new DataView(ihdr.buffer);
    ihdrView.setUint32(0, width);
    ihdrView.setUint32(4, height);
    ihdr[8] = 8; // bit depth
    ihdr[9] = 6; // colour type: RGBA

    const signature = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const parts = [signature, pngChunk("IHDR", ihdr), pngChunk("IDAT", zlib), pngChunk("IEND", new Uint8Array(0))];
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let pos = 0;
    for (const part of parts) {
        out.set(part, pos);
        pos += part.length;
    }
    return out;
}

/** Convert TIFF bytes to PNG bytes in one step. */
export function tiffToPngBytes(bytes: Uint8Array): { png: Uint8Array; width: number; height: number } {
    const { width, height, rgba } = decodeTiff(bytes);
    return { png: encodePng(rgba, width, height), width, height };
}

/** Output filename for a TIFF: same stem, .png extension. */
export function pngNameForTiff(name: string): string {
    const stem = name.replace(/\.[^.]+$/, "").trim();
    return `${stem || "image"}.png`;
}
