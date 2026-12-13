import { describe, expect, it } from "vitest";
import {
    computeJsonStats,
    escapeJsonString,
    formatJson,
    formatMultipleJson,
    minifyJson,
    parseMultipleJson,
    repairJson,
    unescapeJsonString,
    validateJson,
} from "@/lib/json-parser";

describe("parseMultipleJson", () => {
    it("parses a single document", () => {
        expect(parseMultipleJson('{"a":1,"b":[true,null]}')).toEqual([{ a: 1, b: [true, null] }]);
    });

    it("returns an empty list for blank input", () => {
        expect(parseMultipleJson("   \n ")).toEqual([]);
    });

    it("splits documents pasted back to back", () => {
        expect(parseMultipleJson('{"a":1}\n{"b":2}\n[3]')).toEqual([{ a: 1 }, { b: 2 }, [3]]);
    });

    it("does not split on braces inside strings", () => {
        expect(parseMultipleJson('{"text":"} {"}\n{"n":1}')).toEqual([{ text: "} {" }, { n: 1 }]);
    });

    it("repairs common mistakes", () => {
        expect(parseMultipleJson("{'a': 1, b: 2,}\n{\"c\": 3}")).toEqual([{ a: 1, b: 2 }, { c: 3 }]);
    });
});

describe("formatMultipleJson", () => {
    it("pretty-prints with two-space indentation", () => {
        expect(formatMultipleJson('{"a":{"b":1}}')).toBe('{\n  "a": {\n    "b": 1\n  }\n}');
    });

    it("separates multiple documents with a blank line", () => {
        expect(formatMultipleJson('{"a":1}{"b":2}')).toBe('{\n  "a": 1\n}\n\n{\n  "b": 2\n}');
    });
});

describe("JSON formatter utilities", () => {
    it("validates valid JSON with stats and reports invalid JSON with error", () => {
        const ok = validateJson('{"b":1,"a":{"c":true}}');
        expect(ok.valid).toBe(true);
        if (ok.valid) {
            expect(ok.stats.keys).toBe(3);
            expect(ok.stats.maxDepth).toBe(2);
        }

        const bad = validateJson('{\n  "a": 1,\n}');
        expect(bad.valid).toBe(false);
        if (!bad.valid) {
            expect(bad.error.length).toBeGreaterThan(0);
        }
    });

    it("formats with 2 spaces, 4 spaces, tabs, and sorted keys", () => {
        const input = '{"z":1,"a":{"d":4,"b":2}}';
        expect(formatJson(input, { indent: 4 })).toContain('    "z": 1');
        expect(formatJson(input, { indent: "\t" })).toContain('\t"z": 1');
        expect(formatJson(input, { indent: 2, sortKeys: true })).toBe(
            '{\n  "a": {\n    "b": 2,\n    "d": 4\n  },\n  "z": 1\n}'
        );
    });

    it("minifies and repairs JSON (including NBSP whitespace)", () => {
        expect(minifyJson('{\n  "a": 1,\n  "b": [ 2, 3 ]\n}')).toBe('{"a":1,"b":[2,3]}');
        expect(repairJson("{\u00a0a:\u00a0'hello',}")).toBe('{\n  "a": "hello"\n}');
    });

    it("escapes and unescapes JSON strings and computes stats", () => {
        const raw = 'line1\n"quoted"';
        const escaped = escapeJsonString(raw);
        expect(escaped).toBe('"line1\\n\\"quoted\\""');
        expect(unescapeJsonString(escaped)).toBe(raw);
        expect(computeJsonStats([1, 2, 3], "[1,2,3]").nodes).toBe(4);
    });
});
