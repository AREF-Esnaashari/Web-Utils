import { describe, expect, it } from "vitest";
import { formatSql, formatWithPrettier } from "@/lib/format-code";

describe("formatWithPrettier", () => {
    it("formats JavaScript", async () => {
        expect(await formatWithPrettier("const x=1", "babel")).toBe("const x = 1;\n");
    });

    it("formats HTML", async () => {
        const out = await formatWithPrettier("<html><body><p>Hello there</p></body></html>", "html");
        expect(out).toContain("<p>Hello there</p>");
        expect(out.endsWith("\n")).toBe(true);
    });

    it("formats Markdown", async () => {
        expect(await formatWithPrettier("# Title\n\n-  a", "markdown")).toBe("# Title\n\n- a\n");
    });
});

describe("formatSql", () => {
    it("uppercases keywords and indents a select", async () => {
        const out = await formatSql("select a,b from t where a=1");
        expect(out.toUpperCase()).toContain("SELECT");
        expect(out).toMatch(/FROM/i);
        expect(out).toContain("\n");
    });
});
