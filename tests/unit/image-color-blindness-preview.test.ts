import { describe, expect, it } from "vitest";
import { catalogSpec } from "@/lib/catalog/kind";
import { runCatalogTool } from "@/lib/catalog/ops";

function sampleImageFile(): File {
    const buffer = new Uint8Array(4);
    buffer[0] = 255; buffer[1] = 0; buffer[2] = 0; buffer[3] = 255;
    return new File([buffer.buffer], "test.png", { type: "image/png" });
}

describe("image color blindness preview", () => {
    it("catalog spec has correct ui, op, accept and multiple", () => {
        const spec = catalogSpec("image-color-blindness-preview");
        expect(spec.ui).toBe("form");
        expect(spec.op).toBe("image");
        expect(spec.accept).toBe("image/*");
        expect(spec.multiple).toBe(false);
        expect(spec.fields).toBeDefined();
        expect(spec.fields![0].id).toBe("mode");
        expect(spec.fields![0].type).toBe("select");
        expect(spec.fields![0].options).toEqual(["deuteranopia", "protanopia", "tritanopia"]);
    });

    it("runs with valid image and deuteranopia mode", async () => {
        const result = await runCatalogTool("image-color-blindness-preview", {
            files: [sampleImageFile()],
            fields: { mode: "deuteranopia" },
            text: "",
        });
        expect(result.files).toBeDefined();
        expect(result.files![0].bytes.byteLength).toBeGreaterThan(0);
        expect(result.files![0].mime).toBe("image/png");
    });

    it("runs with valid image and protanopia mode", async () => {
        const result = await runCatalogTool("image-color-blindness-preview", {
            files: [sampleImageFile()],
            fields: { mode: "protanopia" },
            text: "",
        });
        expect(result.files).toBeDefined();
        expect(result.files![0].bytes.byteLength).toBeGreaterThan(0);
        expect(result.files![0].mime).toBe("image/png");
    });

    it("runs with valid image and tritanopia mode", async () => {
        const result = await runCatalogTool("image-color-blindness-preview", {
            files: [sampleImageFile()],
            fields: { mode: "tritanopia" },
            text: "",
        });
        expect(result.files).toBeDefined();
        expect(result.files![0].bytes.byteLength).toBeGreaterThan(0);
        expect(result.files![0].mime).toBe("image/png");
    });

    it("throws error when no file added", async () => {
        await expect(
            runCatalogTool("image-color-blindness-preview", {
                files: [],
                fields: { mode: "deuteranopia" },
                text: "",
            })
        ).rejects.toThrow("Add an image first.");
    });

    it("runs with no mode selected (defaults to deuteranopia)", async () => {
        const result = await runCatalogTool("image-color-blindness-preview", {
            files: [sampleImageFile()],
            fields: {},
            text: "",
        });
        expect(result.files).toBeDefined();
        expect(result.files![0].bytes.byteLength).toBeGreaterThan(0);
        expect(result.files![0].mime).toBe("image/png");
    });
});
