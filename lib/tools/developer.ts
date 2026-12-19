import { runCatalogTool } from "@/lib/catalog/ops";
import { formatHeaderBlock } from "@/lib/http-headers";

async function runCatalogTextDev(slug: string, text: string, fields: Record<string, string>): Promise<string> {
    const result = await runCatalogTool(slug, { files: [], fields, text });
    return result.text ?? "";
}

export function gitignoreGenerator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("gitignore-generator", text, fields);
}

export function asciiTable(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("ascii-table", text, fields);
}

export function base32Codec(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("base32-codec", text, fields);
}

export function base58Base85Codec(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("base58-base85-codec", text, fields);
}

export function browserInfo(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("browser-info", text, fields);
}

export function chmodCalculator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("chmod-calculator", text, fields);
}

export function codeToImage(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("code-to-image", text, fields);
}

export function commonPortsReference(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("common-ports-reference", text, fields);
}

export function conventionalCommitBuilder(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("conventional-commit-builder", text, fields);
}

export function cronExpressionHelper(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("cron-expression-helper", text, fields);
}

export function cssFormatter(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("css-formatter", text, fields);
}

export function cssPlayground(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("css-playground", text, fields);
}

export function cssSpecificityCalculator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("css-specificity-calculator", text, fields);
}

export function curlGenerator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("curl-generator", text, fields);
}

export function curlConverter(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("curl-converter", text, fields);
}

export function diffChecker(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("diff-checker", text, fields);
}

export function dockerRunToCompose(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("docker-run-to-compose", text, fields);
}

export function fetchCodeGenerator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("fetch-code-generator", text, fields);
}

export function gitBranchNameGenerator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("git-branch-name-generator", text, fields);
}

export function gitCommandReference(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("git-command-reference", text, fields);
}

export function githubUrlParser(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("github-url-parser", text, fields);
}

export function graphqlFormatter(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("graphql-formatter", text, fields);
}

export function htmlEntityEncoder(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("html-entity-encoder", text, fields);
}

const VOID_ELEMENTS = new Set([
    "area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta",
    "param", "source", "track", "wbr"
]);

const INLINE_ELEMENTS = new Set([
    "a", "abbr", "b", "bdi", "bdo", "br", "cite", "code", "data", "dfn", "em",
    "i", "img", "kbd", "mark", "q", "ruby", "s", "samp", "small", "span",
    "strong", "sub", "sup", "time", "u", "var", "wbr",
]);

const RAW_TEXT_ELEMENTS = new Set(["pre", "script", "style", "textarea"]);

type HtmlToken =
    | { kind: "open"; raw: string; tagName: string; selfClosing: boolean }
    | { kind: "close"; raw: string; tagName: string }
    | { kind: "leaf"; raw: string }
    | { kind: "text"; raw: string; preserve?: boolean };

interface HtmlElementNode {
    type: "element";
    tagName: string;
    open: string;
    close: string | null;
    selfClosing: boolean;
    children: HtmlNode[];
}

type HtmlNode =
    | { type: "text"; raw: string; preserve?: boolean }
    | { type: "leaf"; raw: string }
    | HtmlElementNode;

function htmlTagName(raw: string, closing: boolean): string {
    const match = raw.match(closing ? /^<\/\s*([A-Za-z][^\s/>]*)/ : /^<\s*([A-Za-z][^\s/>]*)/);
    return match?.[1]?.toLowerCase() ?? "";
}

/** Index of the `>` ending the tag at `start`, ignoring `>` inside quoted attributes. */
function findTagEnd(html: string, start: number): number {
    let quote: string | null = null;
    for (let i = start; i < html.length; i += 1) {
        const ch = html.charAt(i);
        if (quote) {
            if (ch === quote) quote = null;
        } else if (ch === '"' || ch === "'") {
            quote = ch;
        } else if (ch === ">") {
            return i;
        }
    }
    return -1;
}

function tokenizeHtml(html: string): HtmlToken[] {
    const tokens: HtmlToken[] = [];
    let i = 0;
    while (i < html.length) {
        if (html.charAt(i) !== "<") {
            const lt = html.indexOf("<", i);
            const txt = lt !== -1 ? html.slice(i, lt) : html.slice(i);
            if (txt.trim()) tokens.push({ kind: "text", raw: txt });
            i = lt !== -1 ? lt : html.length;
            continue;
        }
        if (html.startsWith("<!--", i)) {
            const end = html.indexOf("-->", i + 4);
            const stop = end === -1 ? html.length : end + 3;
            tokens.push({ kind: "leaf", raw: html.slice(i, stop) });
            i = stop;
            continue;
        }
        const gt = findTagEnd(html, i);
        if (gt === -1) {
            tokens.push({ kind: "leaf", raw: html.slice(i) });
            break;
        }
        const raw = html.slice(i, gt + 1);
        if (raw.startsWith("</")) {
            tokens.push({ kind: "close", raw, tagName: htmlTagName(raw, true) });
            i = gt + 1;
            continue;
        }
        if (raw.startsWith("<!") || raw.startsWith("<?")) {
            tokens.push({ kind: "leaf", raw });
            i = gt + 1;
            continue;
        }
        const tagName = htmlTagName(raw, false);
        const selfClosing = raw.endsWith("/>") || VOID_ELEMENTS.has(tagName);
        tokens.push({ kind: "open", raw, tagName, selfClosing });
        i = gt + 1;
        if (!selfClosing && RAW_TEXT_ELEMENTS.has(tagName)) {
            const closeIndex = html.slice(i).search(new RegExp(`</${tagName}\\s*>`, "i"));
            if (closeIndex !== -1) {
                const content = html.slice(i, i + closeIndex);
                if (content) tokens.push({ kind: "text", raw: content, preserve: true });
                const closeEnd = findTagEnd(html, i + closeIndex);
                const stop = closeEnd === -1 ? html.length : closeEnd + 1;
                tokens.push({ kind: "close", raw: html.slice(i + closeIndex, stop), tagName });
                i = stop;
            } else if (i < html.length) {
                tokens.push({ kind: "text", raw: html.slice(i), preserve: true });
                i = html.length;
            }
        }
    }
    return tokens;
}

function indentUnitFromFields(fields: Record<string, string>): string {
    const raw = fields.indentSize ?? fields.indent ?? fields.tabSize;
    if (raw == null || raw === "") return "  ";
    if (raw === "tab" || raw === "\t") return "\t";
    const size = Number.parseInt(raw, 10);
    if (Number.isFinite(size)) return " ".repeat(Math.min(8, Math.max(0, size)));
    return "  ";
}

export function htmlFormatter(
    text: string | null | undefined,
    fields: Record<string, string> = {}
): string {
    if (text == null || text === "") return "";

    const html = String(text).replace(/\r\n|\r/g, "\n");
    if (!html.trim()) return "";

    const indentUnit = indentUnitFromFields(fields);

    // Build a tolerant tree: unclosed elements keep whatever children they have.
    const root: HtmlNode[] = [];
    const stack: HtmlElementNode[] = [];
    const append = (node: HtmlNode) => {
        (stack[stack.length - 1]?.children ?? root).push(node);
    };

    for (const token of tokenizeHtml(html)) {
        if (token.kind === "text") {
            append({ type: "text", raw: token.raw, preserve: token.preserve });
        } else if (token.kind === "leaf") {
            append({ type: "leaf", raw: token.raw });
        } else if (token.kind === "close") {
            let matched = false;
            for (let s = stack.length - 1; s >= 0; s -= 1) {
                if (stack[s].tagName === token.tagName) {
                    stack[s].close = token.raw;
                    stack.length = s;
                    matched = true;
                    break;
                }
            }
            if (!matched) append({ type: "leaf", raw: token.raw });
        } else {
            const node: HtmlElementNode = {
                type: "element",
                tagName: token.tagName,
                open: token.raw,
                close: null,
                selfClosing: token.selfClosing,
                children: [],
            };
            append(node);
            if (!token.selfClosing) stack.push(node);
        }
    }

    // Single-line text keeps its spacing (` Hello `); multiline text is
    // collapsed so pretty-printed input does not leak stray indentation.
    const inlineText = (node: Extract<HtmlNode, { type: "text" }>): string => {
        if (node.preserve) return node.raw;
        return node.raw.includes("\n") ? node.raw.trim().replace(/\s+/g, " ") : node.raw;
    };

    const isInline = (node: HtmlNode): boolean => {
        if (node.type === "text") return true;
        if (node.type === "element") return INLINE_ELEMENTS.has(node.tagName);
        return false;
    };

    const renderInline = (node: HtmlNode): string => {
        if (node.type === "text") return inlineText(node);
        if (node.type === "leaf") return node.raw.trim();
        if (node.selfClosing) return node.open.trim();
        return node.open + node.children.map(renderInline).join("") + (node.close ?? "");
    };

    const render = (node: HtmlNode, depth: number): string => {
        const pad = indentUnit.repeat(depth);
        if (node.type === "text") {
            return pad + (node.preserve ? node.raw : inlineText(node).trim());
        }
        if (node.type === "leaf") return pad + node.raw.trim();
        if (node.selfClosing) return pad + node.open.trim();
        if (node.children.length === 0) {
            return pad + node.open + (node.close ?? "");
        }
        // Text-only and inline-content elements stay on one line, e.g.
        // `<p>Hello</p>`, `<span>inner</span>` or `<p>Hello <b>world</b></p>`.
        if (node.children.every(isInline)) {
            return pad + renderInline(node);
        }
        const lines = [pad + node.open];
        for (const child of node.children) lines.push(render(child, depth + 1));
        if (node.close) lines.push(pad + node.close);
        return lines.join("\n");
    };

    return root.map((node) => render(node, 0)).join("\n").trim();
}

export function htmlValidator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("html-validator", text, fields);
}

export function htmlTableGenerator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("html-table-generator", text, fields);
}

interface HtmlAttribute {
    name: string;
    value: string | null;
}

interface HtmlElement {
    kind: "element";
    tag: string;
    attributes: HtmlAttribute[];
    children: JsxHtmlNode[];
    selfClosing: boolean;
}

type JsxHtmlNode = HtmlElement | { kind: "text"; value: string };

const VOID_HTML_TAGS = new Set([
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "keygen", "link", "meta", "param", "source", "track", "wbr",
]);

function parseHtmlAttributes(raw: string): HtmlAttribute[] {
    const attributes: HtmlAttribute[] = [];
    let index = 0;

    while (index < raw.length) {
        while (index < raw.length && /\s/.test(raw[index])) index += 1;
        if (index >= raw.length) break;
        if (raw[index] === "/") {
            index += 1;
            continue;
        }

        const nameStart = index;
        while (index < raw.length && !/[\s=]/.test(raw[index])) index += 1;
        const name = raw.slice(nameStart, index);

        while (index < raw.length && /\s/.test(raw[index])) index += 1;

        let value: string | null = null;
        if (raw[index] === "=") {
            index += 1;
            while (index < raw.length && /\s/.test(raw[index])) index += 1;
            const quote = raw[index];
            if (quote === '"' || quote === "'") {
                const end = raw.indexOf(quote, index + 1);
                const stop = end === -1 ? raw.length : end + 1;
                value = raw.slice(index, stop);
                index = stop;
            } else {
                const valueStart = index;
                while (index < raw.length && !/\s/.test(raw[index])) index += 1;
                value = raw.slice(valueStart, index);
            }
        }

        if (name) attributes.push({ name, value });
    }

    return attributes;
}

function findHtmlTagEnd(input: string, from: number): number {
    let quote: string | null = null;

    for (let index = from; index < input.length; index += 1) {
        const char = input[index];
        if (quote) {
            if (char === quote) quote = null;
        } else if (char === '"' || char === "'") {
            quote = char;
        } else if (char === ">") {
            return index;
        }
    }

    return -1;
}

function parseHtml(input: string): JsxHtmlNode[] {
    const root: { tag: string; children: JsxHtmlNode[] } = { tag: "", children: [] };
    const stack: { tag: string; children: JsxHtmlNode[] }[] = [root];
    let index = 0;

    const pushText = (value: string) => {
        if (value) stack[stack.length - 1].children.push({ kind: "text", value });
    };

    while (index < input.length) {
        const tagStart = input.indexOf("<", index);
        if (tagStart === -1) {
            pushText(input.slice(index));
            break;
        }

        pushText(input.slice(index, tagStart));

        if (input.startsWith("<!--", tagStart)) {
            const commentEnd = input.indexOf("-->", tagStart + 4);
            const stop = commentEnd === -1 ? input.length : commentEnd + 3;
            pushText(input.slice(tagStart, stop));
            index = stop;
            continue;
        }

        const tagEnd = findHtmlTagEnd(input, tagStart + 1);
        if (tagEnd === -1) {
            pushText(input.slice(tagStart));
            break;
        }

        const raw = input.slice(tagStart + 1, tagEnd).trim();
        index = tagEnd + 1;

        if (!raw || raw.startsWith("!") || raw.startsWith("?")) continue;

        if (raw.startsWith("/")) {
            const tag = raw.slice(1).trim().toLowerCase();
            for (let depth = stack.length - 1; depth > 0; depth -= 1) {
                if (stack[depth].tag.toLowerCase() === tag) {
                    stack.length = depth;
                    break;
                }
            }
            continue;
        }

        const selfClosing = raw.endsWith("/");
        const content = selfClosing ? raw.slice(0, -1) : raw;
        const match = content.match(/^([a-zA-Z][a-zA-Z0-9:-]*)([\s\S]*)$/);
        if (!match) {
            pushText("<");
            index = tagStart + 1;
            continue;
        }

        const element: HtmlElement = {
            kind: "element",
            tag: match[1],
            attributes: parseHtmlAttributes(match[2]),
            children: [],
            selfClosing,
        };
        stack[stack.length - 1].children.push(element);

        if (!selfClosing && !VOID_HTML_TAGS.has(element.tag.toLowerCase())) {
            stack.push({ tag: element.tag, children: element.children });
        }
    }

    return root.children;
}

/** HTML attribute names whose React name differs by more than hyphen-to-camelCase. */
const JSX_ATTRIBUTE_NAMES: Record<string, string> = {
    class: "className",
    for: "htmlFor",
    tabindex: "tabIndex",
    readonly: "readOnly",
    maxlength: "maxLength",
    minlength: "minLength",
    colspan: "colSpan",
    rowspan: "rowSpan",
    contenteditable: "contentEditable",
    crossorigin: "crossOrigin",
    autocomplete: "autoComplete",
    autofocus: "autoFocus",
    autoplay: "autoPlay",
    enctype: "encType",
    srcset: "srcSet",
    srcdoc: "srcDoc",
    usemap: "useMap",
    frameborder: "frameBorder",
    allowfullscreen: "allowFullScreen",
    cellpadding: "cellPadding",
    cellspacing: "cellSpacing",
    novalidate: "noValidate",
    spellcheck: "spellCheck",
    accesskey: "accessKey",
    datetime: "dateTime",
    charset: "charSet",
    formaction: "formAction",
    playsinline: "playsInline",
    referrerpolicy: "referrerPolicy",
    viewbox: "viewBox",
    inputmode: "inputMode",
    enterkeyhint: "enterKeyHint",
    "http-equiv": "httpEquiv",
    "accept-charset": "acceptCharset",
};

/** HTML event attributes (lower case) and their React handler names. */
const JSX_EVENT_NAMES: Record<string, string> = {
    onclick: "onClick", ondblclick: "onDoubleClick", onchange: "onChange", oninput: "onInput",
    onsubmit: "onSubmit", onreset: "onReset", onfocus: "onFocus", onblur: "onBlur",
    onkeydown: "onKeyDown", onkeyup: "onKeyUp", onkeypress: "onKeyPress",
    onmousedown: "onMouseDown", onmouseup: "onMouseUp", onmousemove: "onMouseMove",
    onmouseover: "onMouseOver", onmouseout: "onMouseOut", onmouseenter: "onMouseEnter", onmouseleave: "onMouseLeave",
    oncontextmenu: "onContextMenu", onwheel: "onWheel", onscroll: "onScroll",
    ontouchstart: "onTouchStart", ontouchend: "onTouchEnd", ontouchmove: "onTouchMove",
    onload: "onLoad", onerror: "onError", ondrag: "onDrag", ondrop: "onDrop", ondragover: "onDragOver",
};

function jsxAttributeName(name: string): string {
    const lower = name.toLowerCase();
    if (JSX_ATTRIBUTE_NAMES[lower]) return JSX_ATTRIBUTE_NAMES[lower];
    if (JSX_EVENT_NAMES[lower]) return JSX_EVENT_NAMES[lower];
    // data-* and aria-* stay hyphenated in React; other hyphenated (SVG) attributes become camelCase.
    if (lower.startsWith("data-") || lower.startsWith("aria-")) return name;
    if (/[-:]/.test(name)) return lower.replace(/[-:]([a-z])/g, (_, letter: string) => letter.toUpperCase());
    return name;
}

function unquoteAttribute(value: string): string {
    const quote = value[0];
    return (quote === '"' || quote === "'") && value.length >= 2 && value.endsWith(quote) ? value.slice(1, -1) : value;
}

/** `color: red; font-size: 12px` → `{{ color: "red", fontSize: "12px" }}`. */
export function cssToJsxStyle(css: string): string {
    const entries: string[] = [];
    for (const declaration of css.split(";")) {
        const colon = declaration.indexOf(":");
        if (colon === -1) continue;
        const property = declaration.slice(0, colon).trim();
        const value = declaration.slice(colon + 1).trim();
        if (!property || !value) continue;
        const key = property.startsWith("--")
            ? JSON.stringify(property)
            : property.toLowerCase().replace(/^-ms-/, "ms-").replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
        entries.push(`${key}: ${JSON.stringify(value)}`);
    }
    return entries.length ? `{{ ${entries.join(", ")} }}` : "{{}}";
}

function htmlAttributeToJsx(attribute: HtmlAttribute): string {
    const name = jsxAttributeName(attribute.name);

    if (attribute.value === null) return name;

    const raw = unquoteAttribute(attribute.value);
    if (name === "style") return `style=${cssToJsxStyle(raw)}`;
    if (JSX_EVENT_NAMES[attribute.name.toLowerCase()]) return `${name}={() => { ${raw.trim().replace(/;$/, "")} }}`;

    const value = attribute.value.startsWith('"') || attribute.value.startsWith("'")
        ? attribute.value
        : `"${attribute.value}"`;

    return `${name}=${value}`;
}

/** Text between tags: HTML comments become JSX comments, and literal braces are escaped. */
function htmlTextToJsx(value: string): string {
    return value
        .split(/(<!--[\s\S]*?(?:-->|$))/)
        .map((part) => {
            if (part.startsWith("<!--")) {
                const body = part.replace(/^<!--/, "").replace(/-->$/, "").replace(/\*\//g, "* /").trim();
                return `{/* ${body} */}`;
            }
            return part.replace(/[{}]/g, (brace) => `{'${brace}'}`);
        })
        .join("");
}

function htmlNodeToJsx(node: JsxHtmlNode): string {
    if (node.kind === "text") return htmlTextToJsx(node.value);

    const attributes = node.attributes.map(htmlAttributeToJsx).filter((attribute) => attribute.trim());
    const attrStr = attributes.length > 0 ? " " + attributes.join(" ") : "";
    const open = `<${node.tag}${attrStr}`;

    if (node.selfClosing || VOID_HTML_TAGS.has(node.tag.toLowerCase())) {
        return `${open} />`;
    }

    const children = node.children.map(htmlNodeToJsx).join("");
    if (!children.trim()) return `${open} />`;

    return `${open}>${children}</${node.tag}>`;
}

export function htmlToJsx(text: string): string | Promise<string> {
    if (!text || !text.trim()) return "";

    let html = text.trim();

    if (html.startsWith("<!DOCTYPE")) {
        html = html.replace(/<!DOCTYPE[^>]*>/i, "");
    }
    if (html.startsWith("<html")) {
        html = html.replace(/<html[^>]*>/, "").replace(/<\/html>/i, "");
    }
    if (html.startsWith("<head")) {
        html = html.replace(/<head[^>]*>/, "").replace(/<\/head>/i, "");
    }
    if (html.startsWith("<body")) {
        html = html.replace(/<body[^>]*>/, "").replace(/<\/body>/i, "");
    }

    return parseHtml(html).map(htmlNodeToJsx).join("").trim();
}

export function httpHeadersReference(text: string): string {
    return formatHeaderBlock(text);
}

export function httpStatusCodes(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("http-status-codes", text, fields);
}

export function ipAddressConverter(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("ip-address-converter", text, fields);
}

function ipToInt(ip: string): number {
    const parts = ip.split(".");
    if (parts.length !== 4 || parts.some((part) => !/^\d+$/.test(part))) {
        throw new Error("Invalid IP address format. Use xxx.xxx.xxx.xxx");
    }
    const octets = parts.map(Number);
    if (octets.some((octet) => octet > 255)) {
        throw new Error("Invalid IP address format: octet out of range (0-255). Use xxx.xxx.xxx.xxx");
    }
    // >>> 0 keeps addresses at or above 128.0.0.0 unsigned instead of wrapping negative.
    return ((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0;
}

function intToIp(n: number): string {
    return [(n >>> 24) & 0xff, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff].join(".");
}

function parseIpRange(text: string): [number, number] {
    const parts = text.trim().split(/\s*-\s*|\s+/).filter(Boolean);
    if (parts.length !== 2) {
        throw new Error("Invalid range format. Use start-ip-end-ip or start-ip end-ip");
    }

    const start = ipToInt(parts[0]);
    const end = ipToInt(parts[1]);

    if (start > end) {
        throw new Error("Start IP must be less than or equal to end IP");
    }

    return [start, end];
}

export function ipRangeToCidr(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    void fields;
    try {
        const [start, end] = parseIpRange(text);
        const cidrs: string[] = [];

        let current = start;
        while (current <= end) {
            // Largest block that stays aligned at `current` (its low set bit),
            // capped by the addresses left in the range. 0.0.0.0 aligns to the whole space.
            const alignment = current === 0 ? 2 ** 32 : (current & -current) >>> 0;
            const maxBlockSize = Math.min(alignment, end - current + 1);

            // Find the largest power of 2 <= maxBlockSize.
            let blockSize = 1;
            let prefix = 32;
            while (blockSize * 2 <= maxBlockSize) {
                blockSize *= 2;
                prefix--;
            }

            cidrs.push(`${intToIp(current)}/${prefix}`);
            current += blockSize;
        }

        return cidrs.join("\n");
    } catch (error) {
        return `Error: ${error instanceof Error ? error.message : error}`;
    }
}

export function ipv6Calculator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("ipv6-calculator", text, fields);
}

export function javascriptFormatter(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("javascript-formatter", text, fields);
}

export function javascriptMinifier(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("javascript-minifier", text, fields);
}

export function jsonToTypescript(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("json-to-typescript", text, fields);
}

export function jwtDecoder(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("jwt-decoder", text, fields);
}

export function keyboardEventInspector(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("keyboard-event-inspector", text, fields);
}

export function aiTokenCounter(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("ai-token-counter", text, fields);
}

export function nanoidGenerator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("nanoid-generator", text, fields);
}

export function punycodeConverter(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("punycode-converter", text, fields);
}

export function queryStringBuilder(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("query-string-builder", text, fields);
}

export function queryStringParser(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("query-string-parser", text, fields);
}

export function randomIpMacGenerator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("random-ip-mac-generator", text, fields);
}

export function readmeGenerator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("readme-generator", text, fields);
}

export function redirectRuleGenerator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("redirect-rule-generator", text, fields);
}

export function regexEscape(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("regex-escape", text, fields);
}

export function regexExplainer(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("regex-explainer", text, fields);
}

export function regexMatchExtractor(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("regex-match-extractor", text, fields);
}

export function regexPatternLibrary(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("regex-pattern-library", text, fields);
}

export function regexSplitter(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("regex-splitter", text, fields);
}

export function regexTester(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("regex-tester", text, fields);
}

export function semverCalculator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("semver-calculator", text, fields);
}

export function sqlFormatter(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("sql-formatter", text, fields);
}

export function stringEscaper(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("string-escaper", text, fields);
}

export function subnetCalculator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("subnet-calculator", text, fields);
}

export function subnetSplitter(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("subnet-splitter", text, fields);
}

export function textToHex(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("text-to-hex", text, fields);
}

export function trackingLinkCleaner(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("tracking-link-cleaner", text, fields);
}

export function typescriptToJavascript(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("typescript-to-javascript", text, fields);
}

export function unicodeCharacterInspector(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("unicode-character-inspector", text, fields);
}

export function unicodeCodePoints(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("unicode-code-points", text, fields);
}

export function unicodeEscapeConverter(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("unicode-escape-converter", text, fields);
}

export function urlParser(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("url-parser", text, fields);
}

export function userAgentParser(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("user-agent-parser", text, fields);
}

export function utmLinkBuilder(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("utm-link-builder", text, fields);
}

export function uuidGenerator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("uuid-generator", text, fields);
}

export function axiosCodeGenerator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("axios-code-generator", text, fields);
}

export function base64Decoder(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("base64-decoder", text, fields);
}

export function cssMinifier(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("css-minifier", text, fields);
}

export function hexToText(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("hex-to-text", text, fields);
}

export function htmlEntityDecoder(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("html-entity-decoder", text, fields);
}

export function htmlMinifier(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("html-minifier", text, fields);
}

export function httpieCommandGenerator(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("httpie-command-generator", text, fields);
}

export function semverParser(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("semver-parser", text, fields);
}

export function sqlMinifier(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("sql-minifier", text, fields);
}

export function textToAsciiCodes(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("text-to-ascii-codes", text, fields);
}

export function textToBinary(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("text-to-binary", text, fields);
}

export function textToOctal(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("text-to-octal", text, fields);
}

export function urlDecoder(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("url-decoder", text, fields);
}

export function utmRemover(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("utm-remover", text, fields);
}

