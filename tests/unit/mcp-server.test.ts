import { describe, expect, it } from "vitest";
import { MCP_PROTOCOL_VERSION, SERVER_INFO, TOOLS, changeCase, handleMcpMessage } from "@/lib/mcp/server";

let nextId = 1;
const call = (method: string, params?: Record<string, unknown>) => handleMcpMessage({ jsonrpc: "2.0", id: nextId++, method, params });

async function tool(name: string, args: Record<string, unknown>) {
    const res = (await call("tools/call", { name, arguments: args })) as { result: { content: { text: string }[]; isError: boolean } };
    return { text: res.result.content[0].text, isError: res.result.isError };
}

describe("protocol", () => {
    it("initializes, echoing a supported protocol version", async () => {
        const res = (await call("initialize", { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "t", version: "1" } })) as {
            result: { protocolVersion: string; serverInfo: unknown; capabilities: unknown };
        };
        expect(res.result.protocolVersion).toBe("2025-03-26");
        expect(res.result.serverInfo).toEqual(SERVER_INFO);
        expect(res.result.capabilities).toEqual({ tools: { listChanged: false } });
    });

    it("answers with its own version for an unknown one", async () => {
        const res = (await call("initialize", { protocolVersion: "1999-01-01" })) as { result: { protocolVersion: string } };
        expect(res.result.protocolVersion).toBe(MCP_PROTOCOL_VERSION);
    });

    it("returns null for notifications and answers ping", async () => {
        expect(await handleMcpMessage({ jsonrpc: "2.0", method: "notifications/initialized" })).toBeNull();
        expect(await call("ping")).toMatchObject({ result: {} });
    });

    it("reports invalid requests and unknown methods as JSON-RPC errors", async () => {
        expect(await handleMcpMessage({ hello: 1 })).toMatchObject({ error: { code: -32600 } });
        expect(await call("resources/list")).toMatchObject({ error: { code: -32601 } });
        expect(await call("tools/call", { name: "nope" })).toMatchObject({ error: { code: -32602 } });
    });

    it("lists every tool with an object input schema and read-only hint", async () => {
        const res = (await call("tools/list")) as { result: { tools: { name: string; inputSchema: { type: string }; annotations: { readOnlyHint: boolean } }[] } };
        expect(res.result.tools.map((t) => t.name)).toEqual(TOOLS.map((t) => t.name));
        for (const t of res.result.tools) {
            expect(t.inputSchema.type).toBe("object");
            expect(t.annotations.readOnlyHint).toBe(true);
        }
    });
});

describe("tools", () => {
    it("base64 round-trips unicode and accepts base64url without padding", async () => {
        const enc = await tool("base64_encode", { text: "héllo 👋" });
        expect((await tool("base64_decode", { base64: enc.text })).text).toBe("héllo 👋");
        expect((await tool("base64_decode", { base64: "aGk" })).text).toBe("hi");
    });

    it("hashes with SHA-256 by default", async () => {
        expect((await tool("hash_text", { text: "abc" })).text).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
        expect((await tool("hash_text", { text: "abc", algorithm: "MD5" })).isError).toBe(true);
    });

    it("generates the requested number of v4 UUIDs", async () => {
        const out = (await tool("generate_uuid", { count: 3 })).text.split("\n");
        expect(out).toHaveLength(3);
        for (const u of out) expect(u).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
        expect((await tool("generate_uuid", { count: 0 })).isError).toBe(true);
    });

    it("formats JSON and XML and reports invalid input as a tool error", async () => {
        expect((await tool("format_json", { json: '{"a":[1,2]}' })).text).toBe('{\n  "a": [\n    1,\n    2\n  ]\n}');
        expect((await tool("format_json", { json: "{oops" })).isError).toBe(true);
        expect((await tool("format_json", { json: "{a: 1, b: 'x',}", repair: true })).text).toBe('{\n  "a": 1,\n  "b": "x"\n}');
        expect((await tool("format_xml", { xml: "<a><b>1</b></a>" })).text).toContain("\n  <b>1</b>\n");
        expect((await tool("format_xml", { xml: "<a><b></a>" })).isError).toBe(true);
    });

    it("converts between JSON, YAML and CSV", async () => {
        expect((await tool("convert_data", { input: '{"a":1}', conversion: "json-to-yaml" })).text.trim()).toBe("a: 1");
        expect(JSON.parse((await tool("convert_data", { input: "n,v\nx,1", conversion: "csv-to-json" })).text)).toEqual([{ n: "x", v: "1" }]);
        expect((await tool("convert_data", { input: "x", conversion: "xml-to-json" })).isError).toBe(true);
    });

    it("url-encodes and decodes", async () => {
        expect((await tool("url_encode", { text: "a b&c" })).text).toBe("a%20b%26c");
        expect((await tool("url_encode", { text: "a+b%26c", mode: "decode" })).text).toBe("a b&c");
        expect((await tool("url_encode", { text: "%E0%A4%A", mode: "decode" })).isError).toBe(true);
    });

    it("converts timestamps in seconds, milliseconds and ISO", async () => {
        expect(JSON.parse((await tool("convert_timestamp", { value: "0" })).text)).toMatchObject({ iso: "1970-01-01T00:00:00.000Z", unit: "seconds" });
        expect(JSON.parse((await tool("convert_timestamp", { value: "1700000000000" })).text)).toMatchObject({ unixSeconds: 1700000000, unit: "milliseconds" });
        expect(JSON.parse((await tool("convert_timestamp", { value: "2024-01-31T12:00:00Z" })).text)).toMatchObject({ unixSeconds: 1706702400 });
        expect((await tool("convert_timestamp", { value: "yesterday-ish" })).isError).toBe(true);
    });

    it("changes case", () => {
        expect(changeCase("parse HTTPResponse body", "camel")).toBe("parseHttpResponseBody");
        expect(changeCase("parseHTTPResponse", "snake")).toBe("parse_http_response");
        expect(changeCase("hello world", "pascal")).toBe("HelloWorld");
        expect(changeCase("hello-world", "constant")).toBe("HELLO_WORLD");
        expect(changeCase("hi. there", "sentence")).toBe("Hi. There");
    });

    it("counts text", async () => {
        const out = JSON.parse((await tool("count_text", { text: "One two. Three!\n\nFour" })).text);
        expect(out).toMatchObject({ words: 4, sentences: 2, paragraphs: 2, lines: 3 });
    });

    it("extracts email addresses", async () => {
        const out = await tool("extract_emails", { text: "Mail a@b.com, A@B.com and c@d.org.", sort: "alphabetical" });
        expect(out.text).toBe("a@b.com\nc@d.org");
        expect((await tool("extract_emails", { text: "no addresses" })).text).toBe("");
        expect((await tool("extract_emails", { text: "  " })).isError).toBe(true);
    });

    it("converts text to cursive Unicode styles", async () => {
        expect((await tool("to_cursive", { text: "Hello 2026" })).text).toBe("ℋℯ𝓁𝓁ℴ 2026");
        expect((await tool("to_cursive", { text: "Hello 2026", style: "bold-script", digits: "bold", caseMode: "lower" })).text).toBe("𝓱𝓮𝓵𝓵𝓸 𝟮𝟬𝟮𝟲");
        expect((await tool("to_cursive", { text: "  " })).isError).toBe(true);
        expect((await tool("to_cursive", { text: "Hi", style: "unknown" })).isError).toBe(true);
    });

    it("cleans an email list", async () => {
        const out = JSON.parse(
            (await tool("clean_email_list", {
                text: "Ada <Ada@Example.com>, ada@example.com; info@example.com bad@domain",
                removeRoleAddresses: true,
                sort: true,
            })).text,
        );
        expect(out.emails).toEqual(["ada@example.com"]);
        expect(out.invalid).toEqual(["bad@domain"]);
        expect(out.duplicatesRemoved).toBe(1);
        expect(out.roleRemoved).toBe(1);
        expect((await tool("clean_email_list", { text: "a@example.com", sort: "yes" })).isError).toBe(true);
    });

    it("generates a .gitignore file from templates and custom patterns", async () => {
        const out = await tool("generate_gitignore", {
            templates: ["node", "nextjs"],
            customPatterns: "*.local",
        });
        expect(out.text).toContain("node_modules/");
        expect(out.text).toContain("/.next/");
        expect(out.text).toContain("*.local");
        expect((await tool("generate_gitignore", { templates: ["unknown-lang"] })).isError).toBe(true);
        expect((await tool("generate_gitignore", { templates: [] })).isError).toBe(true);
    });

    it("encodes HTML entities", async () => {
        expect((await tool("encode_html_entities", { text: "<p>& © 🚀</p>" })).text).toBe(
            "&lt;p&gt;&amp; &copy; &#128640;&lt;/p&gt;",
        );
        expect(
            (await tool("encode_html_entities", {
                text: "&amp; <",
                format: "hex",
                preserveExistingEntities: true,
            })).text,
        ).toBe("&amp; &#x3C;");
        expect((await tool("encode_html_entities", { text: "" })).isError).toBe(true);
        expect((await tool("encode_html_entities", { text: "hi", format: "invalid" })).isError).toBe(true);
    });

    it("looks up ASCII characters and categories", async () => {
        const lookup = await tool("lookup_ascii", { query: "0x41" });
        expect(lookup.text).toContain("Decimal: 65");
        expect(lookup.text).toContain("Uppercase A");
        expect((await tool("lookup_ascii", { category: "digits" })).text).toContain("Digit 0");
        expect((await tool("lookup_ascii", { query: "200" })).isError).toBe(true);
        expect((await tool("lookup_ascii", { category: "extended" })).isError).toBe(true);
    });

    it("parses URLs into components and validates errors", async () => {
        const parsed = JSON.parse(
            (await tool("parse_url", { url: "https://example.com:8443/a/b?z=2&a=1#frag", sortParams: true })).text,
        );
        expect(parsed).toMatchObject({
            scheme: "https",
            hostname: "example.com",
            port: "8443",
            pathSegments: ["a", "b"],
            fragment: "frag",
        });
        expect(parsed.queryParams).toEqual([
            { key: "a", value: "1" },
            { key: "z", value: "2" },
        ]);
        expect((await tool("parse_url", { url: "example.com/a", defaultScheme: "strict" })).isError).toBe(true);
        expect((await tool("parse_url", { url: "" })).isError).toBe(true);
    });

    it("generates barcodes as SVG and rejects invalid digits", async () => {
        const out = JSON.parse(
            (await tool("generate_barcode", { value: "400638133393", format: "ean13" })).text,
        );
        expect(out.normalizedValue).toBe("4006381333931");
        expect(out.checkDigit).toBe("1");
        expect(out.totalModules).toBe(95);
        expect(out.svg).toContain("<svg");
        expect((await tool("generate_barcode", { value: "abc", format: "ean13" })).isError).toBe(true);
    });

    it("generates secret keys and rejects invalid options", async () => {
        const out = JSON.parse(
            (await tool("generate_secret_key", {
                format: "base64url",
                byteLength: 32,
                count: 2,
                prefix: "sk_test_",
            })).text,
        );
        expect(out.format).toBe("base64url");
        expect(out.byteLength).toBe(32);
        expect(out.bitLength).toBe(256);
        expect(out.keys).toHaveLength(2);
        expect(out.keys[0].key).toMatch(/^sk_test_[A-Za-z0-9_-]{43}$/);
        expect((await tool("generate_secret_key", { byteLength: 4 })).isError).toBe(true);
        expect((await tool("generate_secret_key", { format: "nope" })).isError).toBe(true);
    });

    it("generates Wi-Fi QR codes and validates credentials", async () => {
        const out = JSON.parse(
            (await tool("generate_wifi_qr", {
                ssid: "CafeGuest",
                password: "coffee-password",
                encryption: "WPA",
                hidden: true,
            })).text,
        );
        expect(out.payload).toBe("WIFI:T:WPA;S:CafeGuest;P:coffee-password;H:true;;");
        expect(out.svg).toContain("<svg");
        expect((await tool("generate_wifi_qr", { ssid: "CafeGuest", password: "short" })).isError).toBe(true);
        expect((await tool("generate_wifi_qr", { ssid: "" })).isError).toBe(true);
    });

    it("generates Diceware passphrases and rejects invalid counts", async () => {
        const out = JSON.parse(
            (await tool("generate_passphrase", {
                wordCount: 5,
                separator: "-",
                caseMode: "title",
                count: 2,
            })).text,
        );
        expect(out.wordlistSize).toBe(512);
        expect(out.passphrases).toHaveLength(2);
        expect(out.passphrases[0].words).toHaveLength(5);
        expect((await tool("generate_passphrase", { wordCount: 2 })).isError).toBe(true);
    });

    it("generates random passwords and passphrases and rejects bad options", async () => {
        const out = JSON.parse(
            (await tool("generate_password", { length: 20, count: 2, excludeAmbiguous: true })).text,
        );
        expect(out.mode).toBe("random");
        expect(out.passwords).toHaveLength(2);
        expect(out.passwords[0].value).toHaveLength(20);
        expect(out.passwords[0].value).not.toMatch(/[0Oo1lI]/);

        const phrase = JSON.parse(
            (await tool("generate_password", { mode: "passphrase", wordCount: 4 })).text,
        );
        expect(phrase.passwords[0].value.split("-")).toHaveLength(4);
        expect((await tool("generate_password", { length: 2 })).isError).toBe(true);
    });

    it("generates PINs and rejects impossible or out-of-range options", async () => {
        const out = JSON.parse(
            (await tool("generate_pin", {
                mode: "numeric",
                length: 6,
                groupSize: 3,
                separator: "dash",
                avoidSequential: true,
                count: 2,
            })).text,
        );
        expect(out.mode).toBe("numeric");
        expect(out.pins).toHaveLength(2);
        expect(out.pins[0].formatted).toMatch(/^\d{3}-\d{3}$/);
        expect((await tool("generate_pin", { length: 2 })).isError).toBe(true);
        expect((await tool("generate_pin", { length: 12, uniqueCharacters: true })).isError).toBe(true);
    });

    it("decodes a JWT without claiming to verify it", async () => {
        const b64url = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
        const token = `${b64url({ alg: "HS256", typ: "JWT" })}.${b64url({ sub: "42", exp: 1 })}.sig`;
        const out = JSON.parse((await tool("decode_jwt", { token })).text);
        expect(out).toMatchObject({ header: { alg: "HS256" }, payload: { sub: "42" }, expired: true, signatureVerified: false });
        expect((await tool("decode_jwt", { token: "a.b" })).isError).toBe(true);
    });

    it("rejects non-string arguments", async () => {
        expect((await tool("base64_encode", { text: 5 })).isError).toBe(true);
    });
});

describe("HTTP transport (lib/mcp/http.ts)", async () => {
    const { handleMcpHttp, default: worker } = await import("@/lib/mcp/http");
    const post = (body: unknown) =>
        handleMcpHttp(new Request("https://x/mcp", { method: "POST", headers: { "Content-Type": "application/json" }, body: typeof body === "string" ? body : JSON.stringify(body) }));

    it("answers a JSON-RPC request with JSON and CORS headers", async () => {
        const res = await post({ jsonrpc: "2.0", id: 1, method: "ping" });
        expect(res.status).toBe(200);
        expect(res.headers.get("Content-Type")).toBe("application/json");
        expect(res.headers.get("Access-Control-Allow-Origin")).toBe("*");
        expect(await res.json()).toEqual({ jsonrpc: "2.0", id: 1, result: {} });
    });

    it("acknowledges notifications with 202 and no body", async () => {
        const res = await post({ jsonrpc: "2.0", method: "notifications/initialized" });
        expect(res.status).toBe(202);
        expect(await res.text()).toBe("");
    });

    it("handles batches and rejects bad JSON", async () => {
        const res = await post([{ jsonrpc: "2.0", id: 1, method: "ping" }, { jsonrpc: "2.0", method: "notifications/initialized" }]);
        expect(await res.json()).toEqual([{ jsonrpc: "2.0", id: 1, result: {} }]);
        const bad = await post("{nope");
        expect(bad.status).toBe(400);
        expect(await bad.json()).toMatchObject({ error: { code: -32700 } });
    });

    it("refuses an SSE stream on GET but describes itself to a browser", async () => {
        expect((await handleMcpHttp(new Request("https://x/mcp", { headers: { Accept: "text/event-stream" } }))).status).toBe(405);
        expect(await (await handleMcpHttp(new Request("https://x/mcp"))).json()).toMatchObject({ name: "web-utils", endpoint: "/mcp" });
        expect((await handleMcpHttp(new Request("https://x/mcp", { method: "OPTIONS" }))).status).toBe(204);
    });

    it("sends every other path to the static assets", async () => {
        const seen: string[] = [];
        const env = { ASSETS: { fetch: async (r: Request) => (seen.push(new URL(r.url).pathname), new Response("asset")) } };
        expect(await (await worker.fetch(new Request("https://x/json-formatter"), env)).text()).toBe("asset");
        expect((await worker.fetch(new Request("https://x/mcp", { method: "POST", body: '{"jsonrpc":"2.0","id":1,"method":"ping"}' }), env)).status).toBe(200);
        expect(seen).toEqual(["/json-formatter"]);
    });
});
