import { describe, expect, it } from "vitest";
import {
    DUMMY_MAX_IN_MEMORY_BYTES,
    DUMMY_MAX_STREAM_BYTES,
    dummyFilename,
    dummySizeAllowed,
    dummySizeBytes,
    parseDummySize,
} from "@/lib/dummy";

describe("dummy file size", () => {
    it("parses a positive integer and treats junk as zero", () => {
        expect(parseDummySize("12")).toBe(12);
        expect(parseDummySize("12.9")).toBe(12);
        expect(parseDummySize("")).toBe(0);
        expect(parseDummySize("-3")).toBe(0);
        expect(parseDummySize("nope")).toBe(0);
    });

    it("converts units to bytes", () => {
        expect(dummySizeBytes("1", "KB")).toBe(1024);
        expect(dummySizeBytes("2", "MB")).toBe(2 * 1024 * 1024);
        expect(dummySizeBytes("1", "GB")).toBe(1024 * 1024 * 1024);
    });

    it("caps in-memory generation at 500 MB and streaming at 10 GB", () => {
        expect(dummySizeAllowed(0, false)).toBe(false);
        expect(dummySizeAllowed(DUMMY_MAX_IN_MEMORY_BYTES, false)).toBe(true);
        expect(dummySizeAllowed(DUMMY_MAX_IN_MEMORY_BYTES + 1, false)).toBe(false);
        expect(dummySizeAllowed(DUMMY_MAX_IN_MEMORY_BYTES + 1, true)).toBe(true);
        expect(dummySizeAllowed(DUMMY_MAX_STREAM_BYTES, true)).toBe(true);
        expect(dummySizeAllowed(DUMMY_MAX_STREAM_BYTES + 1, true)).toBe(false);
    });
});

describe("dummyFilename", () => {
    it("joins a name and extension and fills in defaults", () => {
        expect(dummyFilename("report", "csv")).toBe("report.csv");
        expect(dummyFilename("  ", ".bin")).toBe("test-file.bin");
        expect(dummyFilename("a", "...")).toBe("a.bin");
        expect(dummyFilename("a", ".tar.gz")).toBe("a.tar.gz");
    });
});
