import { strFromU8, strToU8, unzipSync, zipSync } from "fflate";
import { describe, expect, it } from "vitest";
import { curlToCode, formatJavascript, minifyJavascript, parseCurl, shellSplit, typescriptToJavascript } from "@/lib/code-tools";
import { convertGeoFile, crc32, epubText, fileChecksums, parseGpx, parseKml, stripOfficeMetadata, viewGeojson } from "@/lib/file-tools";
import { buildSprite, inspectSvg, optimizeSvg, transformPath } from "@/lib/svg-tools";
import { asciiBanner, checkColorGamut, parseFeed, runRecipe } from "@/lib/text-utilities";
import { decodeCertificate, generateCsr, generateSshKey, parseDer, pemToDer } from "@/lib/x509";

describe("x509 and ssh", () => {
    it("generates a CSR that decodes back to its subject and SANs", async () => {
        const out = await generateCsr({ cn: "example.com", san: "www.example.com", o: "Acme", c: "us" });
        const csr = out.slice(0, out.indexOf("-----END CERTIFICATE REQUEST-----") + 33);
        const decoded = await decodeCertificate({ pem: csr });
        expect(decoded).toContain("Subject: C=US, O=Acme, CN=example.com");
        expect(decoded).toContain("DNS:example.com, DNS:www.example.com");
        expect(decoded).toContain("EC P-256");
        await expect(generateCsr({ cn: "" })).rejects.toThrow();
        await expect(generateCsr({ cn: "a.com", c: "USA" })).rejects.toThrow(/two-letter/);
    });
    it("rejects input without PEM blocks", async () => {
        await expect(decodeCertificate({ pem: "hello" })).rejects.toThrow(/PEM/);
        expect(pemToDer("-----BEGIN X-----\nAAEC\n-----END X-----")[0].der).toEqual(new Uint8Array([0, 1, 2]));
        expect(parseDer(new Uint8Array([0x30, 0x03, 0x02, 0x01, 0x05]))[0].children![0].bytes).toEqual(new Uint8Array([5]));
    });
    it("generates OpenSSH public keys", async () => {
        const ed = await generateSshKey({ type: "ed25519", comment: "me" });
        expect(ed).toMatch(/^ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI[A-Za-z0-9+/]+=* me\n/);
        expect(ed).toContain("-----BEGIN OPENSSH PRIVATE KEY-----");
        expect(ed).toMatch(/Fingerprint: SHA256:[A-Za-z0-9+/]{43}/);
    });
});

describe("code tools", () => {
    it("splits shell words and parses curl", () => {
        expect(shellSplit(`curl -H 'A: b c' "x\\"y" \\\n  z`)).toEqual(["curl", "-H", "A: b c", 'x"y', "z"]);
        const r = parseCurl(`curl https://a.io/x -u user:pw --json '{"a":1}'`);
        expect(r.method).toBe("POST");
        expect(r.headers).toContainEqual(["Authorization", `Basic ${btoa("user:pw")}`]);
        expect(() => parseCurl("wget x")).toThrow();
        expect(parseCurl("curl -G -d q=1 a.io").url).toBe("http://a.io?q=1");
    });
    it("emits code for each target", () => {
        const curl = `curl -X POST https://api.example.com/items -H 'Content-Type: application/json' -d '{"name":"pen"}'`;
        expect(curlToCode({ curl })).toContain(`method: "POST"`);
        expect(curlToCode({ curl, target: "python" })).toContain("requests.post(");
        expect(curlToCode({ curl, target: "python" })).toContain("json=json_data");
        expect(curlToCode({ curl, target: "go" })).toContain(`http.NewRequest("POST"`);
        expect(curlToCode({ curl, target: "php" })).toContain("CURLOPT_POSTFIELDS");
        expect(curlToCode({ curl, target: "axios" })).toContain(`method: "post"`);
    });
    it("converts, minifies and formats JavaScript", async () => {
        const js = await typescriptToJavascript({ code: "const n: number = 1;\ninterface A { b: string }\nexport function f(x: A): string { return x.b; }" });
        expect(js).not.toMatch(/interface|: number|: string/);
        expect(js).toContain("export function f(x)");
        const min = await minifyJavascript({ code: "// c\nfunction add(a, b) {\n  return a + b;\n}" });
        expect(min.split("\n")[0]).toBe("function add(a,b){return a+b}");
        expect(await formatJavascript({ code: "const a={b:1}", indent: "2", quotes: "single" })).toBe("const a = { b: 1 };\n");
        await expect(minifyJavascript({ code: "function (" })).rejects.toThrow(/Could not parse/);
    });
});

describe("text utilities", () => {
    it("draws banners", () => {
        const b = asciiBanner({ text: "HI", style: "hash" });
        expect(b.split("\n")).toHaveLength(5);
        expect(b.split("\n")[2]).toBe("##### #  #".replace("#  #", "  #"));
        expect(asciiBanner({ text: "a~" })).toContain("Shown as ? : ~");
    });
    it("runs crypto recipes", async () => {
        expect((await runRecipe({ input: "hi", recipe: "to-base64\nfrom-base64\nupper" })).split("\n")[0]).toBe("HI");
        expect((await runRecipe({ input: "abc", recipe: "sha256" })).split("\n")[0]).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
        expect((await runRecipe({ input: "a", recipe: "xor 0x01 | to-hex" })).split("\n")[0]).toBe("60");
        await expect(runRecipe({ input: "a", recipe: "bogus" })).rejects.toThrow(/unknown operation/);
    });
    it("checks colour gamuts", () => {
        const out = checkColorGamut({ colors: "#ff0000\ncolor(display-p3 1 0 0)" });
        expect(out).toMatch(/#ff0000\n  sRGB +inside/);
        expect(out).toMatch(/display-p3 1 0 0\)\n  sRGB +outside[^\n]*\n  Display P3 +inside/);
        expect(() => checkColorGamut({ colors: "blue-ish" })).toThrow();
    });
    it("parses RSS and Atom", () => {
        const rss = parseFeed(`<rss><channel><title>News</title><item><title>A &amp; B</title><link>https://x/1</link><description><![CDATA[<p>Hello</p>]]></description></item></channel></rss>`);
        expect(rss).toEqual({ title: "News", items: [{ title: "A & B", link: "https://x/1", date: "", summary: "Hello" }] });
        const atom = parseFeed(`<feed><title>Blog</title><entry><title>Post</title><link href="https://y"/><updated>2024</updated></entry></feed>`);
        expect(atom.items[0]).toMatchObject({ title: "Post", link: "https://y", date: "2024" });
        expect(() => parseFeed("<html/>")).toThrow();
    });
});

describe("svg tools", () => {
    it("optimises without breaking transforms", () => {
        const out = optimizeSvg(`<?xml version="1.0"?><!-- c --><svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="x" inkscape:version="1" viewBox="0 0 10 10"><metadata>m</metadata><g id="unused" transform="translate(1.23456 2)"><path d="M 1.00001 2 L 3.33333 4"/></g></svg>`);
        expect(out).toBe(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><g transform="translate(1.235 2)"><path d="M1 2L3.333 4"/></g></svg>`);
    });
    it("inspects and transforms", () => {
        expect(inspectSvg({ svg: `<svg viewBox="0 0 1 1"><script/><rect fill="#f00"/></svg>` })).toMatch(/contains <script>/);
        const t = transformPath({ d: "M0 0 h10 v10 z", scale: "2", translateX: "1" });
        expect(t.split("\n")[0]).toBe("M1 0L21 0L21 20Z");
        expect(t).toContain("Suggested viewBox: 1 0 20 20");
    });
    it("builds sprites", () => {
        const r = buildSprite([{ name: "Home Icon.svg", bytes: strToU8(`<svg viewBox="0 0 24 24"><path d="M0 0"/></svg>`) }]);
        expect(strFromU8(r.files![0].bytes)).toContain(`<symbol id="icon-home-icon" viewBox="0 0 24 24"><path d="M0 0"/></symbol>`);
    });
});

describe("file tools", () => {
    it("computes checksums", async () => {
        expect(crc32(strToU8("123456789")).toString(16)).toBe("cbf43926");
        const r = await fileChecksums([{ name: "a.txt", bytes: strToU8("abc") }], { expected: "BA7816BF8F01CFEA414140DE5DAE2223B00361A396177A9CB410FF61F20015AD" });
        expect(r.text).toContain("← matches");
        expect(r.text).toContain("The expected checksum matches.");
    });
    it("extracts EPUB text in spine order", () => {
        const epub = zipSync({
            mimetype: strToU8("application/epub+zip"),
            "META-INF/container.xml": strToU8(`<container><rootfiles><rootfile full-path="OEBPS/book.opf"/></rootfiles></container>`),
            "OEBPS/book.opf": strToU8(`<package><metadata><dc:title>My Book</dc:title></metadata><manifest><item id="b" href="two.xhtml"/><item id="a" href="one.xhtml"/></manifest><spine><itemref idref="a"/><itemref idref="b"/></spine></package>`),
            "OEBPS/one.xhtml": strToU8("<html><body><h1>One</h1><p>First &amp; best.</p></body></html>"),
            "OEBPS/two.xhtml": strToU8("<html><body><p>Second</p></body></html>"),
        });
        expect(epubText(epub)).toEqual({ title: "My Book", chapters: ["One\n\nFirst & best.", "Second"] });
        expect(() => epubText(strToU8("nope"))).toThrow();
    });
    it("strips Office metadata", () => {
        const docx = zipSync({
            "[Content_Types].xml": strToU8("<Types/>"),
            "docProps/core.xml": strToU8(`<cp:coreProperties><dc:creator>Jane Doe</dc:creator><dc:title>Plan</dc:title><cp:revision>4</cp:revision></cp:coreProperties>`),
            "docProps/app.xml": strToU8("<Properties><Company>Acme</Company></Properties>"),
        });
        const { bytes, removed } = stripOfficeMetadata(docx);
        const out = unzipSync(bytes);
        expect(strFromU8(out["docProps/core.xml"])).toBe("<cp:coreProperties></cp:coreProperties>");
        expect(strFromU8(out["docProps/app.xml"])).toBe("<Properties><Company></Company></Properties>");
        expect(removed).toEqual(expect.arrayContaining(["dc:creator: Jane Doe", "Company: Acme"]));
    });
    it("converts GPX, KML and GeoJSON", async () => {
        const gpx = `<gpx><wpt lat="1" lon="2"><name>Camp</name></wpt><trk><name>Walk</name><trkseg><trkpt lat="0" lon="0"><ele>5</ele></trkpt><trkpt lat="0" lon="1"/></trkseg></trk></gpx>`;
        const feats = parseGpx(gpx);
        expect(feats.map((f) => f.geometry.type)).toEqual(["Point", "LineString"]);
        expect(feats[1].geometry.coordinates).toEqual([[0, 0, 5], [1, 0]]);
        const kml = (await convertGeoFile([{ name: "t.gpx", bytes: strToU8(gpx) }], { to: "kml" })).files![0];
        expect(parseKml(strFromU8(kml.bytes)).map((f) => f.properties.name)).toEqual(["Camp", "Walk"]);
        const view = await viewGeojson([{ name: "t.gpx", bytes: strToU8(gpx) }]);
        expect(view.text).toContain("Line length: 111.20 km");
        expect(strFromU8(view.files![0].bytes)).toMatch(/^<svg/);
    });
});
