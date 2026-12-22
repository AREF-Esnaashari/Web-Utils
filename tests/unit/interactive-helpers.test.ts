import { PDFDocument } from "pdf-lib";
import { describe, expect, it } from "vitest";
import { readImageMetadata } from "@/lib/image/exif";
import { buildExif, editExif, replaceExif } from "@/lib/image/exif-write";
import { detectPitch, fingerprintBits, ganttSvg, linkInBio, nearestString, noteFor, parseGantt, typingScore, wordFrequencies } from "@/lib/interactive-helpers";
import { LABEL_TEMPLATES, labelSheetPdf, parseLabels } from "@/lib/pdf/labels";
import { placeholderSvg, placeholderImage } from "@/lib/graphics/cards";

describe("pitch", () => {
    it("detects a tone's frequency and note", () => {
        const sr = 44100;
        const buf = Float32Array.from({ length: 4096 }, (_, i) => 0.5 * Math.sin((2 * Math.PI * 110 * i) / sr));
        const hz = detectPitch(buf, sr)!;
        expect(Math.abs(hz - 110)).toBeLessThan(0.5);
        expect(detectPitch(new Float32Array(4096), sr)).toBeNull();
        expect(noteFor(440)).toMatchObject({ name: "A", octave: 4, cents: 0 });
        expect(noteFor(261.63)).toMatchObject({ name: "C", octave: 4 });
        expect(nearestString(108, "standard")).toMatchObject({ note: "A2", cents: -32 });
    });
});

describe("typing, words and fingerprints", () => {
    it("scores typing", () => {
        expect(typingScore("hello world", "hello world", 60)).toEqual({ wpm: 2, rawWpm: 2, accuracy: 100, errors: 0 });
        expect(typingScore("abcd", "abxd", 60).accuracy).toBe(75);
    });
    it("counts words without stop words", () => {
        expect(wordFrequencies("The cat and the cat's hat. Cats, CAT! 42 the", { min: 3 })).toEqual([["cat", 3], ["cats", 1], ["hat", 1]]);
        expect(wordFrequencies("cat dog", { extraStop: ["dog"] })).toEqual([["cat", 1]]);
    });
    it("estimates entropy", () => {
        expect(fingerprintBits([{ values: 2 }, { values: 8 }])).toBe(4);
    });
});

describe("gantt and link in bio", () => {
    it("parses tasks and draws SVG", () => {
        const tasks = parseGantt("Design, 2025-01-06, 5, A\n# note\nBuild, 2025-01-13, 2025-01-20");
        expect(tasks.map((t) => [t.name, t.start.toISOString().slice(0, 10), t.end.toISOString().slice(0, 10)])).toEqual([["Design", "2025-01-06", "2025-01-11"], ["Build", "2025-01-13", "2025-01-20"]]);
        expect(ganttSvg(tasks, "Plan")).toMatch(/^<svg[\s\S]*>Plan<[\s\S]*Design[\s\S]*<\/svg>$/);
        expect(() => parseGantt("Bad, 2025-13-40, 3")).toThrow(/not a date/);
        expect(() => parseGantt("Bad, 2025-01-02, 2025-01-01")).toThrow(/later/);
    });
    it("builds a link page", () => {
        const html = linkInBio({ name: "Ann <Lee>", links: "Shop | https://x.io\nmailto:a@b.c" });
        expect(html).toContain("<title>Ann &lt;Lee&gt;</title>");
        expect(html).toContain('<a href="https://x.io" rel="noopener">Shop</a>');
        expect(html).toContain('<a href="mailto:a@b.c" rel="noopener">mailto:a@b.c</a>');
        expect(() => linkInBio({ links: "Bad | javascript:alert(1)" })).toThrow();
        expect(() => linkInBio({ links: "" })).toThrow();
    });
});

describe("labels", () => {
    it("parses repeats and lays out sheets", async () => {
        expect(parseLabels("A\nB\n\nC\nx3")).toEqual([["A", "B"], ["C"], ["C"], ["C"]]);
        expect(() => parseLabels("  \n ")).toThrow();
        const r = await labelSheetPdf("Jane\n1 Main St\nx31", "5160", { skip: 2 });
        expect([r.labels, r.pages]).toEqual([31, 2]);
        const doc = await PDFDocument.load(r.bytes);
        expect(doc.getPage(0).getSize()).toEqual({ width: 612, height: 792 });
        const t = LABEL_TEMPLATES.L7160;
        expect(t.left * 2 + t.pitchX * (t.cols - 1) + t.w).toBeCloseTo(t.page[0], 0);
    });
});

describe("exif writing", () => {
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0xff, 0xda, 0, 2, 0xff, 0xd9]);
    it("writes and reads back fields", () => {
        const out = replaceExif(jpeg, buildExif({ Artist: "Ann", Copyright: "© 2025 Ann", DateTimeOriginal: "2025:01:02 03:04:05", Orientation: 6 }));
        expect(readImageMetadata(out)).toEqual({ Artist: "Ann", Copyright: "? 2025 Ann", DateTimeOriginal: "2025:01:02 03:04:05", Orientation: 6 });
        expect(Array.from(out.subarray(0, 4))).toEqual([0xff, 0xd8, 0xff, 0xe0]);
        expect(readImageMetadata(replaceExif(out, null))).toEqual({});
    });
    it("edits keeping or replacing other fields", async () => {
        const start = replaceExif(jpeg, buildExif({ Make: "Cam", Artist: "Old" }));
        const kept = await editExif([{ name: "p.jpg", bytes: start }], { Artist: "New", DateTimeOriginal: "2024-05-31 14:20" });
        expect(readImageMetadata(kept.files[0].bytes)).toMatchObject({ Make: "Cam", Artist: "New", DateTimeOriginal: "2024:05:31 14:20:00" });
        const replaced = await editExif([{ name: "p.jpg", bytes: start }], { mode: "replace", Copyright: "Me" });
        expect(readImageMetadata(replaced.files[0].bytes)).toEqual({ Copyright: "Me" });
        await expect(editExif([{ name: "a.png", bytes: new Uint8Array([1]) }], {})).rejects.toThrow(/JPG/);
    });
});

describe("generator designs", () => {
    it("sizes and exports placeholders", () => {
        expect(placeholderImage.size({ width: "300", height: "100" })).toEqual([300, 100]);
        expect(placeholderSvg({ width: "300", height: "100", label: "A&B" })).toContain(">A&amp;B</text>");
    });
});
