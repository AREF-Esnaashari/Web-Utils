/** Code conversion helpers: cURL to code, TypeScript to JavaScript, minify and format JavaScript. */

type Fields = Record<string, string>;

export interface CurlRequest {
    url: string;
    method: string;
    headers: [string, string][];
    body: string | null;
    user: string | null;
}

/** Split a shell command line, honouring single quotes, double quotes, backslashes and line continuations. */
export function shellSplit(cmd: string): string[] {
    const out: string[] = [];
    let cur = "", quote: string | null = null, has = false;
    const s = cmd.replace(/\\\r?\n/g, " ").replace(/\^\r?\n/g, " ");
    for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (quote) {
            if (c === quote) quote = null;
            else if (c === "\\" && quote === '"' && i + 1 < s.length) cur += s[++i];
            else cur += c;
        } else if (c === "'" || c === '"') {
            quote = c;
            has = true;
        } else if (c === "\\" && i + 1 < s.length) cur += s[++i];
        else if (/\s/.test(c)) {
            if (cur || has) out.push(cur);
            cur = "";
            has = false;
        } else cur += c;
    }
    if (quote) throw new Error("A quote is not closed in the command.");
    if (cur || has) out.push(cur);
    return out;
}

export function parseCurl(cmd: string): CurlRequest {
    const args = shellSplit(cmd.trim().replace(/^\$\s*/, ""));
    if (args[0] !== "curl") throw new Error("The command must start with curl.");
    const req: CurlRequest = { url: "", method: "", headers: [], body: null, user: null };
    const data: string[] = [];
    let get = false;
    for (let i = 1; i < args.length; i++) {
        const a = args[i];
        const next = () => {
            if (i + 1 >= args.length) throw new Error(`${a} needs a value.`);
            return args[++i];
        };
        if (a === "-X" || a === "--request") req.method = next().toUpperCase();
        else if (a === "-H" || a === "--header") {
            const h = next();
            const k = h.indexOf(":");
            if (k > 0) req.headers.push([h.slice(0, k).trim(), h.slice(k + 1).trim()]);
        } else if (["-d", "--data", "--data-raw", "--data-binary", "--data-ascii"].includes(a)) data.push(next());
        else if (a === "--data-urlencode") {
            const v = next();
            const k = v.indexOf("=");
            data.push(k >= 0 ? `${v.slice(0, k)}=${encodeURIComponent(v.slice(k + 1))}` : encodeURIComponent(v));
        } else if (a === "--json") {
            data.push(next());
            req.headers.push(["Content-Type", "application/json"], ["Accept", "application/json"]);
        } else if (a === "-u" || a === "--user") req.user = next();
        else if (a === "-A" || a === "--user-agent") req.headers.push(["User-Agent", next()]);
        else if (a === "-e" || a === "--referer") req.headers.push(["Referer", next()]);
        else if (a === "-b" || a === "--cookie") req.headers.push(["Cookie", next()]);
        else if (a === "-G" || a === "--get") get = true;
        else if (a === "-I" || a === "--head") req.method = "HEAD";
        else if (a === "--url") req.url = next();
        else if (["-o", "--output", "-w", "--write-out", "--max-time", "-m", "--connect-timeout", "-x", "--proxy", "--retry", "-F", "--form"].includes(a)) {
            if (a === "-F" || a === "--form") throw new Error("Multipart -F forms are not supported; use -d for the body.");
            next();
        } else if (a.startsWith("-")) continue;
        else if (!req.url) req.url = a;
    }
    if (!req.url) throw new Error("No URL found in the command.");
    if (!/^https?:\/\//i.test(req.url)) req.url = `http://${req.url}`;
    if (data.length) {
        if (get) {
            req.url += (req.url.includes("?") ? "&" : "?") + data.join("&");
        } else {
            req.body = data.join("&");
            if (!req.headers.some(([k]) => k.toLowerCase() === "content-type")) req.headers.push(["Content-Type", "application/x-www-form-urlencoded"]);
        }
    }
    req.method ||= req.body !== null ? "POST" : "GET";
    if (req.user) req.headers.push(["Authorization", `Basic ${btoa(req.user)}`]);
    return req;
}

const js = (s: string) => JSON.stringify(s);
const py = (s: string) => JSON.stringify(s);

export function curlToCode(fields: Fields): string {
    const r = parseCurl(fields.curl ?? fields.text ?? "");
    const target = fields.target || "fetch";
    const headers = Object.fromEntries(r.headers);
    const isJson = r.body !== null && /json/i.test(headers["Content-Type"] ?? headers["content-type"] ?? "");
    if (target === "fetch") {
        const opts: string[] = [];
        if (r.method !== "GET") opts.push(`    method: ${js(r.method)},`);
        if (r.headers.length) opts.push(`    headers: ${JSON.stringify(headers, null, 4).replace(/\n/g, "\n    ")},`);
        if (r.body !== null) opts.push(`    body: ${isJson ? `JSON.stringify(${safeJson(r.body)})` : js(r.body)},`);
        return `const response = await fetch(${js(r.url)}${opts.length ? `, {\n${opts.join("\n")}\n}` : ""});\nconst data = await response.${isJson || /json/i.test(headers.Accept ?? "") ? "json" : "text"}();\nconsole.log(data);`;
    }
    if (target === "axios") {
        const lines = [`    method: ${js(r.method.toLowerCase())},`, `    url: ${js(r.url)},`];
        if (r.headers.length) lines.push(`    headers: ${JSON.stringify(headers, null, 4).replace(/\n/g, "\n    ")},`);
        if (r.body !== null) lines.push(`    data: ${isJson ? safeJson(r.body) : js(r.body)},`);
        return `import axios from "axios";\n\nconst response = await axios({\n${lines.join("\n")}\n});\nconsole.log(response.data);`;
    }
    if (target === "python") {
        const lines = [`import requests`, ""];
        if (r.headers.length) lines.push(`headers = {\n${r.headers.map(([k, v]) => `    ${py(k)}: ${py(v)},`).join("\n")}\n}`);
        if (r.body !== null) lines.push(isJson ? `json_data = ${pyLiteral(r.body)}` : `data = ${py(r.body)}`);
        const args = [py(r.url), r.headers.length ? "headers=headers" : "", r.body !== null ? (isJson ? "json=json_data" : "data=data") : ""].filter(Boolean);
        lines.push("", `response = requests.${r.method.toLowerCase() === "head" ? "head" : ["get", "post", "put", "patch", "delete"].includes(r.method.toLowerCase()) ? r.method.toLowerCase() : `request(${py(r.method)}, `}${["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD"].includes(r.method) ? `(${args.join(", ")})` : `${args.join(", ")})`}`, "print(response.status_code)", "print(response.text)");
        return lines.join("\n");
    }
    if (target === "go") {
        const lines = [`package main`, ``, `import (`, `\t"fmt"`, `\t"io"`, `\t"net/http"`, r.body !== null ? `\t"strings"` : "", `)`, ``, `func main() {`];
        lines.push(`\treq, err := http.NewRequest(${js(r.method)}, ${js(r.url)}, ${r.body !== null ? `strings.NewReader(${js(r.body)})` : "nil"})`, `\tif err != nil {`, `\t\tpanic(err)`, `\t}`);
        for (const [k, v] of r.headers) lines.push(`\treq.Header.Set(${js(k)}, ${js(v)})`);
        lines.push(`\tresp, err := http.DefaultClient.Do(req)`, `\tif err != nil {`, `\t\tpanic(err)`, `\t}`, `\tdefer resp.Body.Close()`, `\tbody, _ := io.ReadAll(resp.Body)`, `\tfmt.Println(string(body))`, `}`);
        return lines.filter((l, i) => l !== "" || lines[i - 1] !== "").join("\n");
    }
    if (target === "php") {
        const lines = [`<?php`, `$ch = curl_init(${js(r.url)});`, `curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);`, `curl_setopt($ch, CURLOPT_CUSTOMREQUEST, ${js(r.method)});`];
        if (r.headers.length) lines.push(`curl_setopt($ch, CURLOPT_HTTPHEADER, [\n${r.headers.map(([k, v]) => `    ${js(`${k}: ${v}`)},`).join("\n")}\n]);`);
        if (r.body !== null) lines.push(`curl_setopt($ch, CURLOPT_POSTFIELDS, ${js(r.body)});`);
        lines.push(`$response = curl_exec($ch);`, `curl_close($ch);`, `echo $response;`);
        return lines.join("\n");
    }
    throw new Error("Choose an output language.");
}

function safeJson(body: string): string {
    try {
        return JSON.stringify(JSON.parse(body), null, 4).replace(/\n/g, "\n    ");
    } catch {
        return js(body);
    }
}

function pyLiteral(body: string): string {
    try {
        return JSON.stringify(JSON.parse(body), null, 4).replace(/\btrue\b/g, "True").replace(/\bfalse\b/g, "False").replace(/\bnull\b/g, "None");
    } catch {
        return py(body);
    }
}

type Babel = { transform: (code: string, opts: Record<string, unknown>) => { code?: string | null } };

async function babel(): Promise<Babel> {
    return (await import("@babel/standalone")) as unknown as Babel;
}

export async function typescriptToJavascript(fields: Fields): Promise<string> {
    const code = fields.code ?? fields.text ?? "";
    if (!code.trim()) throw new Error("Paste TypeScript code.");
    const jsx = fields.jsx === "yes";
    const { transform } = await babel();
    try {
        const out = transform(code, {
            filename: jsx ? "input.tsx" : "input.ts",
            presets: [["typescript", { onlyRemoveTypeImports: true }]],
            retainLines: false,
            comments: true,
            babelrc: false,
            configFile: false,
        }).code ?? "";
        return fields.format === "no" ? out : await formatJavascript({ code: out });
    } catch (e) {
        throw new Error(`Could not convert: ${(e as Error).message.split("\n")[0]}`);
    }
}

export async function minifyJavascript(fields: Fields): Promise<string> {
    const code = fields.code ?? fields.text ?? "";
    if (!code.trim()) throw new Error("Paste JavaScript code.");
    const { transform } = await babel();
    let out: string;
    try {
        out = transform(code, { filename: "input.js", minified: true, compact: true, comments: fields.comments === "keep" ? true : false, babelrc: false, configFile: false, presets: [], sourceType: "unambiguous" }).code ?? "";
    } catch (e) {
        throw new Error(`Could not parse: ${(e as Error).message.split("\n")[0]}`);
    }
    const saved = code.length - out.length;
    return `${out}\n\n// ${code.length.toLocaleString("en-US")} → ${out.length.toLocaleString("en-US")} characters (${code.length ? ((saved / code.length) * 100).toFixed(1) : "0"}% smaller). Whitespace and comments are removed; names are kept.`;
}

export async function formatJavascript(fields: Fields): Promise<string> {
    const code = fields.code ?? fields.text ?? "";
    if (!code.trim()) throw new Error("Paste JavaScript code.");
    const [prettier, babelPlugin, estree] = await Promise.all([import("prettier/standalone"), import("prettier/plugins/babel"), import("prettier/plugins/estree")]);
    try {
        return await prettier.format(code, {
            parser: fields.parser === "typescript" ? "babel-ts" : "babel",
            plugins: [babelPlugin, estree],
            tabWidth: Number(fields.indent) || 4,
            useTabs: fields.indent === "tab",
            semi: fields.semi !== "no",
            singleQuote: fields.quotes === "single",
            printWidth: Number(fields.width) || 100,
        });
    } catch (e) {
        throw new Error(`Could not format: ${(e as Error).message.split("\n")[0]}`);
    }
}
