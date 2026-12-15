import { describe, expect, it, vi } from "vitest";
import { PDFDocument } from "pdf-lib";
import { TOOLBOX_CATALOG } from "@/lib/constants/toolbox-catalog";
import { catalogSpec, mergedCatalogFields } from "@/lib/catalog-kind";
import { runCatalogTool } from "@/lib/catalog-ops";

const SAMPLE_IMAGE_FILE = (name: string, mime: string, dataURL: string) => {
    const blob = atob(dataURL.split(",")[1]);
    const buffer = new Uint8Array(blob.length);
    for (let i = 0; i < blob.length; i++) {
        buffer[i] = blob.charCodeAt(i);
    }
    return new File([buffer], name, { type: mime });
};

const SAMPLE_TEXT = [
    "Hello World",
    "hello world",
    "https://example.com/path?utm_source=x&q=1",
    "user@test.com",
    "#tag @you 42",
    "old line",
].join("\n");

const SAMPLE_JSON = JSON.stringify({ hello: "world", n: 1 }, null, 2);
const SAMPLE_CSV = "name,value\nalpha,1\nbeta,2\n";

function sampleFor(slug: string, spec: ReturnType<typeof catalogSpec>): { text: string; fields: Record<string, string> } {
    const fields = mergedCatalogFields(spec, {});
    if (slug.includes("find-and-replace")) {
        fields.a = "Hello";
        fields.b = "Hi";
    }
    if (slug.includes("jwt")) {
        return { text: "eyJhbGciOiJub25lIn0.eyJzdWIiOiIxIn0", fields };
    }
    if (slug.includes("utm-remover") || slug.includes("tracking-link")) {
        return { text: "https://example.com/?utm_source=x&q=1", fields };
    }
    if (slug.includes("json") && spec.op === "developer") {
        return { text: SAMPLE_JSON, fields };
    }
    if (slug.includes("csv") && spec.op === "data") {
        return { text: SAMPLE_CSV, fields };
    }
    if (slug.includes("query-string-builder") || slug.includes("utm-link")) {
        return { text: "utm_source=x\nutm_medium=web", fields };
    }
    return { text: SAMPLE_TEXT, fields };
}

describe("catalog tool behavior", () => {
    it("routes hashtag and open-graph tools to text, not hashing or file upload", () => {
        expect(catalogSpec("extract-hashtags").op).toBe("text");
        expect(catalogSpec("hashtag-formatter").op).toBe("text");
        expect(catalogSpec("hashtag-formatter").ui).toBe("text");
        expect(catalogSpec("open-graph-preview").ui).toBe("text");
        expect(catalogSpec("open-graph-preview").op).toBe("text");
        expect(catalogSpec("social-image-size-guide").ui).toBe("text");
        expect(catalogSpec("open-graph-image-maker").ui).toBe("files");
        expect(catalogSpec("hash-generator").op).toBe("security");
        expect(catalogSpec("find-and-replace").fields?.map((field) => field.id)).toEqual(["a", "b"]);
        expect(catalogSpec("bmi-calculator").fields?.[0].placeholder).toBe("70");
    });

    it("transforms named text and calc tools instead of echoing input", async () => {
        const reversed = await runCatalogTool("reverse-text", { files: [], text: "abc", fields: {} });
        expect(reversed.text).toBe("cba");

        const words = await runCatalogTool("word-counter", { files: [], text: "one two three", fields: {} });
        expect(words.text).toMatch(/words/i);

        const upper = await runCatalogTool("uppercase", { files: [], text: "Hello", fields: {} });
        expect(upper.text).toBe("HELLO");

        const replaced = await runCatalogTool("find-and-replace", {
            files: [],
            text: "Hello World",
            fields: { a: "Hello", b: "Hi" },
        });
        expect(replaced.text).toBe("Hi World");

        const tags = await runCatalogTool("extract-hashtags", { files: [], text: "go #web #utils", fields: {} });
        expect(tags.text).toMatch(/#web/);

        const bmi = await runCatalogTool("bmi-calculator", { files: [], text: "", fields: {} });
        expect(bmi.text).toMatch(/22\.9/);
        expect(bmi.text).not.toMatch(/Infinity|NaN/);

        const percent = await runCatalogTool("percentage-calculator", { files: [], text: "", fields: { a: "100", b: "10" } });
        expect(percent.text).toBe("10.0000");

        const uuid = await runCatalogTool("uuid-generator", { files: [], text: "", fields: {} });
        expect(uuid.text).toMatch(/^[0-9a-f-]{36}$/i);

        const rot = await runCatalogTool("rot13", { files: [], text: "Hello", fields: {} });
        expect(rot.text).toBe("Uryyb");

        const lorem = await runCatalogTool("lorem-ipsum-generator", { files: [], text: "", fields: {} });
        expect(lorem.text).toMatch(/Lorem ipsum/i);

        const mockCsv = await runCatalogTool("mock-csv-generator", { files: [], text: "", fields: {} });
        expect(mockCsv.text).toMatch(/col_1/);
    });

    it("git-command-reference returns git command explanations", async () => {
        const result = await runCatalogTool("git-command-reference", { files: [], text: "git clone", fields: {} });
        expect(result.text).toContain("clone");
        expect(result.text).toContain("git");

        const result2 = await runCatalogTool("git-command-reference", { files: [], text: "git status\ngit commit", fields: {} });
        expect(result2.text).toMatch(/status/);
        expect(result2.text).toMatch(/commit/);

        const result3 = await runCatalogTool("git-command-reference", { files: [], text: "", fields: {} });
        expect(result3.text).toContain("Enter a git command");
    });

    it("reads PDF page dimensions instead of echoing a generic inspector", async () => {
        const doc = await PDFDocument.create();
        doc.addPage([595.28, 841.89]);
        doc.addPage([612, 792]);
        const bytes = await doc.save();
        const result = await runCatalogTool("pdf-page-dimensions", {
            files: [new File([bytes as BlobPart], "mixed.pdf", { type: "application/pdf" })],
            text: "",
            fields: {},
        });
        expect(result.files).toBeUndefined();
        expect(result.text).toContain("mixed.pdf - 2 pages");
        expect(result.text).toContain("A4");
        expect(result.text).toContain("Letter");
        expect(result.text).toContain("210");
        expect(result.text).toContain("297");
        await expect(
            runCatalogTool("pdf-page-dimensions", { files: [], text: "", fields: {} }),
        ).rejects.toThrow(/file/i);
    });

    it("runs every text, calc, design, developer, business and security catalog tool", async () => {
        const failures: string[] = [];
        let ran = 0;
        for (const entry of TOOLBOX_CATALOG) {
            const spec = catalogSpec(entry.slug);
            if (spec.ui === "files") continue;
            if (spec.op === "image" || spec.op === "pdf") continue;
            const sample = sampleFor(entry.slug, spec);
            ran += 1;
            try {
                const result = await runCatalogTool(entry.slug, { files: [], ...sample });
                const text = result.text ?? "";
                if (result.files?.length) {
                    expect(result.files[0].bytes.byteLength).toBeGreaterThan(0);
                    continue;
                }
                if (!text.trim() && entry.slug !== "blank-character-copier") {
                    failures.push(`${entry.slug}: empty result`);
                    continue;
                }
                if (/\bNaN\b|Infinity/.test(text)) failures.push(`${entry.slug}: ${text.slice(0, 80)}`);
            } catch (error) {
                const message = error instanceof Error ? error.message : String(error);
                if (!message.trim()) failures.push(`${entry.slug}: empty error`);
            }
        }
        expect(ran).toBeGreaterThan(300);
        expect(failures, failures.slice(0, 20).join("\n")).toEqual([]);
    });

    it("image-combiner combines two images side-by-side", async () => {
        const left = SAMPLE_IMAGE_FILE("left.png", "image/png", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==");
        const right = SAMPLE_IMAGE_FILE("right.png", "image/png", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==");
        const drawImage = vi.fn();
        const mockCanvas = {
            width: 0,
            height: 0,
            getContext: () => ({ drawImage, globalAlpha: 1 }),
            toBlob: (cb: (blob: Blob | null) => void, mime?: string) => {
                cb(new Blob([new Uint8Array([137, 80, 78, 71])], { type: mime || "image/png" }));
            },
        };
        vi.stubGlobal("createImageBitmap", vi.fn(async () => ({ width: 10, height: 20 })));
        vi.stubGlobal("document", { createElement: () => mockCanvas });
        try {
            const result = await runCatalogTool("image-combiner", { files: [left, right], text: "", fields: {} });
            expect(mockCanvas.width).toBe(20);
            expect(mockCanvas.height).toBe(20);
            expect(drawImage).toHaveBeenCalledTimes(2);
            expect(result.files).toBeDefined();
            expect(result.files![0].bytes.byteLength).toBeGreaterThan(0);
            expect(result.files![0].mime).toBe("image/png");
            expect(result.files![0].name).toBe("left-right-combined.png");
        } finally {
            vi.unstubAllGlobals();
        }
    });

    it("image-combiner stacks and overlays using the mode field", async () => {
        const png = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
        const files = [SAMPLE_IMAGE_FILE("a.png", "image/png", png), SAMPLE_IMAGE_FILE("b.png", "image/png", png)];
        const close = vi.fn();
        const alphas: number[] = [];
        const ctx = { globalAlpha: 1, drawImage: vi.fn(() => alphas.push(ctx.globalAlpha)) };
        const mockCanvas = {
            width: 0,
            height: 0,
            getContext: () => ctx,
            toBlob: (cb: (blob: Blob | null) => void) => cb(new Blob([new Uint8Array([1])], { type: "image/png" })),
        };
        vi.stubGlobal("createImageBitmap", vi.fn(async () => ({ width: 10, height: 20, close })));
        vi.stubGlobal("document", { createElement: () => mockCanvas });
        try {
            await runCatalogTool("image-combiner", { files, text: "", fields: { mode: "stacked", gap: "4" } });
            expect([mockCanvas.width, mockCanvas.height]).toEqual([10, 44]);
            await runCatalogTool("image-combiner", { files, text: "", fields: { mode: "overlay", opacity: "40" } });
            expect([mockCanvas.width, mockCanvas.height]).toEqual([10, 20]);
            expect(alphas.slice(-2)).toEqual([1, 0.4]);
            expect(close).toHaveBeenCalledTimes(4);
        } finally {
            vi.unstubAllGlobals();
        }
    });

    it("image-combiner rejects more than two images and bad options", async () => {
        const png = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
        const file = (name: string) => SAMPLE_IMAGE_FILE(name, "image/png", png);
        await expect(
            runCatalogTool("image-combiner", { files: [file("a.png"), file("b.png"), file("c.png")], text: "", fields: {} }),
        ).rejects.toThrow("exactly two images");
        await expect(
            runCatalogTool("image-combiner", { files: [file("a.png"), file("b.png")], text: "", fields: { mode: "diagonal" } }),
        ).rejects.toThrow("Mode must be");
    });

    it("image-combiner requires two images", async () => {
        const left = SAMPLE_IMAGE_FILE("left.png", "image/png", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==");
        await expect(
            runCatalogTool("image-combiner", { files: [left], text: "", fields: {} })
        ).rejects.toThrow("Add two images.");

        await expect(
            runCatalogTool("image-combiner", { files: [], text: "", fields: {} })
        ).rejects.toThrow("Add two images.");
    });

    it("image-combiner spec has multiple true and correct fields", () => {
        const spec = catalogSpec("image-combiner");
        expect(spec.multiple).toBe(true);
        expect(spec.ui).toBe("files");
        expect(spec.op).toBe("image");
        expect(spec.accept).toBe("image/*");
        expect(spec.fields).toBeDefined();
        expect(spec.fields!.map((f) => f.id)).toContain("mode");
    });
});
