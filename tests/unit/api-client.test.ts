import { describe, expect, it } from "vitest";
import {
    type ApiRequest,
    buildRequest,
    buildUrl,
    encodeFormBody,
    normalizeUrl,
    paramsFromUrl,
    prettyBody,
    statusTone,
    toCurl,
} from "@/lib/api-client";

const base: ApiRequest = { method: "GET", url: "https://api.example.com/items", params: [], headers: [], bodyType: "none", body: "" };

describe("normalizeUrl / buildUrl", () => {
    it("adds https when no scheme is given", () => {
        expect(normalizeUrl("  api.example.com/x ")).toBe("https://api.example.com/x");
        expect(normalizeUrl("http://localhost:3000")).toBe("http://localhost:3000");
    });

    it("appends only enabled, named params and keeps existing ones", () => {
        const url = buildUrl("https://a.test/p?x=1", [
            { key: "q", value: "a b", enabled: true },
            { key: "off", value: "1", enabled: false },
            { key: " ", value: "blank", enabled: true },
        ]);
        expect(url).toBe("https://a.test/p?x=1&q=a+b");
    });

    it("splits a pasted URL into base and params", () => {
        expect(paramsFromUrl("https://a.test/p?x=1&y=two")).toEqual({
            base: "https://a.test/p",
            params: [
                { key: "x", value: "1", enabled: true },
                { key: "y", value: "two", enabled: true },
            ],
        });
    });
});

describe("buildRequest", () => {
    it("rejects an empty or invalid URL with a readable message", () => {
        expect(() => buildRequest({ ...base, url: "" })).toThrow(/Enter a URL/);
        expect(() => buildRequest({ ...base, url: "http://" })).toThrow(/not a valid URL/);
    });

    it("never sends a body with GET", () => {
        const built = buildRequest({ ...base, bodyType: "json", body: '{"a":1}' });
        expect(built.init.body).toBeUndefined();
    });

    it("sets a JSON content type unless one was given, and validates JSON", () => {
        const built = buildRequest({ ...base, method: "POST", bodyType: "json", body: '{"a":1}' });
        expect(built.init.headers["Content-Type"]).toBe("application/json");

        const custom = buildRequest({
            ...base,
            method: "POST",
            bodyType: "json",
            body: "{}",
            headers: [{ key: "content-type", value: "application/vnd.api+json", enabled: true }],
        });
        expect(custom.init.headers).toEqual({ "content-type": "application/vnd.api+json" });

        expect(() => buildRequest({ ...base, method: "POST", bodyType: "json", body: "{bad" })).toThrow(/JSON body is invalid/);
    });

    it("url-encodes form bodies written one pair per line", () => {
        expect(encodeFormBody("name=Ada Lovelace\n\nrole=dev=ops\nflag")).toBe("name=Ada+Lovelace&role=dev%3Dops&flag=");
    });
});

describe("toCurl", () => {
    it("quotes values safely for the shell", () => {
        const curl = toCurl({
            ...base,
            method: "POST",
            bodyType: "json",
            body: `{"msg":"it's"}`,
            headers: [{ key: "Authorization", value: "Bearer t", enabled: true }],
        });
        expect(curl).toBe(
            [
                "curl",
                "-X POST",
                "'https://api.example.com/items'",
                "-H 'Authorization: Bearer t'",
                "-H 'Content-Type: application/json'",
                `--data-raw '{"msg":"it'\\''s"}'`,
            ].join(" \\\n  "),
        );
    });

    it("omits -X for GET", () => {
        expect(toCurl(base)).toBe("curl \\\n  'https://api.example.com/items'");
    });
});

describe("prettyBody / statusTone", () => {
    it("pretty-prints JSON and leaves other text alone", () => {
        expect(prettyBody('{"a":[1]}', "application/json")).toEqual({ text: '{\n  "a": [\n    1\n  ]\n}', language: "json" });
        expect(prettyBody("{not json", "text/plain")).toEqual({ text: "{not json", language: "text" });
        expect(prettyBody("hello", null).language).toBe("text");
    });

    it("classifies status codes", () => {
        expect([101, 204, 302, 404, 503].map(statusTone)).toEqual(["info", "success", "redirect", "client-error", "server-error"]);
    });
});
