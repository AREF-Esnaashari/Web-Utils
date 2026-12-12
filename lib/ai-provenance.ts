// Looks for the provenance markers that AI image generators and editors embed
// in files: C2PA Content Credentials, the IPTC "digital source type" in XMP,
// generator parameters in PNG text chunks, and generator names in EXIF.
//
// This reads metadata only. It cannot see invisible pixel watermarks, and
// metadata is easy to strip, so "no markers" never proves an image is not AI.

export type ImageFormat = "png" | "jpeg" | "webp" | "unknown";
export type Strength = "strong" | "hint";

export interface Finding {
    source: string;
    label: string;
    detail: string;
    strength: Strength;
}

export interface ProvenanceReport {
    format: ImageFormat;
    hasC2pa: boolean;
    findings: Finding[];
    /** Raw metadata text found (XMP, PNG text chunks), for the user to inspect. */
    metadata: { source: string; text: string }[];
    verdict: "ai-marked" | "possibly-ai" | "no-markers";
}

const latin1 = new TextDecoder("latin1");
const utf8 = new TextDecoder("utf-8");

/** Generator names as they appear in metadata. Order matters only for display. */
const GENERATORS: [RegExp, string][] = [
    [/adobe\s*firefly/i, "Adobe Firefly"],
    [/dall[\s·.-]?e/i, "DALL·E"],
    [/\bopenai\b|chatgpt|gpt-?image/i, "OpenAI"],
    [/midjourney/i, "Midjourney"],
    [/stable[\s-]?diffusion|\bsdxl\b|automatic1111/i, "Stable Diffusion"],
    [/comfyui/i, "ComfyUI"],
    [/invokeai/i, "InvokeAI"],
    [/novelai/i, "NovelAI"],
    [/\bimagen\b|google\s*(ai|gemini)|gemini/i, "Google Imagen / Gemini"],
    [/bing\s*image\s*creator|microsoft\s*designer/i, "Microsoft Designer / Bing Image Creator"],
    [/leonardo\.?ai/i, "Leonardo.Ai"],
    [/ideogram/i, "Ideogram"],
    [/runway(ml)?/i, "Runway"],
    [/\bflux(\.1)?\b|black\s*forest\s*labs/i, "FLUX"],
    [/meta\s*ai|\bemu\b/i, "Meta AI"],
    [/\bgrok\b|\bxai\b|aurora/i, "xAI Grok"],
];

const AI_SOURCE_TYPES: Record<string, string> = {
    trainedAlgorithmicMedia: "Created by a generative AI model",
    compositeWithTrainedAlgorithmicMedia: "Edited or composited with generative AI",
    algorithmicMedia: "Created by an algorithm (no training data)",
    compositeSynthetic: "Composite that includes synthetic elements",
};

export function detectFormat(b: Uint8Array): ImageFormat {
    if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "png";
    if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpeg";
    if (b.length >= 12 && latin1.decode(b.subarray(0, 4)) === "RIFF" && latin1.decode(b.subarray(8, 12)) === "WEBP") return "webp";
    return "unknown";
}

const u32be = (b: Uint8Array, o: number) => ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0;
const u32le = (b: Uint8Array, o: number) => (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0;

async function inflate(data: Uint8Array<ArrayBuffer>): Promise<Uint8Array> {
    const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
}

interface Collected {
    c2pa: Uint8Array[];
    xmp: string[];
    exif: Uint8Array[];
    text: { key: string; value: string }[];
}

async function collectPng(b: Uint8Array, out: Collected) {
    let o = 8;
    while (o + 12 <= b.length) {
        const len = u32be(b, o);
        const type = latin1.decode(b.subarray(o + 4, o + 8));
        const data = b.subarray(o + 8, o + 8 + len);
        o += 12 + len;
        if (type === "caBX") out.c2pa.push(data);
        else if (type === "eXIf") out.exif.push(data);
        else if (type === "tEXt" || type === "zTXt" || type === "iTXt") {
            const nul = data.indexOf(0);
            if (nul < 0) continue;
            const key = latin1.decode(data.subarray(0, nul));
            let value = "";
            try {
                if (type === "tEXt") value = latin1.decode(data.subarray(nul + 1));
                else if (type === "zTXt") value = latin1.decode(await inflate(data.slice(nul + 2)));
                else {
                    const compressed = data[nul + 1] === 1;
                    let p = nul + 3;
                    p = data.indexOf(0, p) + 1; // language tag
                    p = data.indexOf(0, p) + 1; // translated keyword
                    const body = data.slice(p);
                    value = utf8.decode(compressed ? await inflate(body) : body);
                }
            } catch {
                continue;
            }
            if (key === "XML:com.adobe.xmp") out.xmp.push(value);
            else out.text.push({ key, value });
        }
        if (type === "IEND") break;
    }
}

const XMP_HEADER = "http://ns.adobe.com/xap/1.0/\0";

function collectJpeg(b: Uint8Array, out: Collected) {
    let o = 2;
    while (o + 4 <= b.length && b[o] === 0xff) {
        const marker = b[o + 1];
        if (marker === 0xd9 || marker === 0xda) break; // EOI or start of scan: no more metadata
        if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
            o += 2;
            continue;
        }
        const len = (b[o + 2] << 8) | b[o + 3];
        const data = b.subarray(o + 4, o + 2 + len);
        o += 2 + len;
        if (marker === 0xe1) {
            const head = latin1.decode(data.subarray(0, XMP_HEADER.length));
            if (head === XMP_HEADER) out.xmp.push(utf8.decode(data.subarray(XMP_HEADER.length)));
            else if (head.startsWith("Exif\0")) out.exif.push(data.subarray(6));
        } else if (marker === 0xeb) {
            // APP11 carries JUMBF boxes; C2PA manifests are labelled "c2pa".
            if (latin1.decode(data).includes("c2pa")) out.c2pa.push(data);
        }
    }
}

function collectWebp(b: Uint8Array, out: Collected) {
    let o = 12;
    while (o + 8 <= b.length) {
        const type = latin1.decode(b.subarray(o, o + 4));
        const len = u32le(b, o + 4);
        const data = b.subarray(o + 8, o + 8 + len);
        o += 8 + len + (len & 1);
        if (type === "XMP ") out.xmp.push(utf8.decode(data));
        else if (type === "EXIF") out.exif.push(data);
        else if (type === "C2PA") out.c2pa.push(data);
    }
}

/** Printable ASCII runs of 4+ chars: enough to find EXIF Software / Make strings. */
function asciiStrings(b: Uint8Array): string[] {
    return latin1.decode(b).match(/[\x20-\x7e]{4,}/g) ?? [];
}

function generatorsIn(text: string): string[] {
    return GENERATORS.filter(([re]) => re.test(text)).map(([, name]) => name);
}

const snippet = (s: string, max = 160) => (s.length > max ? `${s.slice(0, max)}…` : s);

export async function inspectImage(bytes: Uint8Array): Promise<ProvenanceReport> {
    const format = detectFormat(bytes);
    const col: Collected = { c2pa: [], xmp: [], exif: [], text: [] };
    if (format === "png") await collectPng(bytes, col);
    else if (format === "jpeg") collectJpeg(bytes, col);
    else if (format === "webp") collectWebp(bytes, col);

    const findings: Finding[] = [];
    const add = (f: Finding) => {
        if (!findings.some((x) => x.source === f.source && x.label === f.label)) findings.push(f);
    };

    // C2PA Content Credentials.
    for (const block of col.c2pa) {
        const strings = asciiStrings(block).join(" ");
        add({
            source: "C2PA Content Credentials",
            label: "Signed provenance manifest present",
            detail: "The file carries a C2PA manifest. Open it in a Content Credentials verifier to check the signature and the full edit history.",
            strength: "strong",
        });
        for (const [type, meaning] of Object.entries(AI_SOURCE_TYPES)) {
            if (new RegExp(`digitalsourcetype/${type}\\b`, "i").test(strings)) {
                add({ source: "C2PA Content Credentials", label: meaning, detail: `digitalSourceType: ${type}`, strength: "strong" });
            }
        }
        for (const name of generatorsIn(strings)) {
            add({ source: "C2PA Content Credentials", label: `Generator: ${name}`, detail: "Named in the C2PA claim", strength: "strong" });
        }
    }

    // XMP (IPTC digital source type, CreatorTool, etc.).
    for (const xmp of col.xmp) {
        for (const [type, meaning] of Object.entries(AI_SOURCE_TYPES)) {
            if (new RegExp(`digitalsourcetype/${type}["'<\\s]`, "i").test(xmp)) {
                add({ source: "XMP (IPTC DigitalSourceType)", label: meaning, detail: `DigitalSourceType: ${type}`, strength: "strong" });
            }
        }
        const tool = xmp.match(/CreatorTool(?:="|>)([^"<]+)/i)?.[1];
        for (const name of generatorsIn(xmp)) {
            add({ source: "XMP", label: `Generator: ${name}`, detail: tool ? `CreatorTool: ${snippet(tool)}` : "Named in XMP metadata", strength: "hint" });
        }
    }

    // PNG text chunks written by Stable Diffusion front-ends and others.
    for (const { key, value } of col.text) {
        const k = key.toLowerCase();
        if (k === "parameters" && /steps:\s*\d+/i.test(value)) {
            add({ source: `PNG text "${key}"`, label: "Stable Diffusion generation parameters", detail: snippet(value), strength: "strong" });
        } else if (k === "prompt" || k === "workflow") {
            add({ source: `PNG text "${key}"`, label: "ComfyUI workflow / prompt", detail: snippet(value), strength: "strong" });
        } else if (k === "invokeai_metadata" || k === "sd-metadata" || k === "dream") {
            add({ source: `PNG text "${key}"`, label: "InvokeAI generation metadata", detail: snippet(value), strength: "strong" });
        } else if (k === "comment" && /"steps"\s*:/.test(value) && /novelai/i.test(col.text.map((t) => t.value).join(" "))) {
            add({ source: `PNG text "${key}"`, label: "NovelAI generation parameters", detail: snippet(value), strength: "strong" });
        }
        for (const name of generatorsIn(`${key} ${value}`)) {
            add({ source: `PNG text "${key}"`, label: `Generator: ${name}`, detail: snippet(value), strength: "hint" });
        }
    }

    // EXIF Software / Make / ImageDescription strings.
    for (const exif of col.exif) {
        for (const s of asciiStrings(exif)) {
            for (const name of generatorsIn(s)) add({ source: "EXIF", label: `Generator: ${name}`, detail: snippet(s), strength: "hint" });
        }
    }

    const hasC2pa = col.c2pa.length > 0;
    const strongAi = findings.some((f) => f.strength === "strong" && !(f.source.startsWith("C2PA") && f.label.startsWith("Signed")));
    const verdict = strongAi ? "ai-marked" : findings.length > 0 ? "possibly-ai" : "no-markers";

    const metadata = [
        ...col.xmp.map((text) => ({ source: "XMP", text })),
        ...col.text.map(({ key, value }) => ({ source: `PNG text "${key}"`, text: value })),
    ];

    return { format, hasC2pa, findings, metadata, verdict };
}
