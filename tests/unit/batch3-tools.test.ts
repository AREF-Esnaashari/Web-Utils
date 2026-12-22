import { describe, expect, it } from "vitest";
import {
    generateBackupCodes,
    generateLorem,
    generateNanoids,
    generateRandomAddresses,
    generateRandomBytes,
    generateRandomHex,
    generateRandomNumbers,
    generateRandomStrings,
    generateUuids,
    makeTeams,
    pickFromList,
    randomBelow,
    rollDice,
    uuidV7,
} from "@/lib/random-tools";
import {
    analyzeEmailHeaders,
    analyzeSecurityHeaders,
    analyzeUrl,
    decodeJwt,
    detectHomoglyphs,
    ibanCheck,
    identifyHash,
    inspectJwtExpiry,
    luhnValid,
    redactText,
    validateLuhn,
} from "@/lib/security-text-tools";
import {
    axiosSnippet,
    conventionalCommit,
    cssSpecificity,
    curlCommand,
    dockerRunToCompose,
    estimateTokens,
    explainCron,
    explainRegex,
    formatCss,
    formatSql,
    htmlTable,
    httpieCommand,
    parseUserAgent,
    readme,
    redirectRules,
    regexExtract,
    regexLibrary,
    regexSplit,
    regexTest,
    satisfiesRange,
    semverCalc,
    splitSubnet,
    subnetInfo,
    utmLink,
} from "@/lib/dev-helpers";
import { clampCss, colorConvert, contrastCheck, gridSnap, mixColors, palette, parseColor, pxRemEm, typeScale } from "@/lib/design-calc";
import { convertTable, gpa, htmlTableToCsv, linearRegression, mockData, normalCdf, percentiles, pivotCsv, sqlInsertFromTable, statistics, validateCsv } from "@/lib/stats-tools";
import { amountInWords, bodyFat, calculateLines, calories, convertTimeZone, dateFormats, evaluateExpression, resistorCode, shapeAreaVolume, shoeSize, transliterate, weeksInYear, workingDays } from "@/lib/misc-calc";
import type { CalcResult } from "@/lib/finance-calc";

const row = (rows: { label: string; value: string }[], label: string) => rows.find((r) => r.label === label)?.value;
const ok = (r: CalcResult) => {
    if (!r.ok) throw new Error(r.error);
    return r.rows;
};
const err = (r: CalcResult) => {
    if (r.ok) throw new Error("expected an error");
    return r.error;
};
const b64url = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
const jwt = (payload: object) => `${b64url({ alg: "HS256", typ: "JWT" })}.${b64url(payload)}.sig`;

describe("random generators", () => {
    it("produces well-formed UUIDs and IDs", () => {
        const v4 = generateUuids({ count: "3", version: "v4" }).split("\n");
        expect(v4).toHaveLength(3);
        v4.forEach((id) => expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/));
        expect(uuidV7(0x0123456789ab)).toMatch(/^01234567-89ab-7/);
        expect(generateUuids({ count: "1", version: "v4", hyphens: "no", case: "upper" })).toMatch(/^[0-9A-F]{32}$/);
        expect(generateNanoids({ count: "2", size: "10", alphabet: "numbers" })).toMatch(/^\d{10}\n\d{10}$/);
        expect(() => generateUuids({ count: "0" })).toThrow(/Count/);
    });
    it("respects lengths, character sets and formats", () => {
        expect(generateRandomStrings({ length: "12", count: "1", charset: "digits" })).toMatch(/^\d{12}$/);
        expect(generateRandomHex({ length: "7", count: "1", prefix: "0x" })).toMatch(/^0x[0-9a-f]{7}$/);
        expect(generateRandomBytes({ length: "4", format: "array" })).toMatch(/^\[\d+, \d+, \d+, \d+\]$/);
        expect(generateBackupCodes({ count: "5", length: "10", group: "5" }).split("\n").every((c) => /^[2-9A-HJ-NP-Z]{5}-[2-9A-HJ-NP-Z]{5}$/.test(c))).toBe(true);
        expect(generateRandomAddresses({ type: "private", count: "20" }).split("\n").every((ip) => /^(10|172|192)\./.test(ip))).toBe(true);
        expect(generateRandomAddresses({ type: "mac", count: "1" })).toMatch(/^[0-9A-F]{2}(:[0-9A-F]{2}){5}$/);
        expect(generateLorem({ unit: "words", count: "5" })).toBe("Lorem ipsum dolor sit amet.");
    });
    it("generates numbers in range without repeats", () => {
        const nums = generateRandomNumbers({ min: "1", max: "10", count: "10", unique: "yes", sort: "asc" }).split("\n");
        expect(nums).toEqual(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]);
        expect(() => generateRandomNumbers({ min: "1", max: "3", count: "4", unique: "yes" })).toThrow(/only 3 distinct/);
        expect(() => generateRandomNumbers({ min: "5", max: "1" })).toThrow(/greater than/);
        for (let i = 0; i < 200; i++) expect(randomBelow(6)).toBeLessThan(6);
    });
    it("rolls dice and validates notation", () => {
        const total = Number(rollDice({ notation: "2d6+3" }).split(" ")[0]);
        expect(total).toBeGreaterThanOrEqual(5);
        expect(total).toBeLessThanOrEqual(15);
        expect(rollDice({ notation: "4d6kh3" })).toMatch(/4d6kh3 \[\d, \d, \d, \d\]/);
        expect(() => rollDice({ notation: "2x6" })).toThrow(/not valid dice notation/);
    });
    it("picks from lists and makes balanced teams", () => {
        expect(pickFromList("a\nb\nc", { count: "3" }).split("\n").sort()).toEqual(["a", "b", "c"]);
        expect(() => pickFromList("a\nb", { count: "3" })).toThrow(/only has 2/);
        const teams = makeTeams("a\nb\nc\nd\ne", { by: "count", n: "2" });
        expect(teams).toMatch(/Team 1 \(3\)/);
        expect(teams).toMatch(/Team 2 \(2\)/);
    });
});

describe("security text tools", () => {
    it("decodes JWTs and reports expiry", () => {
        const token = jwt({ sub: "42", iat: 1000, exp: 4600 });
        expect(decodeJwt(token)).toContain('"sub": "42"');
        expect(row(inspectJwtExpiry(token, 2000), "Status")).toBe("Valid");
        expect(row(inspectJwtExpiry(token, 5000), "Status")).toBe("Expired");
        expect(row(inspectJwtExpiry(token, 2000), "Total lifetime")).toBe("1.00 hours");
        expect(() => decodeJwt("abc")).toThrow(/three parts/);
    });
    it("checks Luhn numbers and IBANs", () => {
        expect(luhnValid("4111111111111111")).toBe(true);
        expect(luhnValid("4111111111111112")).toBe(false);
        expect(validateLuhn("4111 1111 1111 1111")).toMatch(/✓ Passes.*Visa/);
        expect(ibanCheck("GB82 WEST 1234 5698 7654 32").ok).toBe(true);
        expect(ibanCheck("GB82 WEST 1234 5698 7654 33").reason).toMatch(/mod-97/);
        expect(ibanCheck("DE89370400440532013000").ok).toBe(true);
        expect(ibanCheck("DE8937040044053201300").reason).toMatch(/22 characters/);
    });
    it("identifies hashes and homoglyphs", () => {
        expect(identifyHash("5d41402abc4b2a76b9719d911017c592")).toMatch(/MD5/);
        expect(identifyHash("$2b$12$" + "a".repeat(53))).toMatch(/bcrypt/);
        const report = detectHomoglyphs("pаypal.com");
        expect(report).toMatch(/looks like "a"/);
        expect(report).toMatch(/paypal\.com/);
        expect(detectHomoglyphs("hello")).toMatch(/No known look-alike/);
    });
    it("redacts personal data", () => {
        const out = redactText("Mail a@b.com or call +1 415 555 2671, card 4111 1111 1111 1111, id 1234", { emails: "true", phones: "true", cards: "true" });
        expect(out).toBe("Mail [EMAIL] or call [PHONE], card [CARD], id 1234");
        expect(redactText("secret Project X", { words: "project x", style: "stars" })).toBe("secret *********");
    });
    it("analyzes headers, URLs and email headers", () => {
        const report = analyzeSecurityHeaders("HTTP/2 200\nStrict-Transport-Security: max-age=31536000\nX-Content-Type-Options: nosniff\nServer: nginx/1.18.0");
        expect(report).toMatch(/^Score: 2 of 7/);
        expect(report).toMatch(/✗ content-security-policy: missing/);
        expect(report).toMatch(/Reveals software versions/);
        expect(analyzeUrl("http://paypal.secure-login.xyz/verify")).toMatch(/Mentions "paypal"/);
        expect(analyzeUrl("https://example.com/")).toMatch(/No obvious warning signs/);
        const email = analyzeEmailHeaders("From: Bank <help@bank.com>\nReply-To: x@evil.test\nAuthentication-Results: mx; spf=fail; dkim=pass; dmarc=fail\nReceived: from a.test [1.2.3.4] by mx.test; Mon, 1 Jan 2024 10:00:00 +0000");
        expect(email).toMatch(/SPF: fail/);
        expect(email).toMatch(/Reply-To domain \(evil\.test\) differs/);
    });
});

describe("developer helpers", () => {
    it("tests, extracts, splits and explains regexes", () => {
        expect(regexTest("a1 b22", { pattern: "(\\w)(\\d+)", flags: "g" })).toMatch(/^2 matches/);
        expect(regexExtract("x=1, y=22, x=1", { pattern: "\\d+", unique: "true" })).toBe("1\n22");
        expect(regexExtract("k=v; a=b", { pattern: "(?<key>\\w)=\\w", group: "key" })).toBe("k\na");
        expect(regexSplit("a, b;c", { pattern: "[,;]", trim: "true" })).toBe("a\nb\nc");
        expect(() => regexTest("x", { pattern: "(" })).toThrow(/Invalid pattern/);
        expect(explainRegex("/^\\d{3}-[a-z]+$/i")).toMatch(/repeat the previous item exactly 3 times/);
        expect(regexLibrary("uuid")).toMatch(/UUID/);
    });
    it("parses user agents and cron", () => {
        const ua = parseUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1");
        expect(row(ua, "Browser")).toBe("Safari 17.2");
        expect(row(ua, "Operating system")).toBe("iOS 17.2");
        expect(row(ua, "Device type")).toBe("Mobile");
        const cron = explainCron("30 9 * * 1-5", new Date(2025, 0, 3, 10, 0));
        expect(cron).toMatch(/^At 09:30 on Monday to Friday\./);
        expect(cron).toMatch(/Mon, Jan 6, 2025/);
        expect(() => explainCron("* * *")).toThrow(/5 fields/);
        expect(() => explainCron("61 * * * *")).toThrow(/out of range/);
    });
    it("handles semver ranges", () => {
        expect(satisfiesRange("1.4.0", "^1.2.0")).toBe(true);
        expect(satisfiesRange("2.0.0", "^1.2.0")).toBe(false);
        expect(satisfiesRange("0.2.5", "^0.2.3")).toBe(true);
        expect(satisfiesRange("0.3.0", "^0.2.3")).toBe(false);
        expect(satisfiesRange("1.2.9", "~1.2")).toBe(true);
        expect(satisfiesRange("1.5.0", ">=1.0.0 <2.0.0")).toBe(true);
        expect(satisfiesRange("3.1.0", "1.x || 3.x")).toBe(true);
        expect(satisfiesRange("1.3.0-beta", "^1.2.0")).toBe(false);
        expect(semverCalc("1.10.0\n1.2.0\n1.2.0-rc.1", { range: "^1.2.0" })).toMatch(/Sorted \(oldest first\):\n  1\.2\.0-rc\.1\n  1\.2\.0\n  1\.10\.0[\s\S]*Highest match: 1\.10\.0/);
    });
    it("scores CSS specificity", () => {
        expect(cssSpecificity("#nav .item a:hover\ndiv p\n:where(.x) a")).toBe("(1, 2, 1)  #nav .item a:hover\n(0, 0, 2)  div p\n(0, 0, 1)  :where(.x) a");
        expect(cssSpecificity(":is(#a, .b) span")).toBe("(1, 0, 1)  :is(#a, .b) span");
    });
    it("calculates and splits subnets", () => {
        const info = subnetInfo("192.168.1.130/26");
        expect(row(info, "Network")).toBe("192.168.1.128/26");
        expect(row(info, "Usable hosts")).toBe("62");
        expect(row(info, "Broadcast")).toBe("192.168.1.191");
        expect(row(subnetInfo("10.0.0.1 255.255.255.0"), "Network")).toBe("10.0.0.0/24");
        expect(splitSubnet("10.0.0.0/24", { prefix: "26" })).toMatch(/^4 subnets of \/26[\s\S]*10\.0\.0\.192\/26/);
        expect(() => subnetInfo("300.1.1.1/24")).toThrow(/not a valid IPv4/);
    });
    it("converts docker run and builds HTTP snippets", () => {
        const yaml = dockerRunToCompose("docker run -d --name web -p 8080:80 -e 'A=b c' -v ./data:/data --restart unless-stopped nginx:1.27");
        expect(yaml).toBe('services:\n  web:\n    image: nginx:1.27\n    container_name: web\n    restart: unless-stopped\n    ports:\n      - 8080:80\n    volumes:\n      - ./data:/data\n    environment:\n      - "A=b c"');
        const fields = { method: "POST", url: "https://api.x.dev/items", headers: "Authorization: Bearer t", body: '{"a":1}' };
        expect(curlCommand(fields)).toBe("curl \\\n  -X POST \\\n  'https://api.x.dev/items' \\\n  -H 'Authorization: Bearer t' \\\n  -H 'Content-Type: application/json' \\\n  --data-raw '{\"a\":1}'");
        expect(httpieCommand(fields)).toMatch(/^http POST 'https:\/\/api\.x\.dev\/items' 'Authorization:Bearer t'/);
        expect(axiosSnippet(fields)).toContain('method: "post"');
        expect(() => curlCommand({ url: "nope" })).toThrow(/not valid/);
    });
    it("builds commits, UTM links and READMEs", () => {
        expect(conventionalCommit({ type: "fix", scope: "auth", description: "Handle expired tokens", breaking: "yes", breakingNote: "tokens now expire", issues: "12" })).toBe("fix(auth)!: handle expired tokens\n\nBREAKING CHANGE: tokens now expire\nCloses #12");
        expect(utmLink({ url: "https://x.com/p?ref=1", source: "News Letter", medium: "email", campaign: "spring" })).toBe("https://x.com/p?ref=1&utm_source=news_letter&utm_medium=email&utm_campaign=spring");
        expect(() => utmLink({ url: "https://x.com", source: "a", medium: "" })).toThrow(/utm_medium/);
        expect(readme({ name: "demo", repo: "me/demo" })).toContain("git clone https://github.com/me/demo.git");
    });
    it("formats tables, CSS, SQL and redirects", () => {
        expect(htmlTable("a,b\n1,<2>", {})).toBe('<table>\n  <thead>\n    <tr><th scope="col">a</th><th scope="col">b</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>1</td><td>&lt;2&gt;</td></tr>\n  </tbody>\n</table>');
        expect(formatCss("a{color:red;margin:0}", { indent: "2" })).toBe("a {\n  color: red;\n  margin: 0;\n}");
        expect(formatSql("select a, b from t where x = 'a, b' and y = 1", {})).toBe("SELECT\n    a,\n    b\nFROM\n    t\nWHERE\n    x = 'a, b'\n    AND y = 1");
        expect(redirectRules("/old /new", { format: "apache", code: "301" })).toBe("Redirect 301 /old /new");
        expect(redirectRules("/old -> /new", { format: "nginx" })).toBe("location = /old {\n    return 301 /new;\n}");
        expect(row(estimateTokens("hello world, this is a test"), "Words")).toBe("6");
    });
});

describe("design calculators", () => {
    it("converts units and builds clamp()", () => {
        expect(row(ok(pxRemEm({ value: "24", unit: "px", base: "16" })), "rem")).toBe("1.5rem");
        expect(row(ok(clampCss({ minSize: "16", maxSize: "24", minViewport: "320", maxViewport: "1280" })), "CSS")).toBe("clamp(1rem, 0.8333rem + 0.8333vw, 1.5rem)");
        expect(err(clampCss({ minSize: "16", maxSize: "24", minViewport: "800", maxViewport: "400" }))).toMatch(/larger than/);
        expect(row(ok(typeScale({ base: "16", ratio: "1.25", up: "1", down: "0" })), "lg (step 1)")).toBe("20px · 1.25rem");
        expect(row(ok(gridSnap({ value: "37", grid: "8" })), "Nearest")).toBe("40");
    });
    it("parses and converts colours", () => {
        expect(parseColor("#f80")).toEqual([255, 136, 0, 1]);
        expect(parseColor("rgb(10 20 30 / 50%)")).toEqual([10, 20, 30, 0.5]);
        const c = ok(colorConvert({ color: "hsl(210 100% 50%)" }));
        expect(row(c, "HEX")).toBe("#0080ff");
        expect(row(c, "CMYK")).toBe("100%, 50%, 0%, 0%");
        expect(err(colorConvert({ color: "notacolour" }))).toMatch(/not a colour/);
    });
    it("checks contrast, mixes and builds palettes", () => {
        expect(row(ok(contrastCheck({ foreground: "#000", background: "#fff" })), "Contrast ratio")).toBe("21.00:1");
        expect(row(ok(contrastCheck({ foreground: "#777", background: "#fff" })), "WCAG AA, normal text (4.5:1)")).toBe("Fail");
        expect(row(ok(mixColors({ color1: "#ff0000", color2: "#0000ff", weight: "50" })), "Mixed colour")).toBe("#800080");
        expect(row(ok(palette({ color: "#ff0000" })), "Complementary")).toBe("#00ffff");
    });
});

describe("statistics and tables", () => {
    it("computes descriptive statistics and percentiles", () => {
        const s = statistics("2 4 4 4 5 5 7 9");
        expect(row(s, "Mean")).toBe("5");
        expect(row(s, "Median")).toBe("4.5");
        expect(row(s, "Mode")).toBe("4");
        expect(row(s, "Population standard deviation")).toBe("2");
        expect(row(percentiles("1 2 3 4 5", { percentiles: "50,90" }), "P90")).toBe("4.6");
        expect(() => statistics("1 two")).toThrow(/"two" is not a number/);
    });
    it("fits regressions, normal CDF and GPA", () => {
        const lr = linearRegression("1, 3\n2, 5\n3, 7");
        expect(row(lr, "Equation")).toBe("y = 2x + 1");
        expect(row(lr, "R²")).toBe("1");
        expect(normalCdf(1.96)).toBeCloseTo(0.975, 3);
        expect(row(gpa("Math A 4\nArt B+ 2\nPE C 1", {}), "GPA")).toBe("3.51");
        expect(() => gpa("Math Z 3", {})).toThrow(/not a letter grade/);
    });
    it("validates and pivots CSV", () => {
        expect(validateCsv("a,b\n1,2", {})).toBe("✓ Valid CSV (2 rows × 2 columns).");
        const bad = validateCsv('a,a\n1,"2\n3', {});
        expect(bad).toMatch(/appears twice/);
        expect(bad).toMatch(/never closed/);
        expect(pivotCsv("region,product,sales\nN,a,1\nN,b,2\nS,a,3\nN,a,4", { rows: "region", columns: "product", values: "sales", agg: "sum" })).toBe("region,a,b\nN,5,2\nS,3,");
    });
    it("generates mock data and converts tables", () => {
        const data = JSON.parse(mockData({ count: "3", schema: "id:id, active:bool, plan:enum(free|pro)" }));
        expect(data).toHaveLength(3);
        expect(data[2].id).toBe(3);
        expect(["free", "pro"]).toContain(data[0].plan);
        expect(() => mockData({ schema: "x:nope" })).toThrow(/Unknown field type/);
        expect(convertTable("a,b\n1,2", { to: "markdown" })).toBe("| a   | b   |\n| --- | --- |\n| 1   | 2   |");
        expect(convertTable("| a | b |\n|---|---|\n| 1 | 2 |", { to: "json" })).toBe('[\n  {\n    "a": "1",\n    "b": "2"\n  }\n]');
        expect(htmlTableToCsv("<table><tr><th>A</th><th>B</th></tr><tr><td>x &amp; y</td><td colspan=2>z</td></tr></table>", {})).toBe("A,B\nx & y,z,");
        expect(sqlInsertFromTable("id,name\n1,O'Neil", { table: "t" })).toBe(`INSERT INTO "t" ("id", "name") VALUES (1, 'O''Neil');`);
    });
});

describe("misc calculators", () => {
    it("evaluates expressions safely", () => {
        expect(evaluateExpression("2 + 3 * 4 ^ 2")).toBe(50);
        expect(evaluateExpression("2^3^2")).toBe(512);
        expect(evaluateExpression("(1+2)(3+4)")).toBe(21);
        expect(evaluateExpression("50% * 80")).toBe(40);
        expect(evaluateExpression("sin(30)", { degrees: true, scientific: true })).toBeCloseTo(0.5, 12);
        expect(evaluateExpression("5!", { scientific: true })).toBe(120);
        expect(() => evaluateExpression("1/0")).toThrow(/divide by zero/);
        expect(() => evaluateExpression("alert(1)")).toThrow(/Unknown name/);
        expect(() => evaluateExpression("sin(1)")).toThrow(/scientific/);
        const lines = calculateLines("2+2\nans*10", {}, false);
        expect(lines[1].value).toBe("= 40");
    });
    it("handles calendars and time zones", () => {
        expect(row(ok(weeksInYear({ year: "2026" })), "ISO 8601 weeks")).toBe("53");
        expect(row(ok(weeksInYear({ year: "2025" })), "ISO 8601 weeks")).toBe("52");
        expect(row(ok(workingDays({ start: "2025-12-22", end: "2025-12-28", holidays: "2025-12-25" })), "Working days")).toBe("4");
        expect(row(ok(convertTimeZone({ time: "09:00", date: "2025-01-15", from: "America/New_York", to: "UTC" })), "UTC")).toBe("2025-01-15T14:00:00Z");
        expect(row(ok(convertTimeZone({ time: "09:00", date: "2025-07-15", from: "America/New_York", to: "UTC" })), "UTC")).toBe("2025-07-15T13:00:00Z");
        expect(err(convertTimeZone({ time: "9:00", from: "Mars/Base" }))).toMatch(/not a known time zone/);
        expect(row(ok(dateFormats({ date: "14.03.2025", order: "dmy" })), "ISO date")).toBe("2025-03-14");
    });
    it("computes health, shapes, shoes and resistors", () => {
        expect(row(ok(calories({ sex: "male", age: "30", height: "180", weight: "80", activity: "1.2" })), "Basal metabolic rate")).toBe("1,780 kcal/day");
        expect(row(ok(bodyFat({ sex: "male", height: "178", neck: "38", waist: "85" })), "Body fat")).toMatch(/^1[4-9]\.\d%$/);
        expect(row(ok(shapeAreaVolume({ shape: "cylinder", a: "1", b: "2" })), "Volume")).toBe("6.2832");
        expect(err(shapeAreaVolume({ shape: "rectangle", a: "2" }))).toMatch(/width as B/);
        expect(row(ok(shoeSize({ size: "9", system: "us-men" })), "UK")).toBe("8");
        expect(row(ok(resistorCode({ bands: "4", band1: "yellow", band2: "violet", multiplier: "red", tolerance: "gold" })), "Resistance")).toBe("4.7 kΩ ±5%");
    });
    it("writes amounts in words and transliterates", () => {
        expect(row(ok(amountInWords({ amount: "1250.75", currency: "USD" })), "In words")).toBe("One thousand two hundred fifty dollars and seventy-five cents");
        expect(row(ok(amountInWords({ amount: "250000", currency: "INR", system: "indian" })), "In words")).toBe("Two lakh fifty thousand rupees");
        expect(transliterate("Москва Αθήνα")).toBe("Moskva Athina");
    });
});
