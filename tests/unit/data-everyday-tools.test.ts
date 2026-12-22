import { describe, expect, it } from "vitest";
import {
    analyzeCsv,
    cleanCsv,
    convertDelimiter,
    csvDuplicateRows,
    csvJsonConvert,
    csvMergeColumns,
    csvMissingValues,
    csvRandomSample,
    csvSortFilter,
    csvSplitColumn,
    csvToSql,
    csvToTsv,
    dotenvIniConvert,
    formatCsv,
    frequencyCount,
    jsonFlatten,
    jsonMinify,
    jsonSchema,
    jsonSortKeys,
    jsonStringEscape,
    jsonStringUnescape,
    jsonToCsvText,
    jsonToSql,
    jsonToXml,
    jsonUnflatten,
    ndjsonConvert,
    sqlInClause,
    transposeCsv,
    tsvToCsv,
    validateJson,
} from "@/lib/data-tools";
import {
    addSubtractDays,
    ageCalc,
    aspectRatio,
    bigNumber,
    bitwise,
    cookingConvert,
    dateDifference,
    dayOfWeek,
    dpiPrintSize,
    durationCalc,
    exponentRoot,
    finalGrade,
    fractionCalc,
    isoWeek,
    numberBase,
    numberToWords,
    probability,
    runningPace,
    sleepCalc,
    speedDistanceTime,
    unitConverter,
    unitPrice,
    unixTimestamp,
    weekNumber,
} from "@/lib/everyday-calc";
import type { CalcResult } from "@/lib/finance-calc";

const row = (rows: { label: string; value: string }[], label: string) => rows.find((r) => r.label === label)?.value;
const ok = (r: CalcResult) => {
    if (!r.ok) throw new Error(r.error);
    return r.rows;
};
const err = (r: CalcResult) => {
    if (r.ok) throw new Error("expected error");
    return r.error;
};

const CSV = 'name,city,age\nAnn,"Paris, FR",30\nBob,Rome,25\nAnn,"Paris, FR",30\nCy,,';

describe("csv tools", () => {
    it("converts delimiters and keeps quoted cells intact", () => {
        expect(tsvToCsv("a\tb,c\n1\t2")).toBe('a,"b,c"\n1,2');
        expect(csvToTsv('a,"b\tc"', {})).toBe("a\tb c");
        expect(convertDelimiter(CSV, { from: "auto", to: "semicolon" }).split("\n")[1]).toBe("Ann;Paris, FR;30");
        expect(transposeCsv("a,b\n1,2\n3", {})).toBe("a,1,3\nb,2,");
    });
    it("removes or shows duplicate rows", () => {
        expect(csvDuplicateRows(CSV, { mode: "remove" }).split("\n")).toHaveLength(4);
        expect(csvDuplicateRows(CSV, { mode: "show" }).split("\n")).toHaveLength(3);
        expect(csvDuplicateRows(CSV, { mode: "remove", columns: "name" }).split("\n")).toHaveLength(4);
        expect(() => csvDuplicateRows(CSV, { columns: "nope" })).toThrow(/was not found/);
    });
    it("samples reproducibly with a seed", () => {
        const a = csvRandomSample(CSV, { size: "2", seed: "x" });
        expect(a).toBe(csvRandomSample(CSV, { size: "2", seed: "x" }));
        expect(a.split("\n")).toHaveLength(3);
        expect(() => csvRandomSample(CSV, { size: "0" })).toThrow(/Sample size/);
    });
    it("reports missing values and profiles columns", () => {
        const missing = csvMissingValues(CSV, {});
        expect(row(missing, "Missing cells")).toBe("2 of 12");
        expect(row(missing, "city")).toBe("1 missing (25.0%)");
        const profile = analyzeCsv(CSV, {});
        expect(row(profile, "Columns")).toBe("3");
        expect(row(profile, "age")).toMatch(/^integer, 2 unique, 1 missing, min 25, max 30/);
    });
    it("cleans and formats", () => {
        expect(cleanCsv(" a ,b\n\n x  y ,", { trim: "true", emptyRows: "true", pad: "true" })).toBe("a,b\nx y,");
        expect(formatCsv("a,b\n1,2", { quote: "all" })).toBe('"a","b"\n"1","2"');
        expect(formatCsv("name,n\nAnn,10", { quote: "aligned" })).toBe("name | n\nAnn  | 10");
    });
    it("sorts, filters, splits and merges columns", () => {
        expect(csvSortFilter("n,v\na,10\nb,9\nc,100", { sortColumn: "v", order: "asc" })).toBe("n,v\nb,9\na,10\nc,100");
        expect(csvSortFilter(CSV, { filter: "rome" })).toBe("name,city,age\nBob,Rome,25");
        expect(csvSplitColumn("full\nAnn Lee\nBo", { column: "full", separator: " ", remove: "true" })).toBe("full_1,full_2\nAnn,Lee\nBo,");
        expect(csvMergeColumns("f,l\nAnn,Lee", { columns: "f,l", separator: " ", name: "full", remove: "true" })).toBe("full\nAnn Lee");
        expect(() => csvMergeColumns("f,l\nA,B", { columns: "f" })).toThrow(/at least two/);
    });
    it("generates SQL", () => {
        expect(csvToSql("id,name\n1,O'Neil\n2,", { table: "people" })).toBe(`INSERT INTO "people" ("id", "name") VALUES (1, 'O''Neil');\nINSERT INTO "people" ("id", "name") VALUES (2, NULL);`);
        expect(csvToSql("id\n1", { table: "t", create: "true", dialect: "mysql" })).toBe("CREATE TABLE `t` (\n    `id` INTEGER\n);\n\nINSERT INTO `t` (`id`) VALUES (1);");
        expect(jsonToSql('[{"a":1,"b":"x"},{"a":2}]', { table: "t", batch: "single" })).toBe(`INSERT INTO "t" ("a", "b") VALUES\n(1, 'x'),\n(2, NULL);`);
        expect(sqlInClause("1\n2\n2", { unique: "true" })).toBe("(1, 2)");
        expect(sqlInClause("a\nO'b", { column: "name", quote: "auto" })).toBe("name IN ('a', 'O''b')");
    });
    it("converts between CSV and JSON", () => {
        expect(jsonToCsvText('[{"a":1,"b":{"c":2}},{"a":3}]', { flatten: "true" })).toBe("a,b.c\n1,2\n3,");
        expect(JSON.parse(csvJsonConvert("a,b\n1,x", { types: "true" }))).toEqual([{ a: 1, b: "x" }]);
        expect(JSON.parse(csvJsonConvert("a,b\n1,x", { direction: "csv-to-arrays" }))).toEqual([["a", "b"], ["1", "x"]]);
        expect(() => jsonToCsvText("[1,2]", {})).toThrow(/array of objects/);
    });
});

describe("json tools", () => {
    it("flattens and unflattens round-trip", () => {
        const nested = { a: { b: [1, { c: 2 }] }, d: {} };
        const flat = JSON.parse(jsonFlatten(JSON.stringify(nested), {}));
        expect(flat).toEqual({ "a.b.0": 1, "a.b.1.c": 2, d: {} });
        expect(JSON.parse(jsonUnflatten(JSON.stringify(flat), {}))).toEqual(nested);
    });
    it("escapes, unescapes, minifies and sorts", () => {
        expect(jsonStringEscape('say "hi"\n', {})).toBe('say \\"hi\\"\\n');
        expect(jsonStringUnescape('"say \\"hi\\"\\n"')).toBe('say "hi"\n');
        expect(() => jsonStringUnescape("bad \\q")).toThrow(/JSON-escaped/);
        expect(jsonMinify('{ "a" : [1, 2] }')).toBe('{"a":[1,2]}');
        expect(() => jsonMinify('{"a":1,}')).toThrow(/Invalid JSON/);
        expect(jsonSortKeys('{"b":1,"a":{"d":1,"c":2}}', { indent: "0" })).toBe('{"a":{"c":2,"d":1},"b":1}');
    });
    it("validates and reports structure", () => {
        expect(row(validateJson('{"a":[1,{"b":2}]}'), "Maximum depth")).toBe("3");
        expect(() => validateJson('{"a":}')).toThrow(/Invalid JSON/);
    });
    it("converts to XML, NDJSON and JSON Schema", () => {
        expect(jsonToXml('{"user":{"name":"A&B","tags":["x","y"]}}', {})).toBe('<?xml version="1.0" encoding="UTF-8"?>\n<user>\n  <name>A&amp;B</name>\n  <tags>x</tags>\n  <tags>y</tags>\n</user>');
        expect(ndjsonConvert('[{"a":1},{"a":2}]', {})).toBe('{"a":1}\n{"a":2}');
        expect(JSON.parse(ndjsonConvert('{"a":1}\n\n{"a":2}', { direction: "to-json" }))).toEqual([{ a: 1 }, { a: 2 }]);
        expect(() => ndjsonConvert("{}\n{bad", { direction: "to-json" })).toThrow(/Line 2/);
        const schema = JSON.parse(jsonSchema('{"id":1,"email":"a@b.co","items":[{"x":1},{"x":2.5}]}', {}));
        expect(schema.properties.id).toEqual({ type: "integer" });
        expect(schema.properties.email.format).toBe("email");
        expect(schema.properties.items.items.properties.x).toEqual({ type: "number" });
    });
    it("counts frequencies and converts env files", () => {
        expect(frequencyCount("b\na\nB", { ignoreCase: "true" }).split("\n")[0]).toBe("2\t66.7%\tb");
        expect(dotenvIniConvert('# c\nexport API_KEY="a b"\nDB__HOST=x', { sections: "true" })).toBe('; c\nAPI_KEY = a b\n\n[DB]\nHOST = x');
        expect(dotenvIniConvert("[db]\nhost = localhost\nname=my app", { direction: "ini-to-env" })).toBe('DB__HOST=localhost\nDB__NAME="my app"');
        expect(() => dotenvIniConvert("not a pair", {})).toThrow(/Line 1/);
    });
});

describe("everyday calculators", () => {
    it("converts units", () => {
        const rows = ok(unitConverter("length")({ value: "1", from: "mi" }));
        expect(rows.find((r) => r.label.startsWith("Kilometre"))?.value).toMatch(/^1\.609344 /);
        expect(err(unitConverter("temperature")({ value: "-500", from: "c" }))).toMatch(/absolute zero/);
        expect(err(unitConverter("mass")({ value: "abc", from: "kg" }))).toMatch(/not a number/);
    });
    it("converts cooking measures", () => {
        expect(row(ok(cookingConvert({ amount: "1", from: "cup", ingredient: "water" })), "Tablespoon (US)")).toBe("16");
    });
    it("converts number bases exactly, including huge values", () => {
        expect(row(ok(numberBase({ value: "ff", base: "16" })), "Decimal (base 10)")).toBe("255");
        expect(row(ok(numberBase({ value: "18446744073709551616", base: "10" })), "Hexadecimal (base 16)")).toBe("10000000000000000");
        expect(err(numberBase({ value: "102", base: "2" }))).toMatch(/base-2 digit/);
    });
    it("spells numbers", () => {
        const rows = ok(numberToWords({ value: "1234.56" }));
        expect(row(rows, "In words")).toBe("One thousand two hundred thirty-four point five six");
        expect(row(rows, "Cheque style")).toBe("One thousand two hundred thirty-four and 56/100");
        expect(row(ok(numberToWords({ value: "21" })), "Ordinal")).toBe("Twenty-first");
        expect(row(ok(numberToWords({ value: "40" })), "Ordinal")).toBe("Fortieth");
    });
    it("does big-number, bitwise and fraction maths", () => {
        expect(row(ok(bigNumber({ a: "99999999999999999999", b: "2", op: "multiply" })), "Result")).toBe("199999999999999999998");
        expect(err(bigNumber({ a: "1", b: "0", op: "divide" }))).toMatch(/divide by zero/);
        expect(row(ok(bitwise({ a: "12", b: "10", base: "10", bits: "8" })), "A AND B")).toMatch(/^8 /);
        expect(row(ok(bitwise({ a: "0", b: "0", base: "10", bits: "8" })), "NOT A")).toMatch(/^255 /);
        const f = ok(fractionCalc({ a: "1 1/2", b: "3/4", op: "add" }));
        expect(row(f, "Result")).toBe("9/4");
        expect(row(f, "Mixed number")).toBe("2 1/4");
        expect(err(fractionCalc({ a: "1/0", b: "1", op: "add" }))).toMatch(/zero denominator/);
    });
    it("handles exponents, probability, aspect ratio and DPI", () => {
        expect(row(ok(exponentRoot({ base: "-8", exponent: "3" })), "3th root of -8")).toBe("-2");
        expect(row(ok(probability({ a: "0.5", b: "0.5" })), "P(A or B)")).toMatch(/^0\.75 /);
        expect(err(probability({ a: "2", b: "0.5" }))).toMatch(/at most 1/);
        const ar = ok(aspectRatio({ width: "1920", height: "1080", newWidth: "1280", newHeight: "" }));
        expect(row(ar, "Aspect ratio")).toBe("16:9");
        expect(row(ar, "Height at width 1,280")).toBe("720");
        expect(row(ok(dpiPrintSize({ width: "3000", height: "2000", dpi: "300" })), "Print size (inches)")).toBe("10 × 6.67 in");
    });
    it("calculates pace, speed, durations and sleep", () => {
        expect(row(ok(runningPace({ distance: "10", unit: "km", time: "50:00" })), "Pace per km")).toBe("5:00 /km");
        expect(row(ok(speedDistanceTime({ solve: "time", distance: "150", speed: "60" })), "Time")).toBe("2:30:00");
        expect(row(ok(durationCalc({ start: "22:00", end: "6:30", break: "30" })), "Duration")).toBe("8 h 0 min");
        expect(err(durationCalc({ start: "25:00", end: "1:00" }))).toMatch(/not a valid time/);
        expect(ok(sleepCalc({ mode: "wake", time: "07:00", latency: "15" }))[1].value).toMatch(/^23:15/);
    });
    it("works with dates", () => {
        expect(row(ok(dayOfWeek({ date: "2000-01-01" })), "Day of the week")).toBe("Saturday");
        expect(err(dayOfWeek({ date: "2023-02-29" }))).toMatch(/real calendar date/);
        expect(isoWeek(new Date(Date.UTC(2021, 0, 3)))).toEqual({ year: 2020, week: 53 });
        expect(row(ok(weekNumber({ date: "2026-12-31" })), "ISO week number")).toBe("53");
        expect(row(ok(addSubtractDays({ date: "2024-01-31", amount: "1", unit: "months", op: "add" })), "ISO date")).toBe("2024-02-29");
        expect(row(ok(addSubtractDays({ date: "2025-12-19", amount: "1", unit: "business", op: "add" })), "ISO date")).toBe("2025-12-22");
        const diff = ok(dateDifference({ start: "2025-01-01", end: "2025-03-15" }));
        expect(row(diff, "Total days")).toBe("73");
        expect(row(diff, "Years, months, days")).toBe("0 y, 2 m, 14 d");
        expect(row(ok(ageCalc({ birth: "1990-06-15", asOf: "2025-06-14" })), "Age")).toBe("34 years, 11 months, 30 days");
        expect(err(ageCalc({ birth: "2030-01-01", asOf: "2025-01-01" }))).toMatch(/after/);
        expect(row(ok(unixTimestamp({ value: "0" })), "ISO 8601 (UTC)")).toBe("1970-01-01T00:00:00.000Z");
        expect(row(ok(unixTimestamp({ value: "2025-03-14" })), "Unix time (seconds)")).toBe("1741910400");
    });
    it("computes grades and unit prices", () => {
        expect(row(ok(finalGrade({ current: "85", weight: "30", target: "90" })), "Score needed on the final")).toBe("101.67%");
        expect(row(ok(unitPrice({ aPrice: "5", aQty: "500", bPrice: "8", bQty: "1000" })), "Best value")).toBe("Item B at 0.008 per unit");
        expect(err(unitPrice({ aPrice: "5", aQty: "500" }))).toMatch(/at least two/);
    });
});
