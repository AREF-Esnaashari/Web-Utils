import { describe, expect, it } from "vitest";
import { columnIndex, columnName, csvToXlsx, sheetToCsv, sheetsToXlsx, xlsxToSheets } from "@/lib/xlsx-ops";

describe("xlsx ops", () => {
    it("names columns A, Z, AA", () => {
        expect(columnName(0)).toBe("A");
        expect(columnName(25)).toBe("Z");
        expect(columnName(26)).toBe("AA");
        expect(columnIndex("AA")).toBe(26);
    });

    it("round-trips CSV through xlsx", () => {
        const csv = 'name,note\nAda,"hello, world"';
        const sheets = xlsxToSheets(csvToXlsx(csv, "People"));
        expect(sheets).toHaveLength(1);
        expect(sheets[0].name).toBe("People");
        expect(sheets[0].rows[0]).toEqual(["name", "note"]);
        expect(sheets[0].rows[1]).toEqual(["Ada", "hello, world"]);
        expect(sheetToCsv(sheets[0])).toContain("Ada");
    });

    it("keeps several sheets", () => {
        const bytes = sheetsToXlsx([
            { name: "A", rows: [["1"]] },
            { name: "B", rows: [["2", "3"]] },
        ]);
        const sheets = xlsxToSheets(bytes);
        expect(sheets.map((sheet) => sheet.name)).toEqual(["A", "B"]);
        expect(sheets[1].rows[0]).toEqual(["2", "3"]);
    });
});
