import { describe, expect, it } from "vitest";
import { runCatalogTool } from "@/lib/catalog-ops";
import {
    EMPTY_HEADERS_MESSAGE,
    filterHeaderReferences,
    findHeaderReference,
    formatHeaderBlock,
    formatHttpHeaders,
    parseHttpHeaders,
} from "@/lib/http-headers";

const SAMPLE_HEADERS = "Content-Type: application/json\nX-Custom-Header: value\nCache-Control: no-store\n";

describe("http-headers-reference", () => {
    it("parses valid HTTP headers", async () => {
        const result = await runCatalogTool("http-headers-reference", {
            files: [],
            text: SAMPLE_HEADERS,
            fields: {},
        });
        expect(result.text).toContain("Content-Type: application/json");
        expect(result.text).toContain("X-Custom-Header: value");
        expect(result.text).toContain("Cache-Control: no-store");
    });

    it("returns error for empty input", async () => {
        const result = await runCatalogTool("http-headers-reference", {
            files: [],
            text: "",
            fields: {},
        });
        expect(result.text).toBe(EMPTY_HEADERS_MESSAGE);
    });

    it("returns error for input without colons", async () => {
        const result = await runCatalogTool("http-headers-reference", {
            files: [],
            text: "just some text without headers",
            fields: {},
        });
        expect(result.text).toBe(EMPTY_HEADERS_MESSAGE);
    });

    it("handles single header", async () => {
        const result = await runCatalogTool("http-headers-reference", {
            files: [],
            text: "Content-Type: text/html",
            fields: {},
        });
        expect(result.text).toBe("Content-Type: text/html");
    });

    it("handles multiline headers with trailing whitespace", async () => {
        const result = await runCatalogTool("http-headers-reference", {
            files: [],
            text: "Content-Type: application/json \nX-Custom: value \n",
            fields: {},
        });
        expect(result.text).toContain("Content-Type: application/json");
        expect(result.text).toContain("X-Custom: value");
    });

    it("handles case sensitivity in header keys", async () => {
        const result = await runCatalogTool("http-headers-reference", {
            files: [],
            text: "content-type: application/json",
            fields: {},
        });
        expect(result.text).toBe("content-type: application/json");
    });
});

describe("parseHttpHeaders", () => {
    it("keeps order and duplicate headers", () => {
        const parsed = parseHttpHeaders("Set-Cookie: a=1\nSet-Cookie: b=2\nContent-Type: text/plain");
        expect(parsed.errors).toEqual([]);
        expect(parsed.headers.map((header) => `${header.name}=${header.value}`)).toEqual([
            "Set-Cookie=a=1",
            "Set-Cookie=b=2",
            "Content-Type=text/plain",
        ]);
        expect(parsed.headers[0].line).toBe(1);
        expect(parsed.headers[2].line).toBe(3);
    });

    it("skips request lines, status lines and HTTP/2 pseudo-headers", () => {
        const parsed = parseHttpHeaders(
            "GET /users HTTP/1.1\n:authority: example.com\nHost: example.com\nHTTP/2 200\nContent-Type: application/json",
        );
        expect(parsed.skipped).toBe(3);
        expect(parsed.errors).toEqual([]);
        expect(parsed.headers.map((header) => header.name)).toEqual(["Host", "Content-Type"]);
    });

    it("joins folded continuation lines to the previous header", () => {
        const parsed = parseHttpHeaders("X-Long: first\n  second\n\tthird");
        expect(parsed.errors).toEqual([]);
        expect(parsed.headers).toHaveLength(1);
        expect(parsed.headers[0].value).toBe("first second third");
    });

    it("reports lines that cannot be parsed", () => {
        const parsed = parseHttpHeaders("Content-Type: text/plain\nnot a header\nBad Header: value\n: value");
        expect(parsed.headers.map((header) => header.name)).toEqual(["Content-Type"]);
        expect(parsed.errors.map((error) => error.line)).toEqual([2, 3]);
        expect(parsed.errors[0].reason).toMatch(/Missing/);
        expect(parsed.errors[1].reason).toMatch(/not a valid header name/);
        expect(parsed.skipped).toBe(1);
    });

    it("reports a continuation line with no header before it", () => {
        const parsed = parseHttpHeaders("  orphan\nX-Test: ok");
        expect(parsed.errors).toHaveLength(1);
        expect(parsed.errors[0]).toMatchObject({ line: 1, text: "orphan" });
        expect(parsed.errors[0].reason).toMatch(/Continuation/);
    });

    it("handles CRLF line endings, blank lines and a BOM", () => {
        const parsed = parseHttpHeaders("\uFEFFAccept: application/json\r\n\r\nX-Test: 1\r\n");
        expect(parsed.headers.map((header) => header.name)).toEqual(["Accept", "X-Test"]);
        expect(parsed.errors).toEqual([]);
    });

    it("accepts an empty header value", () => {
        const parsed = parseHttpHeaders("X-Empty:");
        expect(parsed.errors).toEqual([]);
        expect(parsed.headers[0]).toMatchObject({ name: "X-Empty", value: "" });
    });

    it("returns no headers for empty input", () => {
        const parsed = parseHttpHeaders("   \n\n");
        expect(parsed).toEqual({ headers: [], errors: [], skipped: 0 });
    });
});

describe("formatHttpHeaders", () => {
    it("normalizes spacing around the colon", () => {
        const parsed = parseHttpHeaders("Content-Type:application/json\nX-Test:   spaced   ");
        expect(formatHttpHeaders(parsed.headers)).toBe("Content-Type: application/json\nX-Test: spaced");
    });

    it("does not add a trailing space after an empty value", () => {
        expect(formatHttpHeaders(parseHttpHeaders("X-Empty:").headers)).toBe("X-Empty:");
    });

    it("returns the catalog error message when nothing parses", () => {
        expect(formatHeaderBlock("no headers here")).toBe(EMPTY_HEADERS_MESSAGE);
        expect(formatHeaderBlock("X-Test: ok")).toBe("X-Test: ok");
    });
});

describe("header reference", () => {
    it("looks headers up case-insensitively", () => {
        expect(findHeaderReference("content-type")?.name).toBe("Content-Type");
        expect(findHeaderReference("  SET-COOKIE ")?.name).toBe("Set-Cookie");
        expect(findHeaderReference("X-Unknown")).toBeUndefined();
    });

    it("filters by name, description and direction", () => {
        expect(filterHeaderReferences("cookie").map((header) => header.name)).toEqual(["Cookie", "Set-Cookie"]);
        expect(filterHeaderReferences("", "request").every((header) => header.direction !== "response")).toBe(true);
        expect(filterHeaderReferences("", "response").every((header) => header.direction !== "request")).toBe(true);
        expect(filterHeaderReferences("zzzz")).toEqual([]);
        expect(filterHeaderReferences("cross-origin").length).toBeGreaterThan(0);
    });
});
