import { describe, expect, it } from "vitest";
import {
    analyzeText,
    checkPalindromes,
    cleanText,
    decodeHtmlEntities,
    duplicateWords,
    extractMarkdownLinks,
    letterFrequency,
    markdownTable,
    markdownToc,
    morse,
    normalizeUnicode,
    removeDiacritics,
    repeatText,
    repeatedPhrases,
    reverseText,
    rot13,
    slugify,
    smartQuotesToStraight,
    stripHtmlTags,
    toNato,
    visualizeWhitespace,
    wordWrap,
} from "@/lib/text-tools";
import {
    ascii85Decode,
    ascii85Encode,
    base32Codec,
    base58Base85Codec,
    base64Decode,
    buildQueryString,
    chmod,
    cleanTrackingLinks,
    commonPorts,
    escapeRegex,
    escapeString,
    gitBranchName,
    hexToText,
    inspectCharacters,
    jsonToTypescript,
    minifyCss,
    minifyHtml,
    minifySql,
    parseQueryString,
    parseSemver,
    punycodeConvert,
    removeUtm,
    textToAsciiCodes,
    textToBinary,
    textToHex,
    textToOctal,
    unicodeCodePoints,
    unicodeEscape,
    urlDecode,
} from "@/lib/dev-codecs";

const row = (rows: { label: string; value: string }[], label: string) => rows.find((r) => r.label === label)?.value;

describe("text tools", () => {
    it("wraps at the width and keeps long words unless told to break", () => {
        expect(wordWrap("aaa bbb ccc", { width: "7" })).toBe("aaa bbb\nccc");
        expect(wordWrap("abcdefghij", { width: "4" })).toBe("abcdefghij");
        expect(wordWrap("abcdefghij", { width: "4", breakLong: "true" })).toBe("abcd\nefgh\nij");
        expect(() => wordWrap("x", { width: "0" })).toThrow(/Line width/);
    });
    it("visualizes whitespace and normalizes unicode", () => {
        expect(visualizeWhitespace("a b\tc\n")).toBe("a·b→\tc¶\n");
        expect(visualizeWhitespace("a\u200bb")).toBe("a[U+200B]b");
        expect(normalizeUnicode("e\u0301", { form: "NFC" })).toBe("é");
        expect(normalizeUnicode("ﬁ", { form: "NFKC" })).toBe("fi");
        expect(() => normalizeUnicode("x", { form: "XYZ" })).toThrow();
    });
    it("repeats and cleans text", () => {
        expect(repeatText("ab", { count: "3", separator: "comma" })).toBe("ab, ab, ab");
        expect(() => repeatText("ab", { count: "0" })).toThrow(/Repeat count/);
        expect(cleanText("  a   b  \n\n\u200b c ", { trim: "true", spaces: "true", empty: "true", invisible: "true" })).toBe("a b\nc");
    });
    it("analyzes text", () => {
        const rows = analyzeText("Hello world. Hello again!\n\nNew paragraph.");
        expect(row(rows, "Words")).toBe("6");
        expect(row(rows, "Sentences")).toBe("3");
        expect(row(rows, "Paragraphs")).toBe("2");
        expect(row(rows, "Unique words")).toBe("5");
    });
    it("strips html and decodes entities", () => {
        expect(stripHtmlTags("<p>Hi &amp; <b>bye</b></p><script>x()</script><!-- c -->", { keepBreaks: "true" })).toBe("Hi & bye");
        expect(decodeHtmlEntities("&lt;a&gt; &#233; &#xE9; &eacute; &bogus;")).toBe("<a> é é é &bogus;");
    });
    it("straightens quotes, slugifies and rotates", () => {
        expect(smartQuotesToStraight("“Hi” it’s — ok…", { dashes: "true" })).toBe('"Hi" it\'s - ok...');
        expect(slugify("Héllo, World & Friends!\n  Second  title ", {})).toBe("hello-world-and-friends\nsecond-title");
        expect(slugify("Hello World", { separator: "underscore", lowercase: "false" })).toBe("Hello_World");
        expect(rot13("Hello, World!")).toBe("Uryyb, Jbeyq!");
        expect(rot13(rot13("abcXYZ"))).toBe("abcXYZ");
    });
    it("reverses by characters, words and lines", () => {
        expect(reverseText("abc👍🏽", { mode: "characters" })).toBe("👍🏽cba");
        expect(reverseText("one two three", { mode: "words" })).toBe("three two one");
        expect(reverseText("a\nb\nc", { mode: "lines" })).toBe("c\nb\na");
    });
    it("finds repeated phrases and duplicate words", () => {
        expect(repeatedPhrases("the cat sat. The cat sat down", { size: "3", min: "2" })).toBe("2\tthe cat sat");
        expect(repeatedPhrases("a b c", { size: "2", min: "2" })).toMatch(/No 2-word phrase/);
        const dup = duplicateWords("the the cat and the dog", {});
        expect(dup).toMatch(/Back-to-back repeats: the the/);
        expect(dup).toMatch(/3\tthe/);
    });
    it("removes diacritics and checks palindromes", () => {
        expect(removeDiacritics("Crème brûlée, Łódź, Straße, Ørsted")).toBe("Creme brulee, Lodz, Strasse, Orsted");
        expect(checkPalindromes("A man, a plan, a canal: Panama\nhello", {})).toBe("✓ Palindrome: A man, a plan, a canal: Panama\n✗ Not a palindrome: hello");
        expect(checkPalindromes("Abba", { strict: "true" })).toMatch(/^✗/);
    });
    it("spells NATO and translates Morse both ways", () => {
        expect(toNato("ab 9")).toBe("Alfa Bravo / Niner");
        expect(morse("SOS help", { mode: "encode" })).toBe("... --- ... / .... . .-.. .--.");
        expect(morse("... --- ... / .... ..", { mode: "auto" })).toBe("SOS HI");
        expect(() => morse("......... ", { mode: "decode" })).toThrow(/not a Morse/);
    });
    it("builds a markdown TOC with GitHub anchors", () => {
        const md = "# Title\n## Getting Started\n```\n# not a heading\n```\n## Getting Started\n#### Deep";
        expect(markdownToc(md, { depth: "3" })).toBe("- [Title](#title)\n  - [Getting Started](#getting-started)\n  - [Getting Started](#getting-started-1)");
        expect(() => markdownToc("no headings", {})).toThrow(/No Markdown headings/);
    });
    it("extracts markdown links and builds tables", () => {
        const md = "See [docs](https://a.dev) and <https://b.dev> ![img](i.png)\n[ref]: https://c.dev";
        expect(extractMarkdownLinks(md, { format: "urls" })).toBe("https://a.dev\nhttps://b.dev\nhttps://c.dev");
        expect(extractMarkdownLinks(md, { format: "urls", images: "true" })).toContain("i.png");
        expect(markdownTable('name,age\n"Smith, J",42', { align: "left" })).toBe("| name     | age  |\n| :------- | :--- |\n| Smith, J | 42   |");
    });
    it("counts letter frequency", () => {
        expect(letterFrequency("aab!", {}).split("\n")[0]).toBe("a\t2\t66.67%");
    });
});

describe("developer codecs", () => {
    it("decodes URLs and strips tracking parameters", () => {
        expect(urlDecode("a%20b+c%C3%A9", { plus: "true" })).toBe("a b cé");
        expect(() => urlDecode("%E0%A4%A", {})).toThrow(/percent escape/);
        expect(removeUtm("Visit https://x.com/p?utm_source=a&id=2&utm_medium=b now")).toBe("Visit https://x.com/p?id=2 now");
        expect(cleanTrackingLinks("https://x.com/?fbclid=1&gclid=2&q=ok")).toBe("https://x.com/?q=ok");
        expect(cleanTrackingLinks("https://x.com/a?utm_source=z")).toBe("https://x.com/a");
    });
    it("parses and builds query strings", () => {
        expect(JSON.parse(parseQueryString("https://x.com/?a=1&b=two%20words&a=3"))).toEqual({ a: ["1", "3"], b: "two words" });
        expect(buildQueryString("q = hello world\npage=2", { spaces: "percent" })).toBe("q=hello%20world&page=2");
        expect(buildQueryString('{"tag":["a","b"]}', { base: "https://x.com/s" })).toBe("https://x.com/s?tag=a&tag=b");
    });
    it("encodes bytes as binary, octal, hex and code points", () => {
        expect(textToBinary("Hi", { separator: "space" })).toBe("01001000 01101001");
        expect(textToOctal("A", {})).toBe("101");
        expect(textToHex("é", { separator: "space", prefix: "0x", case: "upper" })).toBe("0xC3 0xA9");
        expect(textToAsciiCodes("Az", { base: "10", separator: "comma" })).toBe("65, 122");
        expect(hexToText("48 65 0x6c 6c 6f")).toBe("Hello");
        expect(() => hexToText("4")).toThrow(/even number/);
        expect(() => hexToText("zz")).toThrow(/0-9/);
        expect(() => hexToText("ff")).toThrow(/UTF-8/);
    });
    it("decodes Base64 and round-trips Base32, Base58 and Ascii85", () => {
        expect(base64Decode("SGVsbG8gw6k=")).toBe("Hello é");
        expect(base64Decode("SGk")).toBe("Hi");
        expect(() => base64Decode("@@@")).toThrow(/Base64/);
        expect(base32Codec("foobar", { mode: "encode" })).toBe("MZXW6YTBOI======");
        expect(base32Codec("mzxw6ytboi", { mode: "decode" })).toBe("foobar");
        expect(base58Base85Codec("hello world", { encoding: "base58", mode: "encode" })).toBe("StV1DL6CwTryKyV");
        expect(base58Base85Codec("StV1DL6CwTryKyV", { encoding: "base58", mode: "decode" })).toBe("hello world");
        expect(new TextDecoder().decode(ascii85Decode(ascii85Encode(new TextEncoder().encode("Man is d"))))).toBe("Man is d");
        expect(ascii85Encode(new TextEncoder().encode("Man "))).toBe("9jqo^");
        expect(ascii85Encode(new Uint8Array(4))).toBe("z");
    });
    it("escapes and inspects unicode", () => {
        expect(unicodeEscape("é😀", { mode: "escape", style: "js" })).toBe("\\u00E9\\uD83D\\uDE00");
        expect(unicodeEscape("é", { mode: "escape", style: "es6" })).toBe("\\u{E9}");
        expect(unicodeEscape("\\u00e9 \\u{1F600} U+0041", { mode: "unescape" })).toBe("é 😀 A");
        expect(unicodeCodePoints("A😀", { format: "u+" })).toBe("U+0041 U+1F600");
        expect(inspectCharacters("é")).toContain("UTF-8 C3 A9");
    });
    it("escapes strings for several formats", () => {
        expect(escapeString('a"b\n', { format: "json" })).toBe('a\\"b\\n');
        expect(escapeString('a\\"b\\n', { format: "json", mode: "unescape" })).toBe('a"b\n');
        expect(escapeString("<a href='x'>", { format: "html" })).toBe("&lt;a href=&#39;x&#39;&gt;");
        expect(escapeString("O'Brien", { format: "sql" })).toBe("O''Brien");
        expect(escapeString('a,"b"', { format: "csv" })).toBe('"a,""b"""');
        expect(escapeRegex("a.b*c?", {})).toBe("a\\.b\\*c\\?");
    });
    it("minifies CSS, SQL and HTML without touching strings", () => {
        expect(minifyCss("/* c */ a { color : red ; margin: 0px 0.5em; }\n b::before { content: ' /* x */ '; }")).toBe("a{color:red;margin:0 .5em}b::before{content:' /* x */ '}");
        expect(minifyCss("a { width: calc(1px + 2px); }")).toBe("a{width:calc(1px + 2px)}");
        expect(minifyCss("nav :hover { content: ' :x' ; }")).toBe("nav :hover{content:' :x'}");
        expect(minifySql("SELECT *  -- all\nFROM t\nWHERE name = 'a  -- b'  /* x */ ;")).toBe("SELECT * FROM t WHERE name='a  -- b';");
        expect(minifyHtml("<div>\n  <p> hi </p>\n  <!-- c -->\n  <pre>  keep  </pre>\n</div>", {})).toBe("<div><p> hi </p><pre>  keep  </pre></div>");
    });
    it("generates TypeScript types from JSON", () => {
        const ts = jsonToTypescript('{"id":1,"tags":["a"],"users":[{"name":"x","age":2},{"name":"y"}]}', { name: "Root" });
        expect(ts).toContain("export interface User {\n    name: string;\n    age?: number;\n}");
        expect(ts).toContain("tags: string[];");
        expect(ts).toContain("users: User[];");
        expect(() => jsonToTypescript("{", {})).toThrow(/Invalid JSON/);
    });
    it("makes branch names, parses semver and chmod", () => {
        expect(gitBranchName("Fix: Login button crashes!", { type: "fix", ticket: "WU-12" })).toBe("fix/WU-12-fix-login-button-crashes");
        expect(row(parseSemver("v1.2.3-beta.1+b5"), "Pre-release")).toBe("beta.1");
        expect(() => parseSemver("1.2")).toThrow(/semantic version/);
        expect(row(chmod("755"), "Symbolic")).toBe("rwxr-xr-x");
        expect(row(chmod("rw-r--r--"), "Octal")).toBe("644");
        expect(row(chmod("4755"), "Symbolic")).toBe("rwsr-xr-x");
        expect(() => chmod("999")).toThrow(/octal mode/);
    });
    it("converts punycode and looks up ports", () => {
        expect(punycodeConvert("münchen.de", { mode: "encode" })).toBe("xn--mnchen-3ya.de");
        expect(punycodeConvert("xn--mnchen-3ya.de", { mode: "auto" })).toBe("münchen.de");
        expect(punycodeConvert("bücher.example", { mode: "encode" })).toBe("xn--bcher-kva.example");
        expect(commonPorts("5432")).toContain("PostgreSQL");
        expect(commonPorts("redis")).toContain("6379");
    });
});
