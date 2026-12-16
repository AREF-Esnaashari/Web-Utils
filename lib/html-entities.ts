/**
 * DOM-free HTML entity encoder used by /html-entity-encoder and the MCP server.
 * Supports named HTML5 character references, decimal numeric references (&#N;),
 * and hexadecimal numeric references (&#xHEX;), including full Unicode astral
 * code points (surrogate pairs).
 */

export type HtmlEntityFormat = "named" | "decimal" | "hex";
export type HtmlEntityScope = "non-ascii" | "special" | "all";

export interface HtmlEntityEncodeOptions {
    /** Entity syntax to emit. Default "named". */
    format: HtmlEntityFormat;
    /** Which characters to encode. Default "non-ascii". */
    scope: HtmlEntityScope;
    /** Encode ASCII double and single quotes (" and ') in special/non-ascii modes. Default true. */
    encodeQuotes: boolean;
    /** Skip already-valid &name;, &#123;, and &#x1F; sequences instead of double-encoding &. Default false. */
    preserveExistingEntities: boolean;
}

export const HTML_ENTITY_FORMATS: readonly HtmlEntityFormat[] = ["named", "decimal", "hex"];
export const HTML_ENTITY_SCOPES: readonly HtmlEntityScope[] = ["non-ascii", "special", "all"];

export const DEFAULT_HTML_ENTITY_OPTIONS: HtmlEntityEncodeOptions = {
    format: "named",
    scope: "non-ascii",
    encodeQuotes: true,
    preserveExistingEntities: false,
};

export interface HtmlEntityEncodeResult {
    text: string;
    encodedCount: number;
    preservedCount: number;
    unchangedCount: number;
}

const NAMED_ENTITIES: Record<number, string> = {
    0x0022: "&quot;",
    0x0026: "&amp;",
    0x0027: "&apos;",
    0x003c: "&lt;",
    0x003e: "&gt;",
    0x00a0: "&nbsp;",
    0x00a1: "&iexcl;",
    0x00a2: "&cent;",
    0x00a3: "&pound;",
    0x00a4: "&curren;",
    0x00a5: "&yen;",
    0x00a6: "&brvbar;",
    0x00a7: "&sect;",
    0x00a8: "&uml;",
    0x00a9: "&copy;",
    0x00aa: "&ordf;",
    0x00ab: "&laquo;",
    0x00ac: "&not;",
    0x00ad: "&shy;",
    0x00ae: "&reg;",
    0x00af: "&macr;",
    0x00b0: "&deg;",
    0x00b1: "&plusmn;",
    0x00b2: "&sup2;",
    0x00b3: "&sup3;",
    0x00b4: "&acute;",
    0x00b5: "&micro;",
    0x00b6: "&para;",
    0x00b7: "&middot;",
    0x00b8: "&cedil;",
    0x00b9: "&sup1;",
    0x00ba: "&ordm;",
    0x00bb: "&raquo;",
    0x00bc: "&frac14;",
    0x00bd: "&frac12;",
    0x00be: "&frac34;",
    0x00bf: "&iquest;",
    0x00c0: "&Agrave;",
    0x00c1: "&Aacute;",
    0x00c2: "&Acirc;",
    0x00c3: "&Atilde;",
    0x00c4: "&Auml;",
    0x00c5: "&Aring;",
    0x00c6: "&AElig;",
    0x00c7: "&Ccedil;",
    0x00c8: "&Egrave;",
    0x00c9: "&Eacute;",
    0x00ca: "&Ecirc;",
    0x00cb: "&Euml;",
    0x00cc: "&Igrave;",
    0x00cd: "&Iacute;",
    0x00ce: "&Icirc;",
    0x00cf: "&Iuml;",
    0x00d0: "&ETH;",
    0x00d1: "&Ntilde;",
    0x00d2: "&Ograve;",
    0x00d3: "&Oacute;",
    0x00d4: "&Ocirc;",
    0x00d5: "&Otilde;",
    0x00d6: "&Ouml;",
    0x00d7: "&times;",
    0x00d8: "&Oslash;",
    0x00d9: "&Ugrave;",
    0x00da: "&Uacute;",
    0x00db: "&Ucirc;",
    0x00dc: "&Uuml;",
    0x00dd: "&Yacute;",
    0x00de: "&THORN;",
    0x00df: "&szlig;",
    0x00e0: "&agrave;",
    0x00e1: "&aacute;",
    0x00e2: "&acirc;",
    0x00e3: "&atilde;",
    0x00e4: "&auml;",
    0x00e5: "&aring;",
    0x00e6: "&aelig;",
    0x00e7: "&ccedil;",
    0x00e8: "&egrave;",
    0x00e9: "&eacute;",
    0x00ea: "&ecirc;",
    0x00eb: "&euml;",
    0x00ec: "&igrave;",
    0x00ed: "&iacute;",
    0x00ee: "&icirc;",
    0x00ef: "&iuml;",
    0x00f0: "&eth;",
    0x00f1: "&ntilde;",
    0x00f2: "&ograve;",
    0x00f3: "&oacute;",
    0x00f4: "&ocirc;",
    0x00f5: "&otilde;",
    0x00f6: "&ouml;",
    0x00f7: "&divide;",
    0x00f8: "&oslash;",
    0x00f9: "&ugrave;",
    0x00fa: "&uacute;",
    0x00fb: "&ucirc;",
    0x00fc: "&uuml;",
    0x00fd: "&yacute;",
    0x00fe: "&thorn;",
    0x00ff: "&yuml;",
    0x0152: "&OElig;",
    0x0153: "&oelig;",
    0x0160: "&Scaron;",
    0x0161: "&scaron;",
    0x0178: "&Yuml;",
    0x0192: "&fnof;",
    0x02c6: "&circ;",
    0x02dc: "&tilde;",
    0x0391: "&Alpha;",
    0x0392: "&Beta;",
    0x0393: "&Gamma;",
    0x0394: "&Delta;",
    0x0395: "&Epsilon;",
    0x03b1: "&alpha;",
    0x03b2: "&beta;",
    0x03b3: "&gamma;",
    0x03b4: "&delta;",
    0x03c0: "&pi;",
    0x03c3: "&sigma;",
    0x03c9: "&omega;",
    0x2002: "&ensp;",
    0x2003: "&emsp;",
    0x2009: "&thinsp;",
    0x200c: "&zwnj;",
    0x200d: "&zwj;",
    0x2013: "&ndash;",
    0x2014: "&mdash;",
    0x2018: "&lsquo;",
    0x2019: "&rsquo;",
    0x201a: "&sbquo;",
    0x201c: "&ldquo;",
    0x201d: "&rdquo;",
    0x201e: "&bdquo;",
    0x2020: "&dagger;",
    0x2021: "&Dagger;",
    0x2022: "&bull;",
    0x2026: "&hellip;",
    0x2030: "&permil;",
    0x2039: "&lsaquo;",
    0x203a: "&rsaquo;",
    0x20ac: "&euro;",
    0x2122: "&trade;",
    0x2190: "&larr;",
    0x2191: "&uarr;",
    0x2192: "&rarr;",
    0x2193: "&darr;",
    0x2194: "&harr;",
    0x2212: "&minus;",
    0x221e: "&infin;",
    0x2248: "&asymp;",
    0x2260: "&ne;",
    0x2264: "&le;",
    0x2265: "&ge;",
    0x2660: "&spades;",
    0x2663: "&clubs;",
    0x2665: "&hearts;",
    0x2666: "&diams;",
};

const EXISTING_ENTITY_RE = /^&(?:[A-Za-z][A-Za-z0-9]{1,31}|#[0-9]{1,7}|#(?:x|X)[0-9A-Fa-f]{1,6});/;

export const HTML_ENTITY_REFERENCE_ROWS: readonly {
    char: string;
    label: string;
    named: string;
    decimal: string;
    hex: string;
}[] = [
    { char: "&", label: "Ampersand", named: "&amp;", decimal: "&#38;", hex: "&#x26;" },
    { char: "<", label: "Less-than", named: "&lt;", decimal: "&#60;", hex: "&#x3C;" },
    { char: ">", label: "Greater-than", named: "&gt;", decimal: "&#62;", hex: "&#x3E;" },
    { char: '"', label: "Double quote", named: "&quot;", decimal: "&#34;", hex: "&#x22;" },
    { char: "'", label: "Single quote", named: "&apos;", decimal: "&#39;", hex: "&#x27;" },
    { char: "©", label: "Copyright", named: "&copy;", decimal: "&#169;", hex: "&#xA9;" },
    { char: "—", label: "Em dash", named: "&mdash;", decimal: "&#8212;", hex: "&#x2014;" },
    { char: "€", label: "Euro sign", named: "&euro;", decimal: "&#8364;", hex: "&#x20AC;" },
];

export function validateHtmlEntityOptions(
    partial: Partial<HtmlEntityEncodeOptions> = {},
): HtmlEntityEncodeOptions {
    const merged: HtmlEntityEncodeOptions = {
        ...DEFAULT_HTML_ENTITY_OPTIONS,
        ...partial,
    };
    if (!HTML_ENTITY_FORMATS.includes(merged.format)) {
        throw new Error(`"format" must be one of: ${HTML_ENTITY_FORMATS.join(", ")}.`);
    }
    if (!HTML_ENTITY_SCOPES.includes(merged.scope)) {
        throw new Error(`"scope" must be one of: ${HTML_ENTITY_SCOPES.join(", ")}.`);
    }
    if (typeof merged.encodeQuotes !== "boolean") {
        throw new Error('"encodeQuotes" must be true or false.');
    }
    if (typeof merged.preserveExistingEntities !== "boolean") {
        throw new Error('"preserveExistingEntities" must be true or false.');
    }
    return merged;
}

function isHtmlSpecial(codePoint: number, encodeQuotes: boolean): boolean {
    if (codePoint === 0x26 || codePoint === 0x3c || codePoint === 0x3e) return true;
    if (encodeQuotes && (codePoint === 0x22 || codePoint === 0x27)) return true;
    return false;
}

function shouldEncodeCodePoint(codePoint: number, options: HtmlEntityEncodeOptions): boolean {
    if (codePoint === 0x0a || codePoint === 0x0d) return false;
    if (options.scope === "all") {
        if (codePoint === 0x22 || codePoint === 0x27) return options.encodeQuotes;
        return true;
    }
    if (isHtmlSpecial(codePoint, options.encodeQuotes)) return true;
    if (options.scope === "non-ascii") {
        // Encode non-ASCII (> 127) and non-whitespace ASCII control chars (< 32 except tab).
        return codePoint > 0x7e || (codePoint < 0x20 && codePoint !== 0x09);
    }
    return false;
}

function formatCodePoint(codePoint: number, format: HtmlEntityFormat): string {
    if (format === "named") {
        const named = NAMED_ENTITIES[codePoint];
        if (named) return named;
        return `&#${codePoint};`;
    }
    if (format === "hex") {
        return `&#x${codePoint.toString(16).toUpperCase()};`;
    }
    return `&#${codePoint};`;
}

/**
 * Encodes HTML characters and/or Unicode symbols into HTML character references.
 * Throws an explicit error on non-string or empty input or invalid options.
 */
export function encodeHtmlEntities(
    input: string,
    partialOptions: Partial<HtmlEntityEncodeOptions> = {},
): HtmlEntityEncodeResult {
    if (typeof input !== "string") {
        throw new Error("The input must be text.");
    }
    if (input.length === 0) {
        throw new Error("Enter some text or HTML to encode.");
    }
    const options = validateHtmlEntityOptions(partialOptions);

    let output = "";
    let encodedCount = 0;
    let preservedCount = 0;
    let unchangedCount = 0;

    let i = 0;
    while (i < input.length) {
        if (options.preserveExistingEntities && input.charCodeAt(i) === 0x26) {
            const match = EXISTING_ENTITY_RE.exec(input.slice(i, i + 40));
            if (match) {
                output += match[0];
                preservedCount += 1;
                i += match[0].length;
                continue;
            }
        }

        const codePoint = input.codePointAt(i)!;
        const unitLen = codePoint > 0xffff ? 2 : 1;

        if (shouldEncodeCodePoint(codePoint, options)) {
            output += formatCodePoint(codePoint, options.format);
            encodedCount += 1;
        } else {
            output += input.slice(i, i + unitLen);
            unchangedCount += 1;
        }
        i += unitLen;
    }

    return {
        text: output,
        encodedCount,
        preservedCount,
        unchangedCount,
    };
}

function parseBoolField(raw: string | undefined, fallback: boolean): boolean {
    if (raw === undefined || raw.trim() === "") return fallback;
    const normalized = raw.trim().toLowerCase();
    if (normalized === "true" || normalized === "1" || normalized === "yes") return true;
    if (normalized === "false" || normalized === "0" || normalized === "no") return false;
    throw new Error(`Boolean field value "${raw}" must be true or false.`);
}

export function parseHtmlEntityOptionsFromFields(
    fields: Record<string, string>,
): HtmlEntityEncodeOptions {
    const format = (fields.format?.trim().toLowerCase() ||
        DEFAULT_HTML_ENTITY_OPTIONS.format) as HtmlEntityFormat;
    const scope = (fields.scope?.trim().toLowerCase() ||
        DEFAULT_HTML_ENTITY_OPTIONS.scope) as HtmlEntityScope;
    const encodeQuotes = parseBoolField(fields.encodeQuotes, DEFAULT_HTML_ENTITY_OPTIONS.encodeQuotes);
    const preserveExistingEntities = parseBoolField(
        fields.preserveExistingEntities,
        DEFAULT_HTML_ENTITY_OPTIONS.preserveExistingEntities,
    );

    return validateHtmlEntityOptions({
        format,
        scope,
        encodeQuotes,
        preserveExistingEntities,
    });
}
