import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { runCatalogTool } from "@/lib/catalog/ops";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import {
    MAX_URL_LENGTH,
    URL_PARSER_SAMPLES,
    formatParsedUrlJson,
    formatParsedUrlReport,
    parseUrl,
    parseUrlOptionsFromFields,
    rebuildUrlWithQueryParams,
    validateUrlInput,
    validateUrlParserOptions,
} from "@/lib/url-parser";

describe("url-parser validation & options", () => {
    it("validates empty, whitespace, embedded space, and oversized URL inputs", () => {
        expect(validateUrlInput("  https://example.com/path  ")).toBe("https://example.com/path");
        expect(() => validateUrlInput("")).toThrow(/Enter a URL to parse/);
        expect(() => validateUrlInput("   \n\t ")).toThrow(/Enter a URL to parse/);
        expect(() => validateUrlInput("https://example.com/bad url")).toThrow(/cannot contain spaces/i);
        expect(() => validateUrlInput("https://example.com/" + "a".repeat(MAX_URL_LENGTH))).toThrow(/exceeds/);
        expect(() => validateUrlInput(123 as never)).toThrow(/must be text/);
    });

    it("validates options and parses catalog field flags", () => {
        expect(validateUrlParserOptions({ defaultScheme: "strict", sortParams: true })).toEqual({
            defaultScheme: "strict",
            sortParams: true,
        });
        expect(() => validateUrlParserOptions({ defaultScheme: "ftp" as never })).toThrow(/Unsupported default scheme/);
        expect(parseUrlOptionsFromFields({ defaultScheme: "strict", sortParams: "1" })).toEqual({
            defaultScheme: "strict",
            sortParams: true,
        });
    });
});

describe("parseUrl extraction & edge cases", () => {
    it("extracts protocol, origin, host, port, path segments, duplicate query params, and hash", () => {
        const res = parseUrl(URL_PARSER_SAMPLES[0].url);
        expect(res.assumedScheme).toBe(false);
        expect(res.scheme).toBe("https");
        expect(res.protocol).toBe("https:");
        expect(res.origin).toBe("https://api.example.com:8443");
        expect(res.host).toBe("api.example.com:8443");
        expect(res.hostname).toBe("api.example.com");
        expect(res.port).toBe("8443");
        expect(res.effectivePort).toBe("8443");
        expect(res.isDefaultPort).toBe(false);
        expect(res.pathSegments).toEqual(["v2", "users", "42", "report.json"]);
        expect(res.fileExtension).toBe("json");
        expect(res.queryParams.map((p) => `${p.key}=${p.value}`)).toEqual([
            "include=profile",
            "tag=web",
            "tag=dev",
            "sort=asc",
        ]);
        expect(res.hash).toBe("#summary");
        expect(res.fragment).toBe("summary");
    });

    it("assumes https:// for scheme-less URLs and protocol-relative URLs unless strict mode is enabled", () => {
        const local = parseUrl("localhost:3000/api/health?verbose=1");
        expect(local.assumedScheme).toBe(true);
        expect(local.href).toBe("https://localhost:3000/api/health?verbose=1");
        expect(local.hostname).toBe("localhost");
        expect(local.port).toBe("3000");

        const protoRel = parseUrl("//cdn.example.com/assets/app.js");
        expect(protoRel.assumedScheme).toBe(true);
        expect(protoRel.href).toBe("https://cdn.example.com/assets/app.js");

        expect(() => parseUrl("example.com/docs", { defaultScheme: "strict" })).toThrow(/must include a scheme/i);
        expect(() => parseUrl("//cdn.example.com/app.js", { defaultScheme: "strict" })).toThrow(/missing a scheme/i);
        expect(() => parseUrl("/api/users")).toThrow(/full URL with a hostname/i);
        expect(() => parseUrl("notahost")).toThrow(/complete hostname/i);
    });

    it("handles IPv6 literals, non-hierarchical schemes, empty query values, and embedded credentials", () => {
        const ipv6 = parseUrl("http://[2001:db8::1]:8080/metrics?flag");
        expect(ipv6.hostname).toBe("[2001:db8::1]");
        expect(ipv6.port).toBe("8080");
        expect(ipv6.queryParams[0]).toMatchObject({ key: "flag", value: "", hasEquals: false });

        const mailto = parseUrl("mailto:team@example.com?subject=Web%20Utils");
        expect(mailto.scheme).toBe("mailto");
        expect(mailto.origin).toBeNull();
        expect(mailto.queryParams[0]).toMatchObject({ key: "subject", value: "Web Utils" });

        const creds = parseUrl("https://alice:secret@db.example.com/panel");
        expect(creds.hasCredentials).toBe(true);
        expect(creds.username).toBe("alice");
        expect(creds.effectivePort).toBe("443");
        expect(creds.isDefaultPort).toBe(true);

        expect(() => parseUrl("https://example.com:99999/bad")).toThrow(/Could not parse/);
        expect(() => parseUrl("https:///missing-host")).toThrow(/missing a hostname/i);
        expect(() => parseUrl("https://:8080/bad")).toThrow(/Could not parse|valid hostname/);
        expect(() => parseUrl("http://[:::1]/")).toThrow(/Could not parse/);
    });

    it("sorts query parameters, rebuilds URLs cleanly, and formats text/JSON reports", () => {
        const sorted = parseUrl("https://example.com/search?z=2&a=1&m=mid", { sortParams: true });
        expect(sorted.normalizedHref).toBe("https://example.com/search?a=1&m=mid&z=2");
        expect(sorted.queryParams.map((p) => p.key)).toEqual(["a", "m", "z"]);

        const rebuilt = rebuildUrlWithQueryParams(sorted, [
            { key: "a", value: "1" },
            { key: "z", value: "2" },
        ]);
        expect(rebuilt).toBe("https://example.com/search?a=1&z=2");

        const report = formatParsedUrlReport(sorted);
        expect(report).toContain("href: https://example.com/search?z=2&a=1&m=mid");
        expect(report).toContain("  - a: 1");

        const json = JSON.parse(formatParsedUrlJson(sorted));
        expect(json.href).toBe("https://example.com/search?a=1&m=mid&z=2");
        expect(json.queryParams).toHaveLength(3);
    });

    it("runs cleanly through runCatalogTool", async () => {
        const out = await runCatalogTool("url-parser", {
            files: [],
            text: "https://example.com/docs?page=2#install",
            fields: {},
        });
        expect(out.text).toContain("host: example.com");
        expect(out.text).toContain("pathname: /docs");
        expect(out.text).toContain("  - page: 2");

        await expect(runCatalogTool("url-parser", { files: [], text: "", fields: {} })).rejects.toThrow(
            /Enter a URL to parse/,
        );
    });

    it("registers url-parser as an implemented non-thin catalog route", () => {
        expect(IMPLEMENTED_CATALOG_SLUGS.has("url-parser")).toBe(true);
        expect(isThinCatalogPath("/url-parser")).toBe(false);
    });
});
