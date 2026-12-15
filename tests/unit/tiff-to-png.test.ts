import { describe, expect, it } from "vitest";
import { inflateSync } from "node:zlib";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { runCatalogTool } from "@/lib/catalog-ops";
import { catalogSpec } from "@/lib/catalog-kind";
import { decodeTiff, encodePng, isTiff, pngNameForTiff, tiffToPngBytes } from "@/lib/tiff-to-png";

interface TiffOptions {
    width: number;
    height: number;
    bitsPerSample?: number | number[];
    compression?: number;
    photometric: number;
    samplesPerPixel?: number;
    strips: Uint8Array[];
    rowsPerStrip?: number;
    predictor?: number;
    colorMap?: number[];
    little?: boolean;
    planarConfig?: number;
}

interface Entry {
    tag: number;
    type: number;
    values: number[];
    externalOffset?: number;
}

function makeTiff(options: TiffOptions): Uint8Array {
    const little = options.little ?? true;
    const spp = options.samplesPerPixel ?? 1;
    const bits = options.bitsPerSample ?? 8;
    const bitsList = Array.isArray(bits) ? bits : Array.from({ length: spp }, () => bits);

    const entries: Entry[] = [
        { tag: 256, type: 4, values: [options.width] },
        { tag: 257, type: 4, values: [options.height] },
        { tag: 258, type: 3, values: bitsList },
        { tag: 259, type: 3, values: [options.compression ?? 1] },
        { tag: 262, type: 3, values: [options.photometric] },
        { tag: 273, type: 4, values: [] },
        { tag: 277, type: 3, values: [spp] },
        { tag: 278, type: 4, values: [options.rowsPerStrip ?? options.height] },
        { tag: 279, type: 4, values: options.strips.map((s) => s.length) },
    ];
    if (options.planarConfig !== undefined) entries.push({ tag: 284, type: 3, values: [options.planarConfig] });
    if (options.predictor !== undefined) entries.push({ tag: 317, type: 3, values: [options.predictor] });
    if (options.colorMap) entries.push({ tag: 320, type: 3, values: options.colorMap });
    entries.sort((a, b) => a.tag - b.tag);

    const stripOffsetsEntry = entries.find((e) => e.tag === 273);
    if (!stripOffsetsEntry) throw new Error("unreachable");
    stripOffsetsEntry.values = options.strips.map(() => 0);

    const ifdSize = 2 + entries.length * 12 + 4;
    let cursor = 8 + ifdSize;
    for (const entry of entries) {
        const total = (entry.type === 3 ? 2 : 4) * entry.values.length;
        if (total > 4) {
            entry.externalOffset = cursor;
            cursor += total;
        }
    }
    let stripCursor = cursor;
    for (const strip of options.strips) {
        stripOffsetsEntry.values[options.strips.indexOf(strip)] = stripCursor;
        stripCursor += strip.length;
    }

    const bytes = new Uint8Array(cursor + options.strips.reduce((n, s) => n + s.length, 0));
    const view = new DataView(bytes.buffer);
    bytes[0] = little ? 0x49 : 0x4d;
    bytes[1] = little ? 0x49 : 0x4d;
    view.setUint16(2, 42, little);
    view.setUint32(4, 8, little);
    view.setUint16(8, entries.length, little);

    const writeValues = (at: number, entry: Entry) => {
        entry.values.forEach((value, i) => {
            if (entry.type === 3) view.setUint16(at + i * 2, value, little);
            else view.setUint32(at + i * 4, value, little);
        });
    };

    entries.forEach((entry, i) => {
        const at = 10 + i * 12;
        view.setUint16(at, entry.tag, little);
        view.setUint16(at + 2, entry.type, little);
        view.setUint32(at + 4, entry.values.length, little);
        if (entry.externalOffset !== undefined) {
            view.setUint32(at + 8, entry.externalOffset, little);
            writeValues(entry.externalOffset, entry);
        } else {
            writeValues(at + 8, entry);
        }
    });
    view.setUint32(10 + entries.length * 12, 0, little);
    for (const strip of options.strips) {
        const offset = stripOffsetsEntry.values[options.strips.indexOf(strip)];
        bytes.set(strip, offset);
    }
    return bytes;
}

function pngIdatInflated(png: Uint8Array): { width: number; height: number; bitDepth: number; colorType: number; raw: Uint8Array } {
    expect(Array.from(png.subarray(0, 8))).toEqual([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const view = new DataView(png.buffer, png.byteOffset, png.byteLength);
    let width = 0;
    let height = 0;
    let bitDepth = 0;
    let colorType = 0;
    const idat: Uint8Array[] = [];
    let offset = 8;
    while (offset < png.length) {
        const length = view.getUint32(offset);
        const type = String.fromCharCode(png[offset + 4], png[offset + 5], png[offset + 6], png[offset + 7]);
        const data = png.subarray(offset + 8, offset + 8 + length);
        if (type === "IHDR") {
            width = view.getUint32(offset + 8);
            height = view.getUint32(offset + 12);
            bitDepth = data[8];
            colorType = data[9];
        }
        if (type === "IDAT") idat.push(data);
        offset += 12 + length;
    }
    const joined = new Uint8Array(idat.reduce((n, b) => n + b.length, 0));
    let at = 0;
    for (const part of idat) {
        joined.set(part, at);
        at += part.length;
    }
    return { width, height, bitDepth, colorType, raw: new Uint8Array(inflateSync(joined)) };
}

describe("TIFF to PNG", () => {
    it("has the image catalog spec with a TIFF accept filter", () => {
        const spec = catalogSpec("tiff-to-png");
        expect(spec.op).toBe("image");
        expect(spec.accept).toContain(".tif");
        expect(spec.accept).toContain("image/tiff");
    });

    it("decodes an uncompressed 8-bit RGB TIFF and encodes a valid PNG", () => {
        const tiff = makeTiff({
            width: 2,
            height: 1,
            photometric: 2,
            samplesPerPixel: 3,
            strips: [Uint8Array.from([255, 0, 0, 0, 255, 0])],
        });
        expect(isTiff(tiff)).toBe(true);
        const decoded = decodeTiff(tiff);
        expect(decoded.width).toBe(2);
        expect(Array.from(decoded.rgba)).toEqual([255, 0, 0, 255, 0, 255, 0, 255]);

        const { png } = tiffToPngBytes(tiff);
        const parsed = pngIdatInflated(png);
        expect(parsed).toMatchObject({ width: 2, height: 1, bitDepth: 8, colorType: 6 });
        expect(Array.from(parsed.raw)).toEqual([0, 255, 0, 0, 255, 0, 255, 0, 255]);
        // IEND chunk with its well-known CRC.
        expect(Array.from(png.subarray(png.length - 12))).toEqual([0, 0, 0, 0, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
    });

    it("decodes a big-endian grayscale TIFF", () => {
        const tiff = makeTiff({ width: 2, height: 1, photometric: 1, little: false, strips: [Uint8Array.from([128, 255])] });
        const decoded = decodeTiff(tiff);
        expect(Array.from(decoded.rgba)).toEqual([128, 128, 128, 255, 255, 255, 255, 255]);
    });

    it("inverts WhiteIsZero 1-bit data", () => {
        // bits 01000000 -> white, black, white x6 under WhiteIsZero
        const tiff = makeTiff({
            width: 8,
            height: 1,
            photometric: 0,
            bitsPerSample: 1,
            strips: [Uint8Array.from([0b0100_0000])],
        });
        const decoded = decodeTiff(tiff);
        expect(decoded.rgba[0]).toBe(255);
        expect(decoded.rgba[4]).toBe(0);
        expect(decoded.rgba[8]).toBe(255);
        expect(decoded.rgba[3]).toBe(255);
    });

    it("preserves the alpha channel of RGBA TIFFs", () => {
        const tiff = makeTiff({
            width: 1,
            height: 1,
            photometric: 2,
            samplesPerPixel: 4,
            strips: [Uint8Array.from([10, 20, 30, 128])],
        });
        expect(Array.from(decodeTiff(tiff).rgba)).toEqual([10, 20, 30, 128]);
    });

    it("scales 16-bit samples to 8-bit", () => {
        const strip = new Uint8Array(6);
        const view = new DataView(strip.buffer);
        view.setUint16(0, 0xffff, true);
        view.setUint16(2, 0x8000, true);
        view.setUint16(4, 0x0000, true);
        const tiff = makeTiff({
            width: 1,
            height: 1,
            photometric: 2,
            samplesPerPixel: 3,
            bitsPerSample: 16,
            strips: [strip],
        });
        expect(Array.from(decodeTiff(tiff).rgba)).toEqual([255, 128, 0, 255]);
    });

    it("maps palette indices through the colour map", () => {
        const tiff = makeTiff({
            width: 2,
            height: 1,
            photometric: 3,
            bitsPerSample: 8,
            strips: [Uint8Array.from([0, 1])],
            // 8-bit palette colour map: 256 entries per channel.
            // Index 0 = red, index 1 = green, everything else black.
            colorMap: [
                65535, ...Array.from({ length: 255 }, () => 0),
                0, 65535, ...Array.from({ length: 254 }, () => 0),
                ...Array.from({ length: 256 }, () => 0),
            ],
        });
        expect(Array.from(decodeTiff(tiff).rgba)).toEqual([255, 0, 0, 255, 0, 255, 0, 255]);
    });

    it("decodes PackBits-compressed strips", () => {
        const tiff = makeTiff({
            width: 2,
            height: 1,
            photometric: 2,
            samplesPerPixel: 3,
            compression: 32773,
            strips: [Uint8Array.from([5, 255, 0, 0, 0, 255, 0])],
        });
        expect(Array.from(decodeTiff(tiff).rgba)).toEqual([255, 0, 0, 255, 0, 255, 0, 255]);
    });

    it("undoes horizontal predictor 2", () => {
        const tiff = makeTiff({
            width: 2,
            height: 1,
            photometric: 2,
            samplesPerPixel: 3,
            predictor: 2,
            // pixel2 stored as differences from pixel1
            strips: [Uint8Array.from([10, 20, 30, 5, 5, 5])],
        });
        expect(Array.from(decodeTiff(tiff).rgba)).toEqual([10, 20, 30, 255, 15, 25, 35, 255]);
    });

    it("reads rows across multiple strips", () => {
        const tiff = makeTiff({
            width: 1,
            height: 2,
            photometric: 1,
            rowsPerStrip: 1,
            strips: [Uint8Array.from([40]), Uint8Array.from([200])],
        });
        const decoded = decodeTiff(tiff);
        expect(Array.from(decoded.rgba)).toEqual([40, 40, 40, 255, 200, 200, 200, 255]);
    });

    it("converts through runCatalogTool and names the PNG after the TIFF", async () => {
        const tiff = makeTiff({
            width: 1,
            height: 1,
            photometric: 2,
            samplesPerPixel: 3,
            strips: [Uint8Array.from([1, 2, 3])],
        });
        const file = new File([tiff as BlobPart], "scan.tiff", { type: "image/tiff" });
        const result = await runCatalogTool("tiff-to-png", { files: [file], text: "", fields: {} });
        expect(result.files).toHaveLength(1);
        expect(result.files?.[0]).toMatchObject({ name: "scan.png", mime: "image/png" });
        expect(pngIdatInflated(result.files?.[0].bytes as Uint8Array).raw.length).toBe(5);
    });

    it("throws actionable errors for empty, non-TIFF and truncated input", async () => {
        expect(() => decodeTiff(new Uint8Array(0))).toThrow(/empty/);
        expect(() => decodeTiff(Uint8Array.from([0x89, 0x50, 0x4e, 0x47]))).toThrow(/not a TIFF/);
        const tiff = makeTiff({ width: 2, height: 1, photometric: 1, strips: [Uint8Array.from([1, 2])] });
        expect(() => decodeTiff(tiff.subarray(0, tiff.length - 1))).toThrow(/Could not read this TIFF/);
        await expect(runCatalogTool("tiff-to-png", { files: [], text: "", fields: {} })).rejects.toThrow("Add an image first.");
    });

    it("rejects unsupported compression, bit depths and photometrics instead of faking success", () => {
        const lzw = makeTiff({ width: 1, height: 1, photometric: 2, samplesPerPixel: 3, compression: 5, strips: [Uint8Array.from([0])] });
        expect(() => decodeTiff(lzw)).toThrow(/LZW/);
        const jpeg = makeTiff({ width: 1, height: 1, photometric: 2, samplesPerPixel: 3, compression: 7, strips: [Uint8Array.from([0])] });
        expect(() => decodeTiff(jpeg)).toThrow(/Compression 7/);
        const fourBit = makeTiff({ width: 1, height: 1, photometric: 1, bitsPerSample: 4, strips: [Uint8Array.from([0])] });
        expect(() => decodeTiff(fourBit)).toThrow(/4-bit/);
        const cmyk = makeTiff({ width: 1, height: 1, photometric: 5, samplesPerPixel: 4, strips: [Uint8Array.from([0, 0, 0, 0])] });
        expect(() => decodeTiff(cmyk)).toThrow(/Photometric/);
    });

    it("validates PNG encoding input and names output files", () => {
        expect(() => encodePng(new Uint8ClampedArray(3), 1, 1)).toThrow(/incomplete/);
        expect(pngNameForTiff("photo.tiff")).toBe("photo.png");
        expect(pngNameForTiff("a.b.TIF")).toBe("a.b.png");
        expect(pngNameForTiff("no-extension")).toBe("no-extension.png");
    });

    it("has a dedicated page component and tool-specific layout copy", () => {
        const component = join(process.cwd(), "components/tools/tiff-to-png.tsx");
        expect(existsSync(component)).toBe(true);
        const source = readFileSync(component, "utf8");
        expect(source).toContain("TiffToPngPage");
        expect(source).toContain("decodeTiff");
        expect(source).not.toContain("Coming Soon");
        const layout = readFileSync(join(process.cwd(), "app/tiff-to-png/layout.tsx"), "utf8");
        expect(layout).toContain("featureList");
        expect(layout).toContain("TIFF");
        expect(layout).toContain('path: "/tiff-to-png"');
    });
});
