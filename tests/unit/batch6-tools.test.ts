import { describe, expect, it } from "vitest";
import { csvDiff, csvJoin, diffTokens, jsonDiff, mailMerge, textDiff } from "@/lib/diff-tools";
import { countdownParts, formatDuration, formatOffset, parseDuration, pomodoroSchedule, zoneOffsetMinutes, zoneTime } from "@/lib/clock-tools";
import { buildCsp, decryptText, encryptText, encryptedShareLink, fromPem, generateKeyPair, jwkPemConvert, pemDerConvert, signJwt, sshFingerprint, toPem } from "@/lib/web-crypto-tools";
import { formatMarkdown, json5ToJson, jsonPath, markdownToHtml, parseJson5, parseToml, parseXml, toToml, validateXml, xmlToJson, xpathTest } from "@/lib/parsers";
import { businessModelCanvas, calculateWithVariables, cashFlowForecast, determinant, emailSignature, inverse, matrixCalc, monthGrid, printableCalendar, resolution, splitCsv, yamlJsonConvert } from "@/lib/extra-tools";

describe("diff tools", () => {
    it("diffs lines and words", () => {
        expect(diffTokens(["a", "b", "c"], ["a", "x", "c"]).map((o) => o.type)).toEqual(["same", "del", "add", "same"]);
        const out = textDiff("one\ntwo\nthree", "one\n2\nthree", { context: "all" });
        expect(out).toMatch(/^1 line added, 1 removed/);
        expect(out).toMatch(/^- +2 +│ two$/m);
        expect(out).toMatch(/^\+ +2 +│ 2$/m);
        expect(textDiff("A b", "a  b", { ignoreCase: "true", ignoreWhitespace: "true" })).toBe("✓ No differences.");
    });
    it("diffs JSON by path", () => {
        const out = jsonDiff('{"a":1,"b":{"c":[1,2]},"d":true}', '{"a":2,"b":{"c":[1,3]},"e":null}');
        expect(out).toMatch(/^1 added, 1 removed, 2 changed/);
        expect(out).toContain("~ $.a: 1 → 2");
        expect(out).toContain("~ $.b.c[1]: 2 → 3");
        expect(out).toContain("- $.d: true");
        expect(jsonDiff('{"a":[1,2]}', '{"a":[2,1]}', { arrays: "unordered" })).toBe("✓ The JSON documents are equal.");
        expect(() => jsonDiff("{", "{}")).toThrow(/first JSON/);
    });
    it("diffs and joins CSV, and mail-merges", () => {
        const diff = csvDiff("id,name\n1,Ann\n2,Bob", "id,name\n1,Anne\n3,Cy", { key: "id" });
        expect(diff).toContain("- [2] removed");
        expect(diff).toContain("+ [3] added: 3, Cy");
        expect(diff).toContain('~ [1] name: "Ann" → "Anne"');
        expect(csvJoin("id,name\n1,Ann\n2,Bob", "id,city\n1,Oslo", { key: "id", type: "inner" })).toBe("id,name,city\n1,Ann,Oslo");
        expect(csvJoin("id,name\n1,Ann\n2,Bob", "id,city\n1,Oslo", { key: "id", type: "left" })).toBe("id,name,city\n1,Ann,Oslo\n2,Bob,");
        expect(mailMerge("Hi {{name}}, {{note | thanks}}!", "name,note\nAva,\nBo,welcome", { separator: "none" })).toBe("Hi Ava, thanks!\nHi Bo, welcome!");
        expect(mailMerge("{{missing}}", "a\n1", {})).toMatch(/Unknown fields left unchanged: missing/);
    });
});

describe("clock tools", () => {
    it("formats zones, offsets and durations", () => {
        const jan = new Date(Date.UTC(2025, 0, 15, 12));
        expect(zoneOffsetMinutes(jan, "America/New_York")).toBe(-300);
        expect(zoneOffsetMinutes(new Date(Date.UTC(2025, 6, 15, 12)), "America/New_York")).toBe(-240);
        expect(zoneOffsetMinutes(jan, "Asia/Kolkata")).toBe(330);
        expect(formatOffset(330)).toBe("UTC+05:30");
        expect(zoneTime(jan, "UTC", "UTC").time).toBe("12:00:00");
        expect(() => zoneTime(jan, "Nope/Zone")).toThrow(/not a known time zone/);
        expect(parseDuration("1h30m")).toBe(5400);
        expect(parseDuration("05:00")).toBe(300);
        expect(parseDuration("25")).toBe(1500);
        expect(() => parseDuration("soon")).toThrow(/not a duration/);
        expect(formatDuration(3725)).toBe("01:02:05");
        expect(countdownParts(90061000)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 1, done: false });
        expect(pomodoroSchedule(25, 5, 15, 2).map((p) => p.kind)).toEqual(["focus", "short", "focus", "long"]);
    });
});

describe("web crypto tools", () => {
    it("round-trips passphrase encryption and rejects wrong passphrases", async () => {
        const token = await encryptText({ text: "secret message ✓", passphrase: "correct horse" });
        expect(token).toMatch(/^WU1\.600000\./);
        expect(await decryptText({ text: token, passphrase: "correct horse" })).toBe("secret message ✓");
        await expect(decryptText({ text: token, passphrase: "wrong passphrase" })).rejects.toThrow(/Wrong passphrase/);
        await expect(encryptText({ text: "x", passphrase: "short" })).rejects.toThrow(/at least 8/);
        const link = await encryptedShareLink({ text: "hi", passphrase: "longenough", mode: "create" });
        expect(await encryptedShareLink({ text: link.split("\n")[0], passphrase: "longenough", mode: "open" })).toBe("hi");
    }, 20000);
    it("signs JWTs with HMAC", async () => {
        const out = await signJwt({ payload: '{"sub":"1"}', secret: "a-very-long-secret-key", algorithm: "HS256", iat: "no", expiresIn: "0" });
        expect(out.split("\n")[0]).toBe("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIn0.WfICeKhFq-jkKP5pr5oXyFl-B45jW7mfZ0cl28Uiby4");
        await expect(signJwt({ payload: "[1]", secret: "a-very-long-secret-key" })).rejects.toThrow(/JSON object/);
    });
    it("generates keys and converts PEM, DER and JWK", async () => {
        const pem = await generateKeyPair({ algorithm: "ec-p256", format: "pem" });
        expect(pem).toContain("-----BEGIN PUBLIC KEY-----");
        const publicPem = pem.split("\n\n")[0];
        const jwk = JSON.parse(await jwkPemConvert({ text: publicPem }));
        expect(jwk).toMatchObject({ kty: "EC", crv: "P-256" });
        expect(await jwkPemConvert({ text: JSON.stringify(jwk) })).toBe(publicPem);
        const { der } = fromPem(publicPem);
        expect(toPem(der, "PUBLIC KEY")).toBe(publicPem);
        expect(pemDerConvert({ text: publicPem, mode: "to-der" })).toMatch(/^Type: PUBLIC KEY\nSize: 91 bytes/);
    });
    it("fingerprints SSH keys", async () => {
        const key = "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl test@host";
        expect(await sshFingerprint({ text: key })).toMatch(/^ssh-ed25519 \(test@host\)\n {2}SHA256:[A-Za-z0-9+/]{43}$/);
        expect(await sshFingerprint({ text: "not a key" })).toMatch(/Not an SSH public key/);
    });
    it("builds CSP headers", () => {
        const out = buildCsp({ default: "self", script: "'self' https://cdn.example.com 'unsafe-inline'", object: "none" });
        expect(out.split("\n")[0]).toBe("Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.example.com 'unsafe-inline'; object-src 'none'; base-uri 'self'");
        expect(out).toMatch(/weakens XSS protection/);
        expect(() => buildCsp({ script: "javascript:alert(1)" })).toThrow(/not a valid source/);
    });
});

describe("parsers", () => {
    it("parses JSON5", () => {
        expect(parseJson5("{// c\n a: 1, 'b': [0x10, .5,], c: 'it\\'s', /* x */ }")).toEqual({ a: 1, b: [16, 0.5], c: "it's" });
        expect(json5ToJson("{a: Infinity}", {})).toMatch(/"a": null[\s\S]*Infinity and NaN/);
        expect(() => parseJson5("{a: }")).toThrow(/line 1, column 5/);
    });
    it("parses and writes TOML", () => {
        const toml = 'title = "Demo" # comment\n[owner]\nname = "Ava"\ndob = 1979-05-27\n[[items]]\nid = 1\ntags = ["a", "b"]\n[[items]]\nid = 2\npoint = { x = 1, y = 2 }';
        expect(parseToml(toml)).toEqual({ title: "Demo", owner: { name: "Ava", dob: "1979-05-27" }, items: [{ id: 1, tags: ["a", "b"] }, { id: 2, point: { x: 1, y: 2 } }] });
        expect(toToml({ a: 1, b: { c: "x" }, list: [{ k: true }] })).toBe('a = 1\n\n[b]\nc = "x"\n\n[[list]]\nk = true');
        expect(() => parseToml("a = 1\na = 2")).toThrow(/duplicate key/);
    });
    it("evaluates JSONPath", () => {
        const data = { store: { book: [{ title: "A", price: 8 }, { title: "B", price: 12 }], bike: { price: 20 } } };
        expect(jsonPath(data, "$.store.book[*].title")).toEqual(["A", "B"]);
        expect(jsonPath(data, "$..price")).toEqual([8, 12, 20]);
        expect(jsonPath(data, "$.store.book[?(@.price < 10)].title")).toEqual(["A"]);
        expect(jsonPath(data, "$.store.book[-1:]")).toEqual([{ title: "B", price: 12 }]);
        expect(() => jsonPath(data, "store")).toThrow(/starts with \$/);
    });
    it("parses, validates and queries XML", () => {
        const xml = '<?xml version="1.0"?><lib><book id="1" lang="en"><title>A &amp; B</title></book><book id="2"><title>C</title></book></lib>';
        expect(parseXml(xml).children).toHaveLength(2);
        expect(validateXml(xml)).toMatch(/Well-formed[\s\S]*Elements: 5/);
        expect(() => parseXml("<a><b></a>")).toThrow(/does not match <b>/);
        expect(() => parseXml("<a x=1/>")).toThrow(/must be quoted/);
        expect(JSON.parse(xmlToJson(xml, {})).lib.book[0]).toEqual({ "@id": "1", "@lang": "en", title: "A & B" });
        expect(xpathTest(xml, { path: "//book[@lang='en']/title", output: "text" })).toBe("1 match\n\nA & B");
        expect(xpathTest(xml, { path: "//book/@id" })).toBe("2 matches\n\n1\n2");
    });
    it("renders and formats Markdown safely", () => {
        expect(markdownToHtml("# Hi\n\n**bold** and `code`")).toBe("<h1>Hi</h1>\n<p><strong>bold</strong> and <code>code</code></p>");
        expect(markdownToHtml("<script>alert(1)</script>")).toBe("<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>");
        expect(markdownToHtml("[x](javascript:alert)")).toBe('<p><a href="#">x</a></p>');
        expect(markdownToHtml("- a\n- [x] done")).toBe('<ul>\n<li>a</li>\n<li><input type="checkbox" disabled checked> done</li>\n</ul>');
        expect(markdownToHtml("| a | b |\n|---|--:|\n| 1 | 2 |")).toContain('<td style="text-align:right">2</td>');
        expect(formatMarkdown("#Title\n* a\n+ b\n3. x\n7. y", {})).toBe("# Title\n\n- a\n- b\n1. x\n2. y\n");
    });
});

describe("extra tools", () => {
    it("calculates resolution and matrices", () => {
        const r = resolution({ width: "1920", height: "1080", diagonal: "24" });
        expect(r.ok && r.rows[0].value).toBe("16:9 (1.778)");
        expect(r.ok && r.rows.find((x) => x.label === "Pixel density")?.value).toBe("91.8 PPI");
        expect(determinant([[1, 2], [3, 4]])).toBeCloseTo(-2);
        expect(inverse([[4, 7], [2, 6]]).map((row) => row.map((v) => Number(v.toFixed(2))))).toEqual([[0.6, -0.7], [-0.2, 0.4]]);
        expect(matrixCalc("1 2\n3 4", "5 6\n7 8", { op: "multiply" })).toBe("A × B =\n[ 19  22 ]\n[ 43  50 ]");
        expect(() => matrixCalc("1 2", "1 2", { op: "multiply" })).toThrow(/columns but B has 1 rows/);
        expect(() => matrixCalc("1 2\n2 4", "", { op: "inverse" })).toThrow(/singular/);
    });
    it("builds calendars, forecasts, canvases and signatures", () => {
        expect(monthGrid(2025, 1, true)[0]).toEqual([null, null, null, null, null, 1, 2]);
        expect(printableCalendar({ year: "2025", month: "2", start: "monday" })).toContain("February 2025");
        const cash = cashFlowForecast({ start: "1000", income: "100", expenses: "600", growth: "0", costGrowth: "0", months: "3" });
        expect(cash).toMatch(/Cash runs out in month 3/);
        expect(businessModelCanvas({ value: "Fast; Cheap" })).toContain("## Value Propositions\n- Fast\n- Cheap");
        expect(() => businessModelCanvas({})).toThrow(/at least one block/);
        expect(emailSignature({ name: "Ava <x>", email: "a@b.co" })).toContain("Ava &lt;x&gt;");
        expect(() => emailSignature({ name: "A", email: "bad" })).toThrow(/email/);
    });
    it("splits CSV, converts YAML and evaluates with variables", async () => {
        expect(splitCsv("h\n1\n2\n3", { by: "rows", n: "2" })).toBe("# part-1.csv (2 rows)\nh\n1\n2\n\n# part-2.csv (1 rows)\nh\n3");
        expect(await yamlJsonConvert({ text: "a: 1\nb: [x, y]", direction: "yaml-to-json" })).toBe('{\n  "a": 1,\n  "b": [\n    "x",\n    "y"\n  ]\n}');
        expect(await yamlJsonConvert({ text: '{"a":1}', direction: "json-to-yaml" })).toBe("a: 1\n");
        const rows = calculateWithVariables("r = 2\narea = pi * r^2\narea / 2", {});
        expect(rows[1].value).toBe("area = 12.5663706143592");
        expect(rows[2].value).toBe("= 6.28318530717959");
    });
});
