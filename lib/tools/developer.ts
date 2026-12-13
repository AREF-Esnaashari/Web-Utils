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

function htmlAttributeToJsx(attr: string): string {
    const trimmed = attr.trim();
    if (!trimmed) return "";
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) return trimmed;
    const name = trimmed.slice(0, eqIdx).trim();
    const value = trimmed.slice(eqIdx + 1).trim();
    if (name === "class") return `className=${value}`;
    return `${name}="${value}"`;
}

function htmlTagToJsx(tagName: string, attributes: string[], children: string): string {
    const attrStr = attributes.length > 0 ? " " + attributes.join(" ") : "";
    if (children.trim()) return `<${tagName}${attrStr}>${children}</${tagName}>`;
    return `<${tagName}${attrStr} />`;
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

    const tagsToSelfClose: Record<string, boolean> = {
        area: true, base: true, br: true, col: true, embed: true, hr: true, img: true,
        input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true,
    };

    const lines = html.split(/\r?\n/);
    const jsxLines: string[] = [];

    for (const line of lines) {
        let processed = line;

        while (processed.length > 0) {
            const openMatch = processed.match(/<([a-zA-Z][a-zA-Z0-9-]*)([^>]*)>/);
            if (!openMatch) {
                jsxLines.push(processed);
                processed = "";
                break;
            }

            const tagName = openMatch[1];
            const attrsRaw = openMatch[2].slice(0, -1);
            const isKnownSelfClose = tagsToSelfClose[tagName.toLowerCase()];

            let attributes: string[] = [];
            if (attrsRaw && !isKnownSelfClose) {
                attributes = attrsRaw.split(/\s+/).filter((a) => a.trim());
            }

            const jsxAttrs = attributes.map(htmlAttributeToJsx).filter((a) => a.trim());

            let children = "";
            const closeIdx = processed.indexOf("</" + tagName + ">");
            if (closeIdx !== -1) {
                children = processed.slice(openMatch[0].length, closeIdx);
                processed = processed.slice(closeIdx + `</${tagName}>`.length);
            } else if (isKnownSelfClose) {
                processed = processed.slice(openMatch[0].length);
            } else {
                const restIndex = openMatch[0].indexOf(">") + 1;
                if (restIndex > 0 && restIndex < processed.length) {
                    children = processed.slice(restIndex);
                    processed = "";
                } else {
                    processed = "";
                }
            }

            const jsxTag = htmlTagToJsx(tagName, jsxAttrs, children.trim());
            jsxLines.push(jsxTag);
        }
    }

    return jsxLines.join("\n").trim();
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

