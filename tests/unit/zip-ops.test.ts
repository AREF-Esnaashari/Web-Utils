import { describe, expect, it } from "vitest";
import { decodeText, extractZip, makeZip, textFile, uniqueName } from "@/lib/zip-ops";

describe("zip ops", () => {
    it("packs and unpacks files", () => {
        const zip = makeZip([textFile("hello.txt", "hi"), textFile("note.md", "# x")]);
        const files = extractZip(zip);
        expect(files.map((file) => file.name).sort()).toEqual(["hello.txt", "note.md"]);
        expect(decodeText(files.find((file) => file.name === "hello.txt")!.bytes)).toBe("hi");
    });

    it("renames collisions", () => {
        const record: Record<string, Uint8Array> = { "a.txt": new Uint8Array([1]) };
        expect(uniqueName(record, "a.txt")).toBe("a-2.txt");
    });

    it("rejects an empty zip", () => {
        expect(() => makeZip([])).toThrow(/file/i);
    });
});
