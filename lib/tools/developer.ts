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

/* eslint-disable @typescript-eslint/no-unused-vars */
export function htmlFormatter(
    text: string | null | undefined,
    fields: Record<string, string> = {}
): string {
    if (text == null || text === "") return "";

    const html = String(text).replace(/\r\n|\r/g, "\n");

    if (!html.trim()) return "";

    // Tokenize: split into angle-bracket tags and text content
    const parts: string[] = [];
    let i = 0;
    while (i < html.length) {
        if (html.charAt(i) === "<") {
            const gt = html.indexOf(">", i);
            if (gt === -1) {
                parts.push(html.slice(i));
                break;
            }
            parts.push(html.slice(i, gt + 1));
            i = gt + 1;
        } else {
            const lt = html.indexOf("<", i);
            const txt = lt !== -1 ? html.slice(i, lt) : html.slice(i);
            if (txt.trim()) parts.push(txt);
            i = lt !== -1 ? lt : html.length;
        }
    }

    // Format with indentation
    let result = "";
    let indent = 0;
    const indentSize = 2;

    for (const part of parts) {
        if (part.startsWith("</")) {
            indent = Math.max(0, indent - 1);
            result += "\n" + " ".repeat(indent * indentSize) + part;
        } else if (part.startsWith("<") && !part.startsWith("</")) {
            const tagName = part
                .slice(1)
                .split(/\s+/)[0]
                .toLowerCase();
            if (VOID_ELEMENTS.has(tagName) || part.endsWith("/>")) {
                result += "\n" + " ".repeat(indent * indentSize) + part;
            } else {
                result += "\n" + " ".repeat(indent * indentSize) + part;
                indent += 1;
            }
        } else {
            result += part;
        }
    }

    return result.trim();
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

