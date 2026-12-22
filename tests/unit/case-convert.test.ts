import { describe, expect, it } from "vitest";
import { CASE_MODES, convertCase, isIdentifierMode, splitWords, type CaseMode } from "@/lib/case-convert";

describe("splitWords", () => {
    it("splits on separators, camel humps and acronyms", () => {
        expect(splitWords("hello_world-foo.bar/baz qux")).toEqual(["hello", "world", "foo", "bar", "baz", "qux"]);
        expect(splitWords("fooBarBaz")).toEqual(["foo", "Bar", "Baz"]);
        expect(splitWords("XMLHttpRequest")).toEqual(["XML", "Http", "Request"]);
        expect(splitWords("parseURL")).toEqual(["parse", "URL"]);
    });

    it("keeps digits attached and splits before a capital after a digit", () => {
        expect(splitWords("utf8 encoder")).toEqual(["utf8", "encoder"]);
        expect(splitWords("item2Name")).toEqual(["item2", "Name"]);
        expect(splitWords("version 1.2.3")).toEqual(["version", "1", "2", "3"]);
    });

    it("handles Unicode letters and apostrophes", () => {
        expect(splitWords("café crème brûlée")).toEqual(["café", "crème", "brûlée"]);
        expect(splitWords("Привет мир")).toEqual(["Привет", "мир"]);
        expect(splitWords("don't stop")).toEqual(["dont", "stop"]);
        expect(splitWords("  ¿¡ !!  ")).toEqual([]);
    });
});

describe("convertCase", () => {
    it("returns empty output for empty input in every mode", () => {
        for (const mode of CASE_MODES) expect(convertCase("", mode)).toBe("");
    });

    it("rejects unknown modes", () => {
        expect(() => convertCase("x", "shout" as CaseMode)).toThrow(/Unknown case mode/);
    });

    it("upper and lower case keep spacing and handle Unicode", () => {
        expect(convertCase("Hello, World! straße", "upper")).toBe("HELLO, WORLD! STRASSE");
        expect(convertCase("ÀÉÎ Ω", "lower")).toBe("àéî ω");
        expect(convertCase("istanbul", "upper", { locale: "tr" })).toBe("İSTANBUL");
        expect(convertCase("line one\n  line two", "upper")).toBe("LINE ONE\n  LINE TWO");
    });

    it("title case lowercases minor words except first and last", () => {
        expect(convertCase("the lord of the rings", "title")).toBe("The Lord of the Rings");
        expect(convertCase("what are you looking at", "title")).toBe("What Are You Looking At");
        expect(convertCase("star wars: a new hope", "title")).toBe("Star Wars: A New Hope");
        expect(convertCase("a well-known story", "title")).toBe("A Well-Known Story");
        expect(convertCase('"quoted" words', "title")).toBe('"Quoted" Words');
    });

    it("title case preserves acronyms unless the input is all caps", () => {
        expect(convertCase("using NASA data on the iPhone", "title")).toBe("Using NASA Data on the iPhone");
        expect(convertCase("using NASA data", "title", { preserveAcronyms: false })).toBe("Using Nasa Data");
        expect(convertCase("THE QUICK BROWN FOX", "title")).toBe("The Quick Brown Fox");
        expect(convertCase("élan vital", "title")).toBe("Élan Vital");
    });

    it("sentence case capitalises each sentence and the pronoun I", () => {
        expect(convertCase("hello THERE. how are you? i am fine!", "sentence", { preserveAcronyms: false })).toBe(
            "Hello there. How are you? I am fine!",
        );
        expect(convertCase("HELLO THERE. HOW ARE YOU?", "sentence")).toBe("Hello there. How are you?");
        expect(convertCase("first line\nsecond line", "sentence")).toBe("First line\nSecond line");
        expect(convertCase("we use the NASA API. i'm sure", "sentence")).toBe("We use the NASA API. I'm sure");
        expect(convertCase("3 apples. ok", "sentence")).toBe("3 apples. Ok");
    });

    it("converts to identifier cases", () => {
        const input = "Hello world from XMLHttpRequest";
        expect(convertCase(input, "camel")).toBe("helloWorldFromXmlHttpRequest");
        expect(convertCase(input, "pascal")).toBe("HelloWorldFromXmlHttpRequest");
        expect(convertCase(input, "snake")).toBe("hello_world_from_xml_http_request");
        expect(convertCase(input, "kebab")).toBe("hello-world-from-xml-http-request");
        expect(convertCase(input, "constant")).toBe("HELLO_WORLD_FROM_XML_HTTP_REQUEST");
        expect(convertCase(input, "dot")).toBe("hello.world.from.xml.http.request");
        expect(convertCase(input, "path")).toBe("hello/world/from/xml/http/request");
    });

    it("converts between identifier styles and keeps one result per line", () => {
        expect(convertCase("user_id\nfirstName\nlast-name", "camel")).toBe("userId\nfirstName\nlastName");
        expect(convertCase("MAX_RETRY_COUNT", "pascal")).toBe("MaxRetryCount");
        expect(convertCase("api.v2.endpoint", "constant")).toBe("API_V2_ENDPOINT");
        expect(convertCase("a\r\nb c", "snake")).toBe("a\r\nb_c");
    });

    it("handles accents and punctuation-only input in identifier modes", () => {
        expect(convertCase("Crème Brûlée", "kebab")).toBe("crème-brûlée");
        expect(convertCase("Crème Brûlée", "kebab", { stripAccents: true })).toBe("creme-brulee");
        expect(convertCase("!!! ???", "snake")).toBe("");
        expect(convertCase("  padded  ", "camel")).toBe("padded");
    });

    it("classifies identifier modes", () => {
        expect(isIdentifierMode("camel")).toBe(true);
        expect(isIdentifierMode("title")).toBe(false);
    });
});
