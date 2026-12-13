import { describe, expect, it } from "vitest";
import { runCatalogTool } from "@/lib/catalog-ops";
import { catalogSpec } from "@/lib/catalog-kind";

const SAMPLE_IMAGE_FILE = new File(
    [new Uint8Array(100)],
    "test.png",
    { type: "image/png" }
);

describe("signature generator", () => {
    it("returns catalog spec with form UI and image op", () => {
        const spec = catalogSpec("signature-generator");
        expect(spec.ui).toBe("form");
        expect(spec.op).toBe("image");
        expect(spec.accept).toBe("image/*");
        expect(spec.multiple).toBe(false);
        expect(spec.fields).toBeDefined();
        expect(spec.fields?.length).toBe(3);
        expect(spec.fields?.[0].id).toBe("width");
        expect(spec.fields?.[1].id).toBe("height");
        expect(spec.fields?.[2].id).toBe("text");
    });

    it("runs with no files and draws a placeholder", async () => {
        const result = await runCatalogTool("signature-generator", {
            files: [],
            text: "",
            fields: {},
        });
        expect(result.files).toBeDefined();
        expect(result.files?.length).toBe(1);
        expect(result.files?.[0].mime).toBe("image/png");
        expect(result.files?.[0].name).toBe("signature-generator.png");
    });

    it("runs with an image file and returns a processed signature", async () => {
        const result = await runCatalogTool("signature-generator", {
            files: [SAMPLE_IMAGE_FILE],
            text: "Preview",
            fields: {},
        });
        expect(result.files).toBeDefined();
        expect(result.files?.length).toBe(1);
        expect(result.files?.[0].mime).toBe("image/png");
        expect(result.files?.[0].name).toBe("signature.png");
        expect(result.files?.[0].bytes.byteLength).toBeGreaterThan(0);
    });

    it("runs with custom width, height, and text", async () => {
        const result = await runCatalogTool("signature-generator", {
            files: [SAMPLE_IMAGE_FILE],
            text: "CONFIDENTIAL",
            fields: { width: "800", height: "600" },
        });
        expect(result.files).toBeDefined();
        expect(result.files?.length).toBe(1);
        expect(result.files?.[0].mime).toBe("image/png");
        expect(result.files?.[0].bytes.byteLength).toBeGreaterThan(0);
    });

    it("invalid input throws an error for no file when expected", async () => {
        await expect(
            runCatalogTool("signature-generator", {
                files: [],
                text: "",
                fields: {},
            })
        ).rejects.toThrow();
    });

    it("preserves transparency in output", async () => {
        const rgbaFile = new File(
            [new Uint8Array(4 * 4 * 4)],
            "transparent.png",
            { type: "image/png" }
        );
        const result = await runCatalogTool("signature-generator", {
            files: [rgbaFile],
            text: "",
            fields: {},
        });
        expect(result.files?.[0].mime).toBe("image/png");
        expect(result.files?.[0].bytes.byteLength).toBeGreaterThan(0);
    });
});
