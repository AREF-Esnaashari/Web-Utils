import { afterEach, describe, expect, it, vi } from "vitest";
import { catalogSpec } from "@/lib/catalog-kind";
import { runCatalogTool } from "@/lib/catalog-ops";
import {
    autoSpriteColumns,
    computeSpriteSheetLayout,
    spriteSheetOptionsFromFields,
} from "@/lib/sprite-sheet";

describe("sprite sheet layout", () => {
    it("lays out a single image at its own size plus default padding and margin", () => {
        const layout = computeSpriteSheetLayout([{ width: 16, height: 8 }]);
        expect(layout).toMatchObject({ columns: 1, rows: 1, cellWidth: 24, cellHeight: 16, width: 32, height: 24 });
        expect(layout.placements).toEqual([{ x: 8, y: 8, width: 16, height: 8 }]);
    });

    it("uses the largest image size for every cell and an automatic roughly-square grid", () => {
        const layout = computeSpriteSheetLayout([
            { width: 10, height: 10 },
            { width: 30, height: 20 },
            { width: 5, height: 40 },
            { width: 12, height: 12 },
            { width: 12, height: 12 },
        ]);
        expect(autoSpriteColumns(5)).toBe(3);
        expect(layout).toMatchObject({ columns: 3, rows: 2, cellWidth: 38, cellHeight: 48 });
        expect(layout.width).toBe(3 * 38 + 8);
        expect(layout.height).toBe(2 * 48 + 8);
        expect(layout.placements[0]).toEqual({ x: 8, y: 8, width: 30, height: 40 });
        expect(layout.placements[3]).toEqual({ x: 8, y: 56, width: 30, height: 40 });
        expect(layout.placements[4]).toEqual({ x: 46, y: 56, width: 30, height: 40 });
    });

    it("honours fixed columns, padding and margin", () => {
        const layout = computeSpriteSheetLayout(
            [
                { width: 10, height: 10 },
                { width: 10, height: 10 },
                { width: 10, height: 10 },
            ],
            { columns: 1, padding: 0, margin: 2 },
        );
        expect(layout).toMatchObject({ columns: 1, rows: 3, width: 14, height: 34 });
        expect(layout.placements.map((placement) => placement.y)).toEqual([2, 12, 22]);
    });

    it("caps fixed columns at the number of images", () => {
        const layout = computeSpriteSheetLayout([{ width: 4, height: 4 }], { columns: 9 });
        expect(layout.columns).toBe(1);
    });

    it("rejects empty, unreadable and badly configured sheets", () => {
        expect(() => computeSpriteSheetLayout([])).toThrow("Add an image first.");
        expect(() => computeSpriteSheetLayout([{ width: 0, height: 10 }])).toThrow("Could not read an image.");
        expect(() => computeSpriteSheetLayout([{ width: Number.NaN, height: 10 }])).toThrow("Could not read an image.");
        expect(() => computeSpriteSheetLayout([{ width: 10, height: 10 }], { padding: -1 })).toThrow("Padding");
        expect(() => computeSpriteSheetLayout([{ width: 10, height: 10 }], { columns: 1.5 })).toThrow("Columns");
        expect(() => autoSpriteColumns(0)).toThrow("Add an image first.");
    });

    it("parses layout fields with automatic columns and defaults", () => {
        expect(spriteSheetOptionsFromFields({})).toEqual({ columns: 0, padding: 4, margin: 4 });
        expect(spriteSheetOptionsFromFields({ columns: "", padding: "", margin: "" })).toEqual({
            columns: 0,
            padding: 4,
            margin: 4,
        });
        expect(spriteSheetOptionsFromFields({ columns: "2", padding: "0", margin: "10" })).toEqual({
            columns: 2,
            padding: 0,
            margin: 10,
        });
        expect(() => spriteSheetOptionsFromFields({ columns: "-1" })).toThrow("Columns");
        expect(() => spriteSheetOptionsFromFields({ padding: "lots" })).toThrow("Padding must be a number.");
        expect(() => spriteSheetOptionsFromFields({ margin: "1.5" })).toThrow("Margin");
    });
});

interface FakeCanvas {
    width: number;
    height: number;
    ctx: {
        fillStyle: string;
        fillRect: ReturnType<typeof vi.fn>;
        drawImage: ReturnType<typeof vi.fn>;
    };
    canvas: unknown;
}

function stubSpriteDom(sizes: { width: number; height: number }[], failLoad = false) {
    let imageIndex = 0;
    const canvases: FakeCanvas[] = [];
    vi.stubGlobal("document", {
        createElement: (tag: string) => {
            if (tag === "img") {
                const size = sizes[imageIndex] ?? sizes[sizes.length - 1];
                imageIndex += 1;
                const img = {
                    width: size.width,
                    height: size.height,
                    onload: null as (() => void) | null,
                    onerror: null as (() => void) | null,
                    set src(_value: string) {
                        queueMicrotask(() => {
                            if (failLoad) img.onerror?.();
                            else img.onload?.();
                        });
                    },
                };
                return img;
            }
            const ctx = { fillStyle: "", fillRect: vi.fn(), drawImage: vi.fn() };
            const canvas = {
                width: 0,
                height: 0,
                getContext: () => ctx,
                toBlob: (callback: (blob: Blob | null) => void) => callback(new Blob(["fake-png"], { type: "image/png" })),
            };
            canvases.push({ width: 0, height: 0, ctx, canvas });
            return canvas;
        },
    });
    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:fake");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => undefined);
    return { canvases };
}

describe("sprite sheet generator catalog tool", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it("has an image catalog spec that accepts multiple images", () => {
        const spec = catalogSpec("sprite-sheet-generator");
        expect(spec.op).toBe("image");
        expect(spec.ui).toBe("files");
        expect(spec.accept).toBe("image/*");
        expect(spec.multiple).toBe(true);
    });

    it("asks for an image when no files are given", async () => {
        await expect(
            runCatalogTool("sprite-sheet-generator", { files: [], text: "", fields: {} }),
        ).rejects.toThrow("Add an image first.");
    });

    it("reports unreadable images with an actionable error", async () => {
        stubSpriteDom([{ width: 10, height: 10 }], true);
        const file = new File(["not-an-image"], "broken.png", { type: "image/png" });
        await expect(
            runCatalogTool("sprite-sheet-generator", { files: [file], text: "", fields: {} }),
        ).rejects.toThrow("Could not read an image. Try PNG, JPEG or WebP files.");
    });

    it("draws every image into the computed grid and returns a PNG sheet", async () => {
        const { canvases } = stubSpriteDom([
            { width: 10, height: 10 },
            { width: 30, height: 20 },
        ]);
        const files = [
            new File(["a"], "a.png", { type: "image/png" }),
            new File(["b"], "b.png", { type: "image/png" }),
        ];
        const result = await runCatalogTool("sprite-sheet-generator", { files, text: "", fields: {} });

        expect(result.files).toHaveLength(1);
        expect(result.files?.[0].name).toBe("sprite-sheet-generator.png");
        expect(result.files?.[0].mime).toBe("image/png");
        expect(result.files?.[0].bytes.length).toBeGreaterThan(0);

        const canvas = canvases[0].canvas as FakeCanvas["canvas"] & { width: number; height: number };
        expect({ width: canvas.width, height: canvas.height }).toEqual({ width: 84, height: 36 });
        expect(canvases[0].ctx.drawImage).toHaveBeenCalledTimes(2);
        expect(canvases[0].ctx.drawImage.mock.calls[0].slice(1)).toEqual([8, 8, 30, 20]);
        expect(canvases[0].ctx.drawImage.mock.calls[1].slice(1)).toEqual([46, 8, 30, 20]);
    });

    it("honours columns, padding and margin fields", async () => {
        const { canvases } = stubSpriteDom([
            { width: 10, height: 10 },
            { width: 10, height: 10 },
        ]);
        const files = [
            new File(["a"], "a.png", { type: "image/png" }),
            new File(["b"], "b.png", { type: "image/png" }),
        ];
        await runCatalogTool("sprite-sheet-generator", {
            files,
            text: "",
            fields: { columns: "1", padding: "0", margin: "0" },
        });

        const canvas = canvases[0].canvas as FakeCanvas["canvas"] & { width: number; height: number };
        expect({ width: canvas.width, height: canvas.height }).toEqual({ width: 10, height: 20 });
        expect(canvases[0].ctx.drawImage.mock.calls.map((call) => call.slice(1))).toEqual([
            [0, 0, 10, 10],
            [0, 10, 10, 10],
        ]);
    });
});
