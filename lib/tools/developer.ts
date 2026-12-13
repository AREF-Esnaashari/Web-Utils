import { runCatalogTool } from "@/lib/catalog-ops";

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

export function htmlToJsx(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("html-to-jsx", text, fields);
}

export function httpHeadersReference(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("http-headers-reference", text, fields);
}

export function httpStatusCodes(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("http-status-codes", text, fields);
}

export function ipAddressConverter(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("ip-address-converter", text, fields);
}

export function ipRangeToCidr(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("ip-range-to-cidr", text, fields);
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

