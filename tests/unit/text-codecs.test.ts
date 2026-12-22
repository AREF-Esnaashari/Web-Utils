import { describe, expect, it } from "vitest";
import * as C from "@/lib/dev-codecs";
import * as T from "@/lib/text-tools";

const s = (v: unknown) => (typeof v === "string" ? v : JSON.stringify(v));

describe("text tools", () => {
    it("transforms text", () => {
        expect(s(T.slugify("Héllo, World!", {}))).toBe("hello-world");
        expect(s(T.removeDiacritics("Crème brûlée"))).toBe("Creme brulee");
        expect(s(T.smartQuotesToStraight("“Hi” it’s", {}))).toBe('"Hi" it\'s');
        expect(s(T.stripHtmlTags("<p>Hi <b>there</b></p>", {}))).toContain("Hi there");
        expect(s(T.decodeHtmlEntities("&lt;a&gt; &amp; &#169;"))).toBe("<a> & ©");
        expect(s(T.reverseText("abc", {}))).toContain("cba");
        expect(s(T.repeatText("ab", { count: "3", separator: "" }))).toContain("ab");
        expect(s(T.normalizeUnicode("ﬁ", { form: "NFKC" }))).toBe("fi");
        expect(s(T.wordWrap("one two three four", { width: "8" }))).toContain("\n");
        expect(typeof T.cleanText("  a   b  ", {})).toBe("string");
        expect(s(T.visualizeWhitespace("a b\t"))).not.toBe("a b\t");
    });
    it("analyses text", () => {
        expect(s(T.analyzeText("Hello world. Bye."))).toMatch(/3|2/);
        expect(s(T.toNato("ab"))).toMatch(/Alfa|Alpha/);
        expect(s(T.morse("SOS", {}))).toContain("...");
        expect(s(T.checkPalindromes("Racecar", {}))).toMatch(/yes|true|palindrome/i);
        expect(s(T.letterFrequency("aab", {}))).toContain("a");
        expect(s(T.duplicateWords("the the cat", {}))).toContain("the");
        expect(s(T.repeatedPhrases("big red car big red car", {}))).toContain("big red");
        expect(T.githubAnchor("Hello World!")).toBe("hello-world");
        expect(s(T.markdownToc("# A\n## B c", {}))).toContain("(#b-c)");
        expect(s(T.extractMarkdownLinks("[x](https://a.io) and [y](/b)", {}))).toContain("https://a.io");
        expect(s(T.markdownTable("a,b\n1,2", {}))).toContain("| a");
    });
});

describe("dev codecs", () => {
    it("encodes and decodes", () => {
        expect(s(C.urlDecode("a%20b%2Fc", {}))).toContain("a b/c");
        expect(s(C.removeUtm("https://x.io/?utm_source=a&id=1"))).toBe("https://x.io/?id=1");
        expect(s(C.cleanTrackingLinks("https://x.io/?fbclid=abc&q=1"))).toContain("q=1");
        expect(s(C.cleanTrackingLinks("https://x.io/?fbclid=abc&q=1"))).not.toContain("fbclid");
        expect(s(C.parseQueryString("?a=1&b=two%20words"))).toContain("two words");
        expect(s(C.textToBinary("A", {}))).toContain("01000001");
        expect(s(C.textToOctal("A", {}))).toContain("101");
        expect(s(C.textToHex("A", {})).toLowerCase()).toContain("41");
        expect(s(C.textToAsciiCodes("A", {}))).toContain("65");
        expect(s(C.hexToText("48 69"))).toBe("Hi");
        expect(s(C.unicodeEscape("é", {})).toLowerCase()).toContain("00e9");
        expect(s(C.unicodeCodePoints("A", {}))).toContain("U+0041");
        expect(s(C.inspectCharacters("A"))).toContain("0041");
        expect(s(C.escapeString('a"b', {}))).toContain('\\"');
        expect(s(C.escapeRegex("a.b*c", {}))).toBe("a\\.b\\*c");
    });
    it("minifies and parses", () => {
        expect(s(C.minifyCss("a {  color : red ;  }"))).toBe("a{color:red}");
        expect(s(C.minifySql("SELECT  *\n  FROM t -- c\n"))).toMatch(/^SELECT \* FROM t$/i);
        expect(s(C.minifyHtml("<p>  a  </p>\n<!-- x -->", {}))).not.toContain("<!--");
        expect(s(C.jsonToTypescript('{"a":1,"b":"x"}', {}))).toMatch(/a: number[\s\S]*b: string/);
        expect(s(C.gitBranchName("Fix login bug #12", {}))).toMatch(/fix-login-bug/);
        expect(s(C.parseSemver("1.2.3-beta.1"))).toMatch(/major[\s\S]*1/i);
        expect(s(C.chmod("755"))).toMatch(/rwxr-xr-x/);
        expect(C.punycodeEncode("münchen")).toBe("mnchen-3ya");
        expect(C.punycodeDecode("mnchen-3ya")).toBe("münchen");
        expect(s(C.commonPorts("443"))).toMatch(/HTTPS/i);
    });
});
