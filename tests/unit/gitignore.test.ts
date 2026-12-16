import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { catalogSpec } from "@/lib/catalog-kind";
import { runCatalogTool } from "@/lib/catalog-ops";
import {
    GITIGNORE_TEMPLATES,
    filterGitignoreTemplates,
    generateGitignore,
    parseGitignoreArgs,
    resolveGitignoreTemplates,
    validateGitignoreOptions,
} from "@/lib/gitignore";
import { gitignoreGenerator } from "@/lib/tools/developer";

describe("gitignore generator", () => {
    it("has expected catalog spec and is not treated as thin content", () => {
        const spec = catalogSpec("gitignore-generator");
        expect(spec.ui).toBe("text");
        expect(spec.op).toBe("developer");
        expect(isThinCatalogPath("/gitignore-generator")).toBe(false);
    });

    it("resolves canonical template ids, aliases, and filters by query", () => {
        const resolved = resolveGitignoreTemplates(["nodejs", "next", "mac", "NODE", "intellij"]);
        expect(resolved.map((t) => t.id)).toEqual(["node", "nextjs", "macos", "jetbrains"]);

        expect(() => resolveGitignoreTemplates(["does-not-exist"])).toThrow('Unknown template "does-not-exist"');

        expect(filterGitignoreTemplates("typescript").map((t) => t.id)).toContain("node");
        expect(filterGitignoreTemplates("pycharm").map((t) => t.id)).toContain("jetbrains");
        expect(filterGitignoreTemplates("").length).toBe(GITIGNORE_TEMPLATES.length);
    });

    it("generates sections, deduplicates overlapping rules, and supports custom patterns", () => {
        // python and flutter both include build/
        const res = generateGitignore({
            templates: ["python", "flutter"],
            customPatterns: "# Custom rule\nbuild/\n*.local\n\n# Another comment",
        });

        expect(res.templates.map((t) => t.id)).toEqual(["python", "flutter"]);
        expect(res.content).toContain("# === Python ===");
        expect(res.content).toContain("# === Flutter / Dart ===");
        expect(res.content).toContain("# === Custom ===");
        expect(res.content).toContain("*.local\n");
        expect(res.content.endsWith("\n")).toBe(true);
        // build/ appeared in python, flutter, and custom -> 2 duplicates removed
        expect(res.duplicatesRemoved).toBe(2);

        const withoutDedupe = generateGitignore({
            templates: ["python", "flutter"],
            deduplicate: false,
            includeComments: false,
            trailingNewline: false,
        });
        expect(withoutDedupe.duplicatesRemoved).toBe(0);
        expect(withoutDedupe.content).not.toContain("# ===");
        expect(withoutDedupe.content.endsWith("\n")).toBe(false);
        expect(withoutDedupe.content.split("\n").filter((l) => l === "build/")).toHaveLength(2);
    });

    it("sorts patterns alphabetically when requested and supports custom-only generation", () => {
        const sorted = generateGitignore({
            templates: [],
            customPatterns: "z-file.txt\na-file.txt\nm-dir/",
            includeComments: false,
            sortPatterns: true,
        });
        expect(sorted.content).toBe("a-file.txt\nm-dir/\nz-file.txt\n");
        expect(sorted.ruleCount).toBe(3);
    });

    it("validates options and rejects empty or malformed inputs", () => {
        expect(() => generateGitignore({ templates: [], customPatterns: "   \n  " })).toThrow(
            "Select at least one template or add custom ignore patterns.",
        );
        expect(() => validateGitignoreOptions({ templates: "node" as unknown as string[] })).toThrow(
            '"templates" must be a list',
        );
        expect(() => validateGitignoreOptions({ customPatterns: 123 as unknown as string })).toThrow(
            '"customPatterns" must be text.',
        );
        expect(() => validateGitignoreOptions({ deduplicate: "yes" as unknown as boolean })).toThrow(
            '"deduplicate" must be true or false.',
        );
        expect(() => parseGitignoreArgs("node", { sortPatterns: "maybe" })).toThrow("must be true or false");
    });

    it("integrates with lib/tools/developer.ts and runCatalogTool", async () => {
        const direct = await gitignoreGenerator("rust, macos", { includeComments: "false" });
        expect(direct).toContain("target/");
        expect(direct).toContain(".DS_Store");
        expect(direct).not.toContain("# ===");

        const catalog = await runCatalogTool("gitignore-generator", {
            files: [],
            text: "go docker",
            fields: { custom: "*.tmp" },
        });
        expect(catalog.text).toContain("# === Go ===");
        expect(catalog.text).toContain("# === Docker ===");
        expect(catalog.text).toContain("*.tmp");
    });
});
