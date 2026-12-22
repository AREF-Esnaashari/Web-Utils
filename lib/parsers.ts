/**
 * DOM-free parsers and converters: JSON5, TOML, JSONPath, a small XML parser
 * with validation and an XPath subset, and a safe Markdown renderer and
 * formatter. Errors include a line and column where possible.
 */

type Opts = Record<string, string>;

function position(text: string, index: number): string {
    const before = text.slice(0, index);
    return `line ${before.split("\n").length}, column ${index - before.lastIndexOf("\n")}`;
}

// ---------------------------------------------------------------- JSON5

export function parseJson5(text: string): unknown {
    let i = 0;
    const fail = (msg: string): never => {
        throw new Error(`${msg} at ${position(text, i)}.`);
    };
    const ws = () => {
        for (;;) {
            if (/\s|\uFEFF/.test(text[i] ?? "")) i++;
            else if (text.startsWith("//", i)) {
                while (i < text.length && text[i] !== "\n") i++;
            } else if (text.startsWith("/*", i)) {
                const end = text.indexOf("*/", i + 2);
                if (end < 0) fail("Unclosed comment");
                i = end + 2;
            } else return;
        }
    };
    const str = (q: string): string => {
        i++;
        let out = "";
        while (i < text.length && text[i] !== q) {
            if (text[i] === "\\") {
                i++;
                const c = text[i];
                const map: Record<string, string> = { n: "\n", r: "\r", t: "\t", b: "\b", f: "\f", v: "\v", "0": "\0", "'": "'", '"': '"', "\\": "\\", "/": "/" };
                if (c === "u") {
                    const hex = text.slice(i + 1, i + 5);
                    if (!/^[0-9a-f]{4}$/i.test(hex)) fail("Bad \\u escape");
                    out += String.fromCharCode(parseInt(hex, 16));
                    i += 5;
                    continue;
                }
                if (c === "x") {
                    out += String.fromCharCode(parseInt(text.slice(i + 1, i + 3), 16));
                    i += 3;
                    continue;
                }
                if (c === "\n") {
                    i++;
                    continue;
                }
                out += map[c] ?? c;
                i++;
            } else if (text[i] === "\n") fail("Line break inside a string");
            else out += text[i++];
        }
        if (text[i] !== q) fail("Unclosed string");
        i++;
        return out;
    };
    const value = (): unknown => {
        ws();
        const c = text[i];
        if (c === "{") {
            i++;
            const obj: Record<string, unknown> = {};
            ws();
            while (text[i] !== "}") {
                ws();
                let key: string;
                if (text[i] === '"' || text[i] === "'") key = str(text[i]);
                else {
                    const m = /^[A-Za-z_$][\w$]*/.exec(text.slice(i));
                    if (!m) fail("Expected a property name");
                    key = m![0];
                    i += key.length;
                }
                ws();
                if (text[i] !== ":") fail("Expected ':'");
                i++;
                obj[key] = value();
                ws();
                if (text[i] === ",") {
                    i++;
                    ws();
                } else if (text[i] !== "}") fail("Expected ',' or '}'");
            }
            i++;
            return obj;
        }
        if (c === "[") {
            i++;
            const arr: unknown[] = [];
            ws();
            while (text[i] !== "]") {
                arr.push(value());
                ws();
                if (text[i] === ",") {
                    i++;
                    ws();
                } else if (text[i] !== "]") fail("Expected ',' or ']'");
            }
            i++;
            return arr;
        }
        if (c === '"' || c === "'") return str(c);
        const m = /^(?:[+-]?(?:Infinity|NaN|0x[0-9a-f]+|(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)|true|false|null)/i.exec(text.slice(i));
        if (!m) fail(i >= text.length ? "Unexpected end of input" : `Unexpected character "${c}"`);
        i += m![0].length;
        const t = m![0];
        if (t === "true") return true;
        if (t === "false") return false;
        if (t === "null") return null;
        if (/0x/i.test(t)) return (t.startsWith("-") ? -1 : 1) * parseInt(t.replace(/^[+-]/, ""), 16);
        return Number(t);
    };
    const result = value();
    ws();
    if (i < text.length) fail("Unexpected text after the value");
    return result;
}

export function json5ToJson(text: string, opts: Opts): string {
    if (!text.trim()) return "";
    const value = parseJson5(text);
    const indent = opts.indent === "0" ? 0 : opts.indent === "tab" ? "\t" : Number(opts.indent || 2);
    const out = JSON.stringify(value, (_, v) => (typeof v === "number" && !Number.isFinite(v) ? null : v), indent);
    return /Infinity|NaN/.test(text) ? `${out}\n\n// Note: Infinity and NaN are not valid JSON and became null.` : out;
}

// ---------------------------------------------------------------- TOML

function tomlValue(raw: string, lineNo: number): unknown {
    const s = raw.trim();
    const fail = (msg: string): never => {
        throw new Error(`Line ${lineNo}: ${msg}`);
    };
    if (s.startsWith('"""') || s.startsWith("'''")) return s.slice(3, -3).replace(/^\n/, "");
    if (s.startsWith('"')) {
        try {
            return JSON.parse(s);
        } catch {
            return fail(`bad string ${s}`);
        }
    }
    if (s.startsWith("'")) return s.slice(1, -1);
    if (s === "true" || s === "false") return s === "true";
    if (/^[+-]?(inf|nan)$/.test(s)) return s.includes("nan") ? Number.NaN : s.startsWith("-") ? -Infinity : Infinity;
    if (/^\d{4}-\d{2}-\d{2}([T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})?)?$|^\d{2}:\d{2}(:\d{2})?$/.test(s)) return s;
    if (/^[+-]?0x[0-9a-f_]+$/i.test(s)) return parseInt(s.replace(/_/g, ""), 16);
    if (/^[+-]?0o[0-7_]+$/i.test(s)) return parseInt(s.replace(/_|0o/gi, ""), 8);
    if (/^[+-]?0b[01_]+$/i.test(s)) return parseInt(s.replace(/_|0b/gi, ""), 2);
    if (/^[+-]?(\d[\d_]*)(\.\d[\d_]*)?([eE][+-]?\d+)?$/.test(s)) return Number(s.replace(/_/g, ""));
    if (s.startsWith("[")) return splitTop(s.slice(1, -1), lineNo).map((v) => tomlValue(v, lineNo));
    if (s.startsWith("{")) {
        const obj: Record<string, unknown> = {};
        for (const pair of splitTop(s.slice(1, -1), lineNo)) {
            const idx = pair.indexOf("=");
            if (idx < 0) fail(`expected key = value in inline table`);
            setPath(obj, keyPath(pair.slice(0, idx), lineNo), tomlValue(pair.slice(idx + 1), lineNo), lineNo);
        }
        return obj;
    }
    return fail(`cannot read value "${s}"`);
}

function splitTop(s: string, lineNo: number): string[] {
    const out: string[] = [];
    let depth = 0;
    let quote = "";
    let cur = "";
    for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (quote) {
            cur += c;
            if (c === "\\" && quote === '"') cur += s[++i] ?? "";
            else if (c === quote) quote = "";
            continue;
        }
        if (c === '"' || c === "'") quote = c;
        if (c === "[" || c === "{") depth++;
        if (c === "]" || c === "}") depth--;
        if (c === "#" && depth >= 0) {
            while (i < s.length && s[i] !== "\n") i++;
            continue;
        }
        if (c === "," && depth === 0) {
            if (cur.trim()) out.push(cur);
            cur = "";
        } else cur += c;
    }
    if (quote || depth !== 0) throw new Error(`Line ${lineNo}: unbalanced brackets or quotes.`);
    if (cur.trim()) out.push(cur);
    return out;
}

function keyPath(raw: string, lineNo: number): string[] {
    const parts: string[] = [];
    const re = /\s*(?:"((?:[^"\\]|\\.)*)"|'([^']*)'|([A-Za-z0-9_-]+))\s*(\.|$)/y;
    let m: RegExpExecArray | null;
    let pos = 0;
    while (pos < raw.length && (m = re.exec(raw))) {
        parts.push(m[1] !== undefined ? JSON.parse(`"${m[1]}"`) : m[2] ?? m[3]);
        pos = re.lastIndex;
        if (!m[4]) break;
    }
    if (!parts.length || raw.slice(pos).trim()) throw new Error(`Line ${lineNo}: invalid key "${raw.trim()}".`);
    return parts;
}

function setPath(root: Record<string, unknown>, path: string[], value: unknown, lineNo: number) {
    let node = root;
    path.slice(0, -1).forEach((k) => {
        if (node[k] === undefined) node[k] = {};
        const next = node[k];
        node = (Array.isArray(next) ? next[next.length - 1] : next) as Record<string, unknown>;
        if (typeof node !== "object" || node === null) throw new Error(`Line ${lineNo}: key "${k}" is already a value.`);
    });
    const last = path[path.length - 1];
    if (last in node) throw new Error(`Line ${lineNo}: duplicate key "${path.join(".")}".`);
    node[last] = value;
}

export function parseToml(text: string): Record<string, unknown> {
    const root: Record<string, unknown> = {};
    let table = root;
    const lines = text.replace(/\r\n?/g, "\n").split("\n");
    for (let n = 0; n < lines.length; n++) {
        let line = lines[n].trim();
        const lineNo = n + 1;
        if (!line || line.startsWith("#")) continue;
        const arr = /^\[\[(.+)\]\]\s*(#.*)?$/.exec(line);
        const tab = arr ? null : /^\[(.+)\]\s*(#.*)?$/.exec(line);
        if (arr || tab) {
            const path = keyPath((arr ?? tab)![1], lineNo);
            let node = root;
            path.slice(0, -1).forEach((k) => {
                if (node[k] === undefined) node[k] = {};
                const v = node[k];
                node = (Array.isArray(v) ? v[v.length - 1] : v) as Record<string, unknown>;
            });
            const last = path[path.length - 1];
            if (arr) {
                if (node[last] === undefined) node[last] = [];
                if (!Array.isArray(node[last])) throw new Error(`Line ${lineNo}: "${last}" is not an array of tables.`);
                const t = {};
                (node[last] as unknown[]).push(t);
                table = t;
            } else {
                if (node[last] === undefined) node[last] = {};
                table = node[last] as Record<string, unknown>;
            }
            continue;
        }
        const eq = line.search(/=(?=(?:[^"']|"[^"]*"|'[^']*')*$)/);
        if (eq < 0) throw new Error(`Line ${lineNo}: expected key = value.`);
        let rawValue = line.slice(eq + 1).trim();
        const delim = rawValue.startsWith('"""') ? '"""' : rawValue.startsWith("'''") ? "'''" : "";
        if (delim && rawValue.indexOf(delim, 3) < 0) {
            while (++n < lines.length && !lines[n].includes(delim)) rawValue += `\n${lines[n]}`;
            rawValue += `\n${lines[n] ?? ""}`;
            rawValue = rawValue.slice(0, rawValue.indexOf(delim, 3) + 3);
        } else if (/^[[{]/.test(rawValue)) {
            let depth = 0;
            const balance = (s: string) => [...s.replace(/"(?:[^"\\]|\\.)*"|'[^']*'/g, "")].forEach((c) => (depth += c === "[" || c === "{" ? 1 : c === "]" || c === "}" ? -1 : 0));
            balance(rawValue);
            while (depth > 0 && ++n < lines.length) {
                rawValue += `\n${lines[n]}`;
                balance(lines[n]);
            }
        } else rawValue = rawValue.replace(/\s+#.*$/, "");
        line = rawValue;
        setPath(table, keyPath(lines[n - (rawValue.split("\n").length - 1)].slice(0, eq), lineNo), tomlValue(rawValue.replace(/\s+#[^"'\n]*$/, ""), lineNo), lineNo);
    }
    return root;
}

function tomlKey(k: string): string {
    return /^[A-Za-z0-9_-]+$/.test(k) ? k : JSON.stringify(k);
}

function tomlScalar(v: unknown): string {
    if (typeof v === "string") return JSON.stringify(v);
    if (typeof v === "number") return Number.isFinite(v) ? String(v) : Number.isNaN(v) ? "nan" : v > 0 ? "inf" : "-inf";
    if (typeof v === "boolean") return String(v);
    if (Array.isArray(v)) return `[${v.map(tomlScalar).join(", ")}]`;
    if (v && typeof v === "object") return `{ ${Object.entries(v).map(([k, x]) => `${tomlKey(k)} = ${tomlScalar(x)}`).join(", ")} }`;
    throw new Error("TOML cannot represent null values.");
}

export function toToml(value: unknown): string {
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("TOML needs a JSON object at the top level.");
    const out: string[] = [];
    const emit = (obj: Record<string, unknown>, path: string[]) => {
        const isTableArray = (v: unknown) => Array.isArray(v) && v.length > 0 && v.every((x) => x && typeof x === "object" && !Array.isArray(x));
        const simple = Object.entries(obj).filter(([, v]) => v !== null && !(v && typeof v === "object" && !Array.isArray(v)) && !isTableArray(v));
        for (const [k, v] of simple) out.push(`${tomlKey(k)} = ${tomlScalar(v)}`);
        for (const [k, v] of Object.entries(obj)) {
            if (v === null) out.push(`# ${tomlKey(k)} was null and is omitted`);
            else if (isTableArray(v)) for (const item of v as Record<string, unknown>[]) {
                out.push("", `[[${[...path, k].map(tomlKey).join(".")}]]`);
                emit(item, [...path, k]);
            }
            else if (v && typeof v === "object" && !Array.isArray(v)) {
                out.push("", `[${[...path, k].map(tomlKey).join(".")}]`);
                emit(v as Record<string, unknown>, [...path, k]);
            }
        }
    };
    emit(value as Record<string, unknown>, []);
    return out.join("\n").trim();
}

export function tomlJsonConvert(text: string, opts: Opts): string {
    if (!text.trim()) return "";
    if (opts.direction === "json-to-toml") {
        let data: unknown;
        try {
            data = JSON.parse(text);
        } catch (e) {
            throw new Error(`Invalid JSON: ${(e as Error).message}`);
        }
        return toToml(data);
    }
    return JSON.stringify(parseToml(text), null, 2);
}

// ---------------------------------------------------------------- JSONPath

export function jsonPath(data: unknown, path: string): unknown[] {
    const expr = path.trim();
    if (!expr.startsWith("$")) throw new Error("A JSONPath starts with $, e.g. $.store.book[*].title.");
    const tokens: string[] = [];
    const re = /\.\.|\.([A-Za-z_$][\w$-]*|\*)|\[\s*(\*|-?\d+(?:\s*,\s*-?\d+)*|-?\d*\s*:\s*-?\d*(?::\d+)?|'(?:[^'\\]|\\.)*'(?:\s*,\s*'(?:[^'\\]|\\.)*')*|"(?:[^"\\]|\\.)*"|\?\(.+?\))\s*\]/y;
    let i = 1;
    while (i < expr.length) {
        re.lastIndex = i;
        const m = re.exec(expr);
        if (m) {
            tokens.push(m[0]);
            i = re.lastIndex;
            continue;
        }
        const bare = tokens[tokens.length - 1] === ".." ? /^([A-Za-z_$][\w$-]*|\*)/.exec(expr.slice(i)) : null;
        if (!bare) throw new Error(`Unexpected "${expr.slice(i, i + 10)}" in the path at position ${i}.`);
        tokens.push(`.${bare[0]}`);
        i += bare[0].length;
    }
    let nodes: unknown[] = [data];
    const children = (v: unknown): unknown[] => (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []);
    const descend = (v: unknown): unknown[] => [v, ...children(v).flatMap(descend)];
    for (let t = 0; t < tokens.length; t++) {
        const tok = tokens[t];
        if (tok === "..") {
            nodes = nodes.flatMap(descend);
            continue;
        }
        const inner = tok.startsWith(".") ? tok.slice(1) : tok.slice(1, -1).trim();
        nodes = nodes.flatMap((v): unknown[] => {
            if (inner === "*") return children(v);
            if (inner.startsWith("?(")) {
                const cond = /^\?\(\s*@((?:\.[\w$-]+)*)\s*(?:(==|!=|<=|>=|<|>|=~)\s*(.+?))?\s*\)$/.exec(inner);
                if (!cond) throw new Error(`Unsupported filter ${inner}. Use forms like [?(@.price < 10)] or [?(@.isbn)].`);
                const pick = (x: unknown) => cond[1].split(".").filter(Boolean).reduce<unknown>((o, k) => (o && typeof o === "object" ? (o as Record<string, unknown>)[k] : undefined), x);
                let rhs: unknown = cond[3];
                if (typeof rhs === "string") {
                    const r = rhs.trim();
                    rhs = /^['"].*['"]$/.test(r) ? r.slice(1, -1) : r === "true" ? true : r === "false" ? false : r === "null" ? null : /^\/.*\/[a-z]*$/.test(r) ? r : Number(r);
                }
                return children(v).filter((x) => {
                    const l = pick(x);
                    switch (cond[2]) {
                        case undefined: return l !== undefined;
                        case "==": return l === rhs;
                        case "!=": return l !== rhs;
                        case "<": return (l as number) < (rhs as number);
                        case "<=": return (l as number) <= (rhs as number);
                        case ">": return (l as number) > (rhs as number);
                        case ">=": return (l as number) >= (rhs as number);
                        default: {
                            const m2 = /^\/(.*)\/([a-z]*)$/.exec(String(rhs));
                            return typeof l === "string" && !!m2 && new RegExp(m2[1], m2[2]).test(l);
                        }
                    }
                });
            }
            if (/^-?\d*\s*:\s*-?\d*/.test(inner) && inner.includes(":")) {
                if (!Array.isArray(v)) return [];
                const [s, e, step] = inner.split(":").map((x) => (x.trim() === "" ? undefined : Number(x)));
                const len = v.length;
                const norm = (x: number | undefined, d: number) => (x === undefined ? d : x < 0 ? Math.max(0, len + x) : Math.min(len, x));
                const out: unknown[] = [];
                for (let k = norm(s, 0); k < norm(e, len); k += step && step > 0 ? step : 1) out.push(v[k]);
                return out;
            }
            if (/^-?\d+(\s*,\s*-?\d+)*$/.test(inner)) {
                if (!Array.isArray(v)) return [];
                return inner.split(",").map((x) => Number(x)).map((k) => v[k < 0 ? v.length + k : k]).filter((x) => x !== undefined);
            }
            const keys = tok.startsWith(".") ? [inner] : (inner.match(/'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"/g) ?? []).map((k) => k.slice(1, -1));
            return keys.map((k) => (v && typeof v === "object" ? (v as Record<string, unknown>)[k] : undefined)).filter((x) => x !== undefined);
        });
    }
    return nodes;
}

export function jsonPathTest(text: string, opts: Opts): string {
    if (!text.trim()) return "";
    let data: unknown;
    try {
        data = JSON.parse(text);
    } catch (e) {
        throw new Error(`Invalid JSON: ${(e as Error).message}`);
    }
    const results = jsonPath(data, opts.path || "$");
    return results.length ? `${results.length} match${results.length === 1 ? "" : "es"}\n\n${JSON.stringify(results, null, 2)}` : "No matches.";
}

// ---------------------------------------------------------------- XML

export interface XmlElement {
    name: string;
    attrs: Record<string, string>;
    children: (XmlElement | string)[];
}

const ENT: Record<string, string> = { lt: "<", gt: ">", amp: "&", quot: '"', apos: "'" };
const decodeXml = (s: string, at: () => string) =>
    s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e: string) => {
        if (e[0] === "#") return String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
        if (!(e in ENT)) throw new Error(`Unknown entity &${e}; at ${at()}.`);
        return ENT[e];
    });

export function parseXml(text: string): XmlElement {
    let i = 0;
    const at = () => position(text, i);
    const fail = (msg: string): never => {
        throw new Error(`${msg} at ${at()}.`);
    };
    const skipMisc = () => {
        for (;;) {
            while (/\s/.test(text[i] ?? "")) i++;
            if (text.startsWith("<?", i)) {
                const end = text.indexOf("?>", i);
                if (end < 0) fail("Unclosed processing instruction");
                i = end + 2;
            } else if (text.startsWith("<!--", i)) {
                const end = text.indexOf("-->", i);
                if (end < 0) fail("Unclosed comment");
                i = end + 3;
            } else if (text.startsWith("<!DOCTYPE", i)) {
                const end = text.indexOf(">", i);
                i = end + 1;
            } else return;
        }
    };
    const element = (): XmlElement => {
        if (text[i] !== "<") fail("Expected an element");
        i++;
        const name = /^[A-Za-z_:][\w:.-]*/.exec(text.slice(i))?.[0];
        if (!name) fail("Invalid element name");
        i += name!.length;
        const attrs: Record<string, string> = {};
        for (;;) {
            while (/\s/.test(text[i] ?? "")) i++;
            if (text[i] === "/" && text[i + 1] === ">") {
                i += 2;
                return { name: name!, attrs, children: [] };
            }
            if (text[i] === ">") {
                i++;
                break;
            }
            const an = /^[A-Za-z_:][\w:.-]*/.exec(text.slice(i))?.[0];
            if (!an) fail(`Invalid attribute in <${name}>`);
            i += an!.length;
            while (/\s/.test(text[i] ?? "")) i++;
            if (text[i] !== "=") fail(`Attribute "${an}" needs a value`);
            i++;
            while (/\s/.test(text[i] ?? "")) i++;
            const q = text[i];
            if (q !== '"' && q !== "'") fail(`Attribute "${an}" value must be quoted`);
            const end = text.indexOf(q, i + 1);
            if (end < 0) fail("Unclosed attribute value");
            if (an! in attrs) fail(`Duplicate attribute "${an}"`);
            attrs[an!] = decodeXml(text.slice(i + 1, end), at);
            i = end + 1;
        }
        const children: (XmlElement | string)[] = [];
        for (;;) {
            if (i >= text.length) fail(`<${name}> is never closed`);
            if (text.startsWith("</", i)) {
                const m = /^<\/([A-Za-z_:][\w:.-]*)\s*>/.exec(text.slice(i));
                if (!m) fail("Invalid closing tag");
                if (m![1] !== name) fail(`Closing tag </${m![1]}> does not match <${name}>`);
                i += m![0].length;
                return { name: name!, attrs, children };
            }
            if (text.startsWith("<!--", i)) {
                const end = text.indexOf("-->", i);
                if (end < 0) fail("Unclosed comment");
                i = end + 3;
            } else if (text.startsWith("<![CDATA[", i)) {
                const end = text.indexOf("]]>", i);
                if (end < 0) fail("Unclosed CDATA section");
                children.push(text.slice(i + 9, end));
                i = end + 3;
            } else if (text[i] === "<") children.push(element());
            else {
                const end = text.indexOf("<", i);
                const raw = text.slice(i, end < 0 ? text.length : end);
                children.push(decodeXml(raw, at));
                i += raw.length;
            }
        }
    };
    skipMisc();
    if (i >= text.length) fail("No root element");
    const root = element();
    skipMisc();
    if (i < text.length) fail("Only one root element is allowed; extra content found");
    return root;
}

export function validateXml(text: string): string {
    if (!text.trim()) return "";
    const root = parseXml(text);
    let count = 0;
    let depth = 0;
    const walk = (el: XmlElement, d: number) => {
        count++;
        depth = Math.max(depth, d);
        el.children.forEach((c) => typeof c !== "string" && walk(c, d + 1));
    };
    walk(root, 1);
    return `✓ Well-formed XML.\nRoot element: <${root.name}>\nElements: ${count}\nMaximum depth: ${depth}`;
}

export function xmlToObject(el: XmlElement, opts: Opts = {}): unknown {
    const prefix = opts.attrPrefix ?? "@";
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(el.attrs)) out[`${prefix}${k}`] = v;
    const texts = el.children.filter((c): c is string => typeof c === "string").map((s) => s.trim()).filter(Boolean);
    const elems = el.children.filter((c): c is XmlElement => typeof c !== "string");
    for (const child of elems) {
        const v = xmlToObject(child, opts);
        if (child.name in out) out[child.name] = Array.isArray(out[child.name]) ? [...(out[child.name] as unknown[]), v] : [out[child.name], v];
        else out[child.name] = v;
    }
    if (!elems.length && !Object.keys(el.attrs).length) {
        const t = texts.join(" ");
        return opts.types === "true" && /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : opts.types === "true" && /^(true|false)$/.test(t) ? t === "true" : t;
    }
    if (texts.length) out["#text"] = texts.join(" ");
    return out;
}

export function xmlToJson(text: string, opts: Opts): string {
    if (!text.trim()) return "";
    const root = parseXml(text);
    return JSON.stringify({ [root.name]: xmlToObject(root, opts) }, null, 2);
}

const textOf = (el: XmlElement): string => el.children.map((c) => (typeof c === "string" ? c : textOf(c))).join("");

export function xpath(root: XmlElement, expr: string): (XmlElement | string)[] {
    const e = expr.trim();
    if (!e.startsWith("/")) throw new Error("Start the XPath with / or //, e.g. //book[@lang='en']/title.");
    const steps = e.match(/\/\/?[^/[]+(\[[^\]]*\])*/g);
    if (!steps || steps.join("") !== e) throw new Error("This XPath uses syntax that is not supported. Use paths like /a/b, //b, @attr, [n], [@a='v'] and text().");
    let nodes: (XmlElement | string)[] = [{ name: "#document", attrs: {}, children: [root] }];
    const descendants = (el: XmlElement): XmlElement[] => el.children.filter((c): c is XmlElement => typeof c !== "string").flatMap((c) => [c, ...descendants(c)]);
    for (const step of steps) {
        const deep = step.startsWith("//");
        const body = step.slice(deep ? 2 : 1);
        const [, test, preds = ""] = /^([^[]+)((?:\[[^\]]*\])*)$/.exec(body)!;
        const els = nodes.filter((n): n is XmlElement => typeof n !== "string");
        if (test === "text()") {
            nodes = els.flatMap((el) => (deep ? [el, ...descendants(el)] : [el]).flatMap((x) => x.children.filter((c): c is string => typeof c === "string" && c.trim() !== "")));
            continue;
        }
        if (test.startsWith("@")) {
            const an = test.slice(1);
            nodes = els.flatMap((el) => (deep ? [el, ...descendants(el)] : [el])).flatMap((x) => (an === "*" ? Object.values(x.attrs) : an in x.attrs ? [x.attrs[an]] : []));
            continue;
        }
        let matched = els.flatMap((el) => (deep ? descendants(el) : el.children.filter((c): c is XmlElement => typeof c !== "string"))).filter((c) => test === "*" || c.name === test);
        for (const p of preds.match(/\[[^\]]*\]/g) ?? []) {
            const inner = p.slice(1, -1).trim();
            if (/^\d+$/.test(inner)) matched = matched[Number(inner) - 1] ? [matched[Number(inner) - 1]] : [];
            else if (inner === "last()") matched = matched.length ? [matched[matched.length - 1]] : [];
            else {
                const m = /^@([\w:.-]+)(?:\s*(=|!=)\s*['"]([^'"]*)['"])?$/.exec(inner) ?? /^([\w:.-]+|text\(\))\s*(=|!=)\s*['"]([^'"]*)['"]$/.exec(inner);
                if (!m) throw new Error(`Unsupported predicate [${inner}].`);
                const isAttr = inner.startsWith("@");
                matched = matched.filter((el) => {
                    const val = isAttr ? el.attrs[m[1]] : m[1] === "text()" ? textOf(el).trim() : el.children.filter((c): c is XmlElement => typeof c !== "string" && c.name === m[1]).map((c) => textOf(c).trim())[0];
                    if (!m[2]) return val !== undefined;
                    return m[2] === "=" ? val === m[3] : val !== m[3];
                });
            }
        }
        nodes = matched;
    }
    return nodes;
}

const serialize = (n: XmlElement | string): string =>
    typeof n === "string" ? n : `<${n.name}${Object.entries(n.attrs).map(([k, v]) => ` ${k}="${v.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`).join("")}${n.children.length ? `>${n.children.map(serialize).join("")}</${n.name}>` : "/>"}`;

export function xpathTest(text: string, opts: Opts): string {
    if (!text.trim()) return "";
    const results = xpath(parseXml(text), opts.path || "/");
    if (!results.length) return "No matches.";
    return `${results.length} match${results.length === 1 ? "" : "es"}\n\n${results.map((r) => (opts.output === "text" && typeof r !== "string" ? textOf(r).trim() : serialize(r))).join("\n")}`;
}

// ---------------------------------------------------------------- Markdown

const escHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const safeUrl = (u: string) => (/^(https?:|mailto:|tel:|#|\/|\.\/|\.\.\/)/i.test(u.trim()) || !/^[a-z][a-z0-9+.-]*:/i.test(u.trim()) ? u.trim() : "#");

function inline(md: string): string {
    const codes: string[] = [];
    let s = md.replace(/`([^`]+)`/g, (_, c: string) => {
        codes.push(`<code>${escHtml(c)}</code>`);
        return `\u0000${codes.length - 1}\u0000`;
    });
    s = escHtml(s);
    s = s
        .replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, alt: string, src: string, t?: string) => `<img src="${safeUrl(src)}" alt="${alt}"${t ? ` title="${t}"` : ""}>`)
        .replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, label: string, href: string, t?: string) => `<a href="${safeUrl(href)}"${t ? ` title="${t}"` : ""}>${label}</a>`)
        .replace(/&lt;(https?:\/\/[^\s&]+)&gt;/g, '<a href="$1">$1</a>')
        .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
        .replace(/\*\*(.+?)\*\*|__(.+?)__/g, (_, a?: string, b?: string) => `<strong>${a ?? b}</strong>`)
        .replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)|(^|\W)_(?!\s)(.+?)_(?!\w)/g, (_, p1?: string, a?: string, p2?: string, b?: string) => `${p1 ?? p2 ?? ""}<em>${a ?? b}</em>`)
        .replace(/~~(.+?)~~/g, "<del>$1</del>")
        .replace(/ {2,}$/gm, "<br>");
    return s.replace(/\u0000(\d+)\u0000/g, (_, i: string) => codes[Number(i)]);
}

export function markdownToHtml(md: string, opts: Opts = {}): string {
    const lines = md.replace(/\r\n?/g, "\n").split("\n");
    const out: string[] = [];
    let i = 0;
    const slug = (t: string) => t.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
    const isBlockStart = (l: string) => /^(#{1,6}\s|```|~~~|>|\s*([-*+]|\d+[.)])\s|\s*(-{3,}|\*{3,}|_{3,})\s*$|\|)/.test(l);
    while (i < lines.length) {
        const line = lines[i];
        if (!line.trim()) {
            i++;
            continue;
        }
        const fence = /^(```|~~~)\s*([\w+-]*)/.exec(line);
        if (fence) {
            const body: string[] = [];
            i++;
            while (i < lines.length && !lines[i].startsWith(fence[1])) body.push(lines[i++]);
            i++;
            out.push(`<pre><code${fence[2] ? ` class="language-${fence[2]}"` : ""}>${escHtml(body.join("\n"))}</code></pre>`);
            continue;
        }
        const h = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
        if (h) {
            const content = inline(h[2]);
            out.push(`<h${h[1].length}${opts.ids === "true" ? ` id="${slug(content)}"` : ""}>${content}</h${h[1].length}>`);
            i++;
            continue;
        }
        if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
            out.push("<hr>");
            i++;
            continue;
        }
        if (line.startsWith(">")) {
            const body: string[] = [];
            while (i < lines.length && lines[i].startsWith(">")) body.push(lines[i++].replace(/^>\s?/, ""));
            out.push(`<blockquote>\n${markdownToHtml(body.join("\n"), opts)}\n</blockquote>`);
            continue;
        }
        if (/^\|.*\|\s*$/.test(line) && /^\|?\s*:?-{3,}/.test(lines[i + 1] ?? "")) {
            const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim());
            const aligns = cells(lines[i + 1]).map((c) => (c.startsWith(":") && c.endsWith(":") ? "center" : c.endsWith(":") ? "right" : c.startsWith(":") ? "left" : ""));
            const head = cells(line);
            i += 2;
            const rows: string[][] = [];
            while (i < lines.length && /^\|/.test(lines[i])) rows.push(cells(lines[i++]));
            const td = (tag: string, c: string, k: number) => `<${tag}${aligns[k] ? ` style="text-align:${aligns[k]}"` : ""}>${inline(c)}</${tag}>`;
            out.push(`<table>\n<thead><tr>${head.map((c, k) => td("th", c, k)).join("")}</tr></thead>\n<tbody>\n${rows.map((r) => `<tr>${r.map((c, k) => td("td", c, k)).join("")}</tr>`).join("\n")}\n</tbody>\n</table>`);
            continue;
        }
        const li = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(line);
        if (li) {
            const ordered = /\d/.test(li[2]);
            const items: string[] = [];
            while (i < lines.length) {
                const m = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(lines[i]);
                if (!m || /\d/.test(m[2]) !== ordered) break;
                let body = m[3];
                i++;
                const nested: string[] = [];
                while (i < lines.length && /^\s{2,}\S/.test(lines[i])) nested.push(lines[i++].replace(/^\s{2,4}/, ""));
                const task = /^\[([ xX])\]\s+(.*)$/.exec(body);
                if (task) body = `<input type="checkbox" disabled${task[1] !== " " ? " checked" : ""}> ${task[2]}`;
                items.push(`<li>${task ? body.replace(/(> )(.*)$/, (_, a: string, b: string) => a + inline(b)) : inline(body)}${nested.length ? `\n${markdownToHtml(nested.join("\n"), opts)}` : ""}</li>`);
            }
            const start = ordered && li[2] !== "1." && li[2] !== "1)" ? ` start="${parseInt(li[2], 10)}"` : "";
            out.push(`<${ordered ? "ol" : "ul"}${start}>\n${items.join("\n")}\n</${ordered ? "ol" : "ul"}>`);
            continue;
        }
        const para: string[] = [];
        while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) para.push(lines[i++]);
        if (!para.length) para.push(lines[i++]);
        out.push(`<p>${inline(para.join("\n"))}</p>`);
    }
    return out.join("\n");
}

export function markdownToHtmlDocument(md: string, opts: Opts): string {
    if (!md.trim()) return "";
    const body = markdownToHtml(md, opts);
    if (opts.wrap !== "true") return body;
    const title = /^#\s+(.+)$/m.exec(md)?.[1]?.replace(/[*_`]/g, "") ?? "Document";
    return `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${escHtml(title)}</title>\n</head>\n<body>\n${body}\n</body>\n</html>`;
}

export function formatMarkdown(md: string, opts: Opts): string {
    if (!md.trim()) return "";
    const bullet = opts.bullet === "*" ? "*" : opts.bullet === "+" ? "+" : "-";
    const lines = md.replace(/\r\n?/g, "\n").split("\n");
    const out: string[] = [];
    let fence = false;
    let n = 0;
    for (const raw of lines) {
        if (/^\s*(```|~~~)/.test(raw)) {
            fence = !fence;
            out.push(raw.trimEnd());
            continue;
        }
        if (fence) {
            out.push(raw);
            continue;
        }
        let line = raw.replace(/[ \t]+$/, (m) => (m.length >= 2 && opts.hardBreaks !== "false" ? "  " : ""));
        line = line.replace(/^(#{1,6})([^#\s])/, "$1 $2").replace(/^(#{1,6}\s+.*?)\s*#+\s*$/, "$1");
        line = line.replace(/^(\s*)[-*+]\s+/, (_, sp: string) => `${sp}${bullet} `);
        if (opts.renumber !== "false") {
            const m = /^(\s*)\d+[.)]\s+/.exec(line);
            if (m && m[1] === "") line = line.replace(/^\d+([.)])/, `${++n}$1`);
            else if (!m && !/^\s/.test(line)) n = 0;
        }
        const heading = /^#{1,6}\s/.test(line);
        if (heading && out.length && out[out.length - 1].trim() !== "") out.push("");
        out.push(line);
        if (heading) out.push("");
    }
    return out.join("\n").replace(/\n{3,}/g, "\n\n").replace(/^\n+/, "").trimEnd() + "\n";
}
