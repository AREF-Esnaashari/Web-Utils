import { describe, expect, it } from "vitest";
import {
    ASCII_TABLE,
    filterAsciiTable,
    formatAsciiTableCsv,
    formatAsciiTableText,
    lookupAsciiQuery,
    runAsciiTableTool,
    validateAsciiCategory,
} from "@/lib/ascii-table";
import { isThinCatalogPath } from "@/lib/catalog";
import { catalogSpec } from "@/lib/catalog-kind";
import { runCatalogTool } from "@/lib/catalog-ops";
import { asciiTable } from "@/lib/tools/developer";

describe("ascii table", () => {
    it("has expected catalog spec and is not treated as thin content", () => {
        const spec = catalogSpec("ascii-table");
        expect(spec.ui).toBe("text");
        expect(spec.op).toBe("developer");
        expect(isThinCatalogPath("/ascii-table")).toBe(false);
    });

    it("contains all 128 standard 7-bit ASCII characters with boundary values", () => {
        expect(ASCII_TABLE).toHaveLength(128);
        expect(ASCII_TABLE[0]).toMatchObject({
            code: 0,
            hex: "00",
            octal: "000",
            binary: "00000000",
            symbol: "NUL",
            printable: false,
            escape: "\\0",
        });
        expect(ASCII_TABLE[10]).toMatchObject({ symbol: "LF", escape: "\\n", printable: false });
        expect(ASCII_TABLE[32]).toMatchObject({ code: 32, symbol: "SP", char: " ", printable: true });
        expect(ASCII_TABLE[65]).toMatchObject({
            code: 65,
            hex: "41",
            octal: "101",
            binary: "01000001",
            symbol: "A",
            name: "Uppercase A",
            printable: true,
        });
        expect(ASCII_TABLE[126]).toMatchObject({ code: 126, hex: "7E", symbol: "~", printable: true });
        expect(ASCII_TABLE[127]).toMatchObject({ code: 127, hex: "7F", symbol: "DEL", printable: false });
    });

    it("looks up characters by decimal, hex, binary, octal, mnemonic, and character", () => {
        expect(lookupAsciiQuery("65").entry?.symbol).toBe("A");
        expect(lookupAsciiQuery("0x41").entry?.code).toBe(65);
        expect(lookupAsciiQuery("\\x41").entry?.code).toBe(65);
        expect(lookupAsciiQuery("0b01000001").entry?.code).toBe(65);
        expect(lookupAsciiQuery("0o101").entry?.code).toBe(65);
        expect(lookupAsciiQuery("LF").entry?.code).toBe(10);
        expect(lookupAsciiQuery("A").entry?.code).toBe(65);
        expect(lookupAsciiQuery(" ").entry?.code).toBe(32);
    });

    it("rejects out-of-range codes and non-ASCII characters explicitly", () => {
        expect(lookupAsciiQuery("128").error).toContain("0 to 127");
        expect(lookupAsciiQuery("-1").error).toContain("0 to 127");
        expect(lookupAsciiQuery("0x80").error).toContain("0 to 127");
        expect(lookupAsciiQuery("€").error).toContain("outside 7-bit ASCII");
        expect(lookupAsciiQuery("🚀").error).toContain("outside 7-bit ASCII");
        expect(() => validateAsciiCategory("extended")).toThrow("Unknown ASCII category");
    });

    it("filters by category and formats text and CSV exports", () => {
        expect(filterAsciiTable({ category: "control" }).entries).toHaveLength(33);
        expect(filterAsciiTable({ category: "printable" }).entries).toHaveLength(95);
        expect(filterAsciiTable({ category: "digits" }).entries).toHaveLength(10);
        expect(filterAsciiTable({ category: "letters" }).entries).toHaveLength(52);
        expect(filterAsciiTable({ category: "punctuation" }).entries).toHaveLength(33);

        const textOut = formatAsciiTableText(ASCII_TABLE.slice(65, 67));
        expect(textOut).toContain("DEC\tHEX\tOCT\tBIN\tSYM\tNAME");
        expect(textOut).toContain("65\t0x41\t101\t01000001\tA\tUppercase A");

        const csvOut = formatAsciiTableCsv([ASCII_TABLE[43], ASCII_TABLE[61], ASCII_TABLE[34]]);
        expect(csvOut).toContain("43,0x2B,053,00101011,'+,Plus sign");
        expect(csvOut).toContain("61,0x3D,075,00111101,'=,Equals sign");
        expect(csvOut).toContain('34,0x22,042,00100010,"""",Double quote');
    });

    it("integrates with lib/tools/developer.ts and runCatalogTool", async () => {
        const direct = await asciiTable("0x41");
        expect(direct).toContain("Decimal: 65");
        expect(direct).toContain("Hex: 0x41");

        const catalog = await runCatalogTool("ascii-table", {
            files: [],
            text: "",
            fields: { category: "digits" },
        });
        expect(catalog.text).toContain("48\t0x30\t060\t00110000\t0\tDigit 0");
        expect(catalog.text).not.toContain("Uppercase A");

        expect(() => runAsciiTableTool("200")).toThrow("0 to 127");
        expect(() => runAsciiTableTool("no-such-ascii-character")).toThrow("No ASCII characters matched");
    });
});
