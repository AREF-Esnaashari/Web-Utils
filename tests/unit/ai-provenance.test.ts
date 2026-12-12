import { describe, expect, it } from "vitest";
import { detectFormat, inspectImage } from "@/lib/ai-provenance";

const enc = new TextEncoder();
const latin = (s: string) => Uint8Array.from(s, (c) => c.charCodeAt(0));
const concat = (...parts: Uint8Array[]) => {
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let o = 0;
    for (const p of parts) {
        out.set(p, o);
        o += p.length;
    }
    return out;
};
const be32 = (n: number) => new Uint8Array([(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]);
const le32 = (n: number) => new Uint8Array([n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255]);

// The CRC isn't checked by the inspector, so zeros are fine in fixtures.
const pngChunk = (type: string, data: Uint8Array) => concat(be32(data.length), latin(type), data, new Uint8Array(4));
const PNG_SIG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const png = (...chunks: Uint8Array[]) => concat(PNG_SIG, pngChunk("IHDR", new Uint8Array(13)), ...chunks, pngChunk("IEND", new Uint8Array()));
const tEXt = (key: string, value: string) => pngChunk("tEXt", latin(`${key}\0${value}`));
const iTXt = (key: string, value: string) => pngChunk("iTXt", concat(latin(`${key}\0\0\0\0\0`), enc.encode(value)));

const jpegSegment = (marker: number, data: Uint8Array) => concat(new Uint8Array([0xff, marker, ((data.length + 2) >> 8) & 255, (data.length + 2) & 255]), data);
const jpeg = (...segments: Uint8Array[]) => concat(new Uint8Array([0xff, 0xd8]), ...segments, new Uint8Array([0xff, 0xda, 0, 2, 0xff, 0xd9]));

const xmp = (inner: string) =>
    `<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF><rdf:Description ${inner}/></rdf:RDF></x:xmpmeta>`;

describe("detectFormat", () => {
    it("recognises PNG, JPEG and WebP signatures", () => {
        expect(detectFormat(png())).toBe("png");
        expect(detectFormat(jpeg())).toBe("jpeg");
        expect(detectFormat(concat(latin("RIFF"), le32(4), latin("WEBP")))).toBe("webp");
        expect(detectFormat(latin("GIF89a"))).toBe("unknown");
    });
});

describe("inspectImage", () => {
    it("reports no markers for a bare PNG", async () => {
        const r = await inspectImage(png());
        expect(r.verdict).toBe("no-markers");
        expect(r.findings).toEqual([]);
    });

    it("finds Stable Diffusion parameters in a PNG tEXt chunk", async () => {
        const r = await inspectImage(png(tEXt("parameters", "a cat\nSteps: 20, Sampler: Euler a, CFG scale: 7")));
        expect(r.verdict).toBe("ai-marked");
        expect(r.findings[0]).toMatchObject({ label: "Stable Diffusion generation parameters", strength: "strong" });
    });

    it("finds a ComfyUI workflow in a PNG text chunk", async () => {
        const r = await inspectImage(png(tEXt("workflow", '{"nodes":[]}')));
        expect(r.findings.map((f) => f.label)).toContain("ComfyUI workflow / prompt");
    });

    it("reads the IPTC digital source type from PNG iTXt XMP", async () => {
        const r = await inspectImage(
            png(iTXt("XML:com.adobe.xmp", xmp('Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"'))),
        );
        expect(r.verdict).toBe("ai-marked");
        expect(r.findings[0].label).toBe("Created by a generative AI model");
        expect(r.metadata[0].source).toBe("XMP");
    });

    it("reads XMP from a JPEG APP1 segment and names the generator", async () => {
        const data = concat(
            latin("http://ns.adobe.com/xap/1.0/\0"),
            enc.encode(xmp('xmp:CreatorTool="Adobe Firefly" Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/compositeWithTrainedAlgorithmicMedia"')),
        );
        const r = await inspectImage(jpeg(jpegSegment(0xe1, data)));
        const labels = r.findings.map((f) => f.label);
        expect(labels).toContain("Edited or composited with generative AI");
        expect(labels).toContain("Generator: Adobe Firefly");
    });

    it("detects a C2PA manifest in a JPEG APP11 segment", async () => {
        const jumbf = latin("JP\0\0jumbc2pa\0claim_generator OpenAI-API c2pa.actions digitalsourcetype/trainedAlgorithmicMedia ");
        const r = await inspectImage(jpeg(jpegSegment(0xeb, jumbf)));
        expect(r.hasC2pa).toBe(true);
        expect(r.verdict).toBe("ai-marked");
        expect(r.findings.map((f) => f.label)).toEqual(
            expect.arrayContaining(["Signed provenance manifest present", "Created by a generative AI model", "Generator: OpenAI"]),
        );
    });

    it("treats a C2PA manifest without AI claims as possibly AI, not AI-marked", async () => {
        const r = await inspectImage(png(pngChunk("caBX", latin("jumbc2pa claim_generator Camera/1.0"))));
        expect(r.hasC2pa).toBe(true);
        expect(r.verdict).toBe("possibly-ai");
    });

    it("reads XMP and C2PA chunks from WebP", async () => {
        const body = enc.encode(xmp('Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"'));
        const chunk = concat(latin("XMP "), le32(body.length), body, body.length & 1 ? new Uint8Array(1) : new Uint8Array());
        const webp = concat(latin("RIFF"), le32(4 + chunk.length), latin("WEBP"), chunk);
        const r = await inspectImage(webp);
        expect(r.format).toBe("webp");
        expect(r.verdict).toBe("ai-marked");
    });

    it("does not crash on truncated files", async () => {
        const full = png(tEXt("parameters", "Steps: 20"));
        await expect(inspectImage(full.subarray(0, 30))).resolves.toBeTruthy();
        await expect(inspectImage(jpeg().subarray(0, 5))).resolves.toBeTruthy();
    });
});
