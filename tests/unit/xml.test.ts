import { describe, expect, it } from "vitest";
import { checkXmlStructure, formatXml } from "@/lib/xml";

describe("formatXml", () => {
    it("indents nested elements and keeps text-only elements on one line", () => {
        expect(formatXml('<?xml version="1.0"?><root><item id="1"><name>A</name></item><empty/></root>')).toBe(
            ['<?xml version="1.0"?>', "<root>", '  <item id="1">', "    <name>A</name>", "  </item>", "  <empty/>", "</root>"].join("\n")
        );
    });

    it("does not split on > inside attribute values", () => {
        expect(formatXml('<a title="x > y"><b/></a>')).toBe('<a title="x > y">\n  <b/>\n</a>');
    });

    it("preserves comments and CDATA", () => {
        expect(formatXml("<a><!-- note --><![CDATA[<raw>]]></a>")).toBe("<a>\n  <!-- note -->\n  <![CDATA[<raw>]]>\n</a>");
    });

    it("keeps empty element pairs together", () => {
        expect(formatXml("<a><b></b></a>")).toBe("<a>\n  <b></b>\n</a>");
    });

    it("re-indents already formatted input without drifting", () => {
        const once = formatXml("<svg><g><path d='M0 0'/></g></svg>");
        expect(formatXml(once)).toBe(once);
    });
});

describe("checkXmlStructure", () => {
    it.each([
        ['<?xml version="1.0"?><!-- c --><!DOCTYPE r><r a="x>y"><b/><![CDATA[<not a tag>]]></r>', null],
        ["<a><b></a>", /Expected <\/b> but found <\/a>/],
        ["<a>", /<a> is never closed/],
        ["</a>", /Unexpected <\/a>/],
        ["<a/><b/>", /More than one root/],
        ["text<a/>", /Text outside the root/],
        ["<a/>tail", /Text after the root/],
        ["<a><!-- open </a>", /Unterminated comment/],
        ["", /no root element/],
    ])("%s", (xml, expected) => {
        const result = checkXmlStructure(xml);
        if (expected === null) expect(result).toBeNull();
        else expect(result).toMatch(expected);
    });
});
