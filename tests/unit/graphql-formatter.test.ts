import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import { runCatalogTool } from "@/lib/catalog-ops";
import {
    GRAPHQL_SAMPLES,
    MAX_GRAPHQL_LENGTH,
    MIN_GRAPHQL_PRINT_WIDTH,
    formatGraphql,
    minifyGraphql,
    parseGraphqlOptionsFromFields,
    summarizeGraphql,
    validateGraphqlInput,
    validateGraphqlOptions,
} from "@/lib/graphql-formatter";

describe("graphql-formatter validation & helpers", () => {
    it("normalizes line endings and validates empty or oversized inputs", () => {
        expect(validateGraphqlInput("query {\r\n  id\r}\n")).toBe("query {\n  id\n}\n");
        expect(() => validateGraphqlInput("")).toThrow(/Paste a GraphQL/);
        expect(() => validateGraphqlInput("   \n\t ")).toThrow(/Paste a GraphQL/);
        expect(() => validateGraphqlInput("a".repeat(MAX_GRAPHQL_LENGTH + 1))).toThrow(/exceeds/);
    });

    it("validates options and catalog field mapping", () => {
        expect(validateGraphqlOptions({ mode: "minify", indent: "4", printWidth: 100 })).toEqual({
            mode: "minify",
            indent: "4",
            printWidth: 100,
        });
        expect(() => validateGraphqlOptions({ mode: "bad" as never })).toThrow(/Unsupported mode/);
        expect(() => validateGraphqlOptions({ indent: "8" as never })).toThrow(/Unsupported indent/);
        expect(() => validateGraphqlOptions({ printWidth: MIN_GRAPHQL_PRINT_WIDTH - 1 })).toThrow(/Line width/);

        expect(parseGraphqlOptionsFromFields({ mode: "minify", indent: "tab", printWidth: "120" })).toEqual({
            mode: "minify",
            indent: "tab",
            printWidth: 120,
        });
    });

    it("counts operations and SDL definitions while skipping strings and comments", () => {
        const doc = `
            # query fakeInComment { id }
            """ mutation fakeInBlockString { ok } """
            query First { a(label: "type Fake { x: Int }") }
            fragment F on User { id }
            type User { id: ID! }
        `;
        expect(summarizeGraphql(doc)).toEqual({ operations: 1, definitions: 2 });
        expect(summarizeGraphql("{ viewer { id } }")).toEqual({ operations: 1, definitions: 0 });
    });

    it("minifies GraphQL safely around strings, block strings, comments, spreads, and commas", async () => {
        const source = `
            # Header comment with # symbols
            """
            Multi-line # block string
            """
            query Demo($id: ID!, $tag: String = "a, b # c") {
                node(id: $id) {
                    ... on User {
                        id
                        ...ExtraFields
                    }
                }
            }
            fragment ExtraFields on User { name }
        `;
        const minified = minifyGraphql(source);
        expect(minified).not.toContain("# Header comment");
        expect(minified).toContain('"a, b # c"');
        expect(minified).toContain("Multi-line # block string");
        expect(minified).toContain("... on User");
        expect(minified).toContain("...ExtraFields");

        // Minified output must remain 100% valid GraphQL that formats cleanly back
        const reFormatted = await formatGraphql(minified, { mode: "format" });
        expect(reFormatted.output).toContain("fragment ExtraFields on User");
    });
});

describe("formatGraphql formatting & error handling", () => {
    it("formats all sample documents with 2-space, 4-space, and tab indentation", async () => {
        for (const sample of GRAPHQL_SAMPLES) {
            const res = await formatGraphql(sample.source);
            expect(res.output).toContain("\n");
            expect(res.stats.lines).toBeGreaterThan(3);
            expect(res.stats.inputChars).toBe(sample.source.length);
        }

        const fourSpaces = await formatGraphql("query { user { id name } }", { indent: "4" });
        expect(fourSpaces.output).toContain("    user {");
        expect(fourSpaces.output).toContain("        id");

        const tabbed = await formatGraphql("query { user { id name } }", { indent: "tab" });
        expect(tabbed.output).toContain("\tuser {");
        expect(tabbed.output).toContain("\t\tid");
    });

    it("reports syntax errors with line and column context", async () => {
        await expect(formatGraphql("query Broken {\n  user(id: )\n}")).rejects.toThrow(/line 2, column/i);
        await expect(formatGraphql("query Broken { user(id: }", { mode: "minify" })).rejects.toThrow(/syntax error/i);
    });

    it("executes cleanly through runCatalogTool", async () => {
        const res = await runCatalogTool("graphql-formatter", {
            files: [],
            text: "query Q($a:Int){field(a:$a){id}}",
            fields: {},
        });
        expect(res.text).toContain("query Q($a: Int)");
        expect(res.text).toContain("\n");

        await expect(runCatalogTool("graphql-formatter", { files: [], text: "", fields: {} })).rejects.toThrow(
            /Paste a GraphQL/,
        );
    });

    it("registers graphql-formatter as a shipped non-thin catalog route", () => {
        expect(IMPLEMENTED_CATALOG_SLUGS.has("graphql-formatter")).toBe(true);
        expect(isThinCatalogPath("/graphql-formatter")).toBe(false);
    });
});
