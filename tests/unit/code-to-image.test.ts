import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import { runCatalogTool } from "@/lib/catalog-ops";
import {
    CODE_LANGUAGES,
    DEFAULT_CODE_SAMPLE,
    MAX_CODE_LENGTH,
    MAX_CODE_LINES,
    buildCodeImageFilename,
    computeCodeImageLayout,
    detectCodeLanguage,
    getCodeTheme,
    parseCodeToImageOptionsFromFields,
    parseHighlightLines,
    validateCodeInput,
    validateCodeToImageOptions,
} from "@/lib/code-to-image";
import { renderSyntaxHighlightedSvg, tokenizeCodeWithPrism } from "@/lib/code-to-image-prism";

describe("code-to-image validation & parsing", () => {
    it("normalizes line endings and validates size/line limits", () => {
        expect(validateCodeInput("const a = 1;\r\nconst b = 2;\r")).toBe("const a = 1;\nconst b = 2;\n");
        expect(() => validateCodeInput("")).toThrow(/Enter or paste some code/);
        expect(() => validateCodeInput("   \n\t  ")).toThrow(/Enter or paste some code/);
        expect(() => validateCodeInput("a".repeat(MAX_CODE_LENGTH + 1))).toThrow(/character limit/);
        expect(() => validateCodeInput(Array(MAX_CODE_LINES + 1).fill("x").join("\n"))).toThrow(/500 lines/);
    });

    it("parses highlight line expressions and rejects malformed ranges", () => {
        expect([...parseHighlightLines("")]).toEqual([]);
        expect([...parseHighlightLines("2, 4-6, 9")]).toEqual([2, 4, 5, 6, 9]);
        expect(() => parseHighlightLines("0")).toThrow(/1 or higher/);
        expect(() => parseHighlightLines("6-2")).toThrow(/reversed/);
        expect(() => parseHighlightLines("2, ")).toThrow(/empty entry/);
        expect(() => parseHighlightLines("abc")).toThrow(/Invalid highlight expression/);
    });

    it("validates option boundaries and defaults", () => {
        const valid = validateCodeToImageOptions({ fontSize: 18, padding: 32, borderRadius: 16, startLine: 10 });
        expect(valid.fontSize).toBe(18);
        expect(valid.startLine).toBe(10);

        expect(() => validateCodeToImageOptions({ fontSize: 8 })).toThrow(/Font size/);
        expect(() => validateCodeToImageOptions({ fontSize: 40 })).toThrow(/Font size/);
        expect(() => validateCodeToImageOptions({ padding: -1 })).toThrow(/Padding/);
        expect(() => validateCodeToImageOptions({ padding: 120 })).toThrow(/Padding/);
        expect(() => validateCodeToImageOptions({ borderRadius: 30 })).toThrow(/Border radius/);
        expect(() => validateCodeToImageOptions({ startLine: 0 })).toThrow(/Start line/);
        expect(() => validateCodeToImageOptions({ themeId: "unknown" })).toThrow(/Unsupported theme/);
        expect(() => validateCodeToImageOptions({ backgroundId: "unknown" })).toThrow(/Unsupported background/);
        expect(() => validateCodeToImageOptions({ languageId: "unknown" })).toThrow(/Unsupported language/);
        expect(() => validateCodeToImageOptions({ format: "bmp" as never })).toThrow(/Unsupported export format/);
        expect(() => validateCodeToImageOptions({ scale: 4 as never })).toThrow(/Unsupported scale/);
        expect(() => validateCodeToImageOptions({ fileName: "a".repeat(81) })).toThrow(/80 characters/);
    });

    it("detects common languages accurately", () => {
        expect(detectCodeLanguage(DEFAULT_CODE_SAMPLE)).toBe("typescript");
        expect(detectCodeLanguage("def greet(name):\n    print(name)")).toBe("python");
        expect(detectCodeLanguage('fn main() {\n    println!("hello");\n}')).toBe("rust");
        expect(detectCodeLanguage("package main\nfunc main() {}")).toBe("go");
        expect(detectCodeLanguage("SELECT id, name FROM users WHERE active = 1;")).toBe("sql");
        expect(detectCodeLanguage('{"hello": "world", "ok": true}')).toBe("json");
        expect(detectCodeLanguage("#!/usr/bin/env bash\necho hi")).toBe("bash");
        expect(detectCodeLanguage("<!DOCTYPE html><html><body>Hi</body></html>")).toBe("markup");
        expect(detectCodeLanguage("just plain words without syntax")).toBe("plaintext");
    });

    it("builds safe filenames for every export format", () => {
        expect(buildCodeImageFilename("greeting.ts", "png")).toBe("greeting-ts.png");
        expect(buildCodeImageFilename("My Snippet.py", "jpeg")).toBe("my-snippet-py.jpg");
        expect(buildCodeImageFilename("   ", "svg")).toBe("code-snippet.svg");
        expect(buildCodeImageFilename("app.tsx", "webp")).toBe("app-tsx.webp");
    });
});

describe("code-to-image tokenization, layout & SVG export", () => {
    it("tokenizes every declared language grammar cleanly", () => {
        const theme = getCodeTheme("midnight");
        for (const lang of CODE_LANGUAGES) {
            const snippet =
                lang.id === "php"
                    ? "<?php echo 'hello'; ?>"
                    : lang.id === "json"
                      ? '{"ok": true}'
                      : "const x = 1; // comment";
            const runs = tokenizeCodeWithPrism(snippet, lang.id, theme);
            expect(runs.length).toBeGreaterThan(0);
        }
    });

    it("expands tabs, numbers wrapped continuation lines once, and preserves highlight ranges", () => {
        const longLine = "\tconst veryLongIdentifier = 'alpha beta gamma delta epsilon zeta eta theta iota';";
        const layout = computeCodeImageLayout(longLine, {
            widthMode: "640",
            fontSize: 16,
            startLine: 5,
            highlightLines: "5",
            showLineNumbers: true,
        });
        expect(layout.windowW).toBe(640);
        expect(layout.lines.length).toBeGreaterThan(1);
        expect(layout.lines[0].displayedLineNumber).toBe(5);
        expect(layout.lines[1].displayedLineNumber).toBeNull();
        expect(layout.lines.every((l) => l.highlighted)).toBe(true);
        const firstRunText = layout.lines[0].runs.map((r) => r.text).join("");
        expect(firstRunText.startsWith("    const")).toBe(true);
    });

    it("renders self-contained XML-safe SVG across themes, backdrops, and window styles", () => {
        const res = renderSyntaxHighlightedSvg('const html = "<div & test>";\nconst ok = true;', {
            languageId: "javascript",
            themeId: "dracula",
            backgroundId: "sunset",
            windowStyle: "mac",
            fileName: "escape.js",
            watermark: "webutils.site",
            highlightLines: "2",
            startLine: 1,
        });
        expect(res.svg).toContain('<svg xmlns="http://www.w3.org/2000/svg"');
        expect(res.svg).toContain("<linearGradient id=\"code-bg-grad\"");
        expect(res.svg).toContain('fill="#ff5f57"');
        expect(res.svg).toContain("escape.js");
        expect(res.svg).toContain("webutils.site");
        expect(res.svg).toContain("&lt;div &amp; test&gt;");
        expect(res.width).toBeGreaterThan(320);
        expect(res.height).toBeGreaterThan(120);

        const transparentRes = renderSyntaxHighlightedSvg("print('hi')", {
            languageId: "python",
            themeId: "github-light",
            backgroundId: "transparent",
            windowStyle: "none",
            dropShadow: false,
            showLineNumbers: false,
        });
        expect(transparentRes.svg).not.toContain("<linearGradient");
        expect(transparentRes.svg).not.toContain("window-shadow");
        expect(transparentRes.svg).not.toContain('fill="#ff5f57"');
    });

    it("parses catalog fields and executes through runCatalogTool", async () => {
        const opts = parseCodeToImageOptionsFromFields({
            language: "python",
            theme: "nord",
            background: "aurora",
            windowStyle: "minimal",
            fileName: "app.py",
            fontSize: "16",
            padding: "24",
            highlightLines: "1",
            showLineNumbers: "true",
        });
        expect(opts.languageId).toBe("python");
        expect(opts.themeId).toBe("nord");

        const result = await runCatalogTool("code-to-image", {
            files: [],
            text: "def add(a, b):\n    return a + b",
            fields: { language: "python", theme: "dracula" },
        });
        expect(result.text).toContain("<svg xmlns=");
        expect(result.text).toContain("def");

        await expect(runCatalogTool("code-to-image", { files: [], text: "", fields: {} })).rejects.toThrow(
            /Enter or paste some code/,
        );
    });

    it("registers code-to-image as a shipped non-thin catalog route", () => {
        expect(IMPLEMENTED_CATALOG_SLUGS.has("code-to-image")).toBe(true);
        expect(isThinCatalogPath("/code-to-image")).toBe(false);
    });
});
