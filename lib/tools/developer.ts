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

export function htmlFormatter(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("html-formatter", text, fields);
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
    children: HtmlNode[];
    selfClosing: boolean;
}

type HtmlNode = HtmlElement | { kind: "text"; value: string };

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

function parseHtml(input: string): HtmlNode[] {
    const root: { tag: string; children: HtmlNode[] } = { tag: "", children: [] };
    const stack: { tag: string; children: HtmlNode[] }[] = [root];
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

function htmlAttributeToJsx(attribute: HtmlAttribute): string {
    const name = attribute.name === "class"
        ? "className"
        : attribute.name === "for"
            ? "htmlFor"
            : attribute.name;

    if (attribute.value === null) return name;

    const value = attribute.value.startsWith('"') || attribute.value.startsWith("'")
        ? attribute.value
        : `"${attribute.value}"`;

    return `${name}=${value}`;
}

function htmlNodeToJsx(node: HtmlNode): string {
    if (node.kind === "text") return node.value;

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

export function httpHeadersReference(text: string, fields: Record<string, string> = {}): string | Promise<string> {
    return runCatalogTextDev("http-headers-reference", text, fields);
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

