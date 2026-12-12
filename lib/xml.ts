// Prettier has no built-in XML parser, and its HTML parser rewrites XML
// (void elements, whitespace, casing rules), so XML/SVG/Android layouts get
// their own small pretty-printer.

const TOKEN_PATTERN = /<!\[CDATA\[[\s\S]*?\]\]>|<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!(?:"[^"]*"|'[^']*'|[^'">])*>|<(?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+/g;

function isOpeningTag(token: string) {
    return /^<[^!?/]/.test(token) && !token.endsWith("/>");
}

export function formatXml(xml: string, indent = "  "): string {
    const tokens = xml.trim().match(TOKEN_PATTERN) ?? [];
    const lines: string[] = [];
    let depth = 0;

    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];

        if (/^[^<]/.test(token)) {
            const text = token.trim();
            if (text) lines.push(indent.repeat(depth) + text);
            continue;
        }

        if (token.startsWith("</")) {
            depth = Math.max(0, depth - 1);
            lines.push(indent.repeat(depth) + token);
            continue;
        }

        if (isOpeningTag(token)) {
            // Keep <tag>text</tag> on one line.
            const next = tokens[i + 1];
            const after = tokens[i + 2];
            if (next !== undefined && /^[^<]/.test(next) && after?.startsWith("</")) {
                lines.push(indent.repeat(depth) + token + next.trim() + after);
                i += 2;
                continue;
            }
            if (next?.startsWith("</")) {
                lines.push(indent.repeat(depth) + token + next);
                i += 1;
                continue;
            }
            lines.push(indent.repeat(depth) + token);
            depth++;
            continue;
        }

        lines.push(indent.repeat(depth) + token);
    }

    return lines.join("\n");
}

// Checks tag nesting without a DOM (Node, Cloudflare Workers): every start
// tag is closed in order, quotes in tags are balanced, and there is exactly
// one root element. Comments, CDATA, processing instructions and the doctype
// are skipped. Returns the first problem found, or null.
export function checkXmlStructure(xml: string): string | null {
    const stack: string[] = [];
    let roots = 0;
    let i = 0;
    const lineOf = (pos: number) => xml.slice(0, pos).split("\n").length;
    while (i < xml.length) {
        const lt = xml.indexOf("<", i);
        if (lt === -1) {
            if (stack.length === 0 && xml.slice(i).trim() && roots > 0) return `Text after the root element on line ${lineOf(i)}.`;
            break;
        }
        if (stack.length === 0 && xml.slice(i, lt).trim()) return `Text outside the root element on line ${lineOf(i)}.`;
        const skip = (open: string, close: string) => {
            if (!xml.startsWith(open, lt)) return -1;
            const end = xml.indexOf(close, lt + open.length);
            return end === -1 ? -2 : end + close.length;
        };
        let next = skip("<!--", "-->");
        if (next === -1) next = skip("<![CDATA[", "]]>");
        if (next === -1) next = skip("<?", "?>");
        if (next === -1 && /^<!DOCTYPE/i.test(xml.slice(lt, lt + 9))) next = skip("<!", ">");
        if (next === -2) return `Unterminated comment, CDATA section or declaration on line ${lineOf(lt)}.`;
        if (next > 0) {
            i = next;
            continue;
        }
        // A tag: find its end, ignoring ">" inside quoted attribute values.
        let j = lt + 1;
        let quote: string | null = null;
        while (j < xml.length && (quote || xml[j] !== ">")) {
            if (quote) {
                if (xml[j] === quote) quote = null;
            } else if (xml[j] === '"' || xml[j] === "'") quote = xml[j];
            j++;
        }
        if (j >= xml.length) return `Unclosed tag on line ${lineOf(lt)}.`;
        const body = xml.slice(lt + 1, j);
        const name = body.match(/^\/?\s*([A-Za-z_][\w.:-]*)/)?.[1];
        if (!name) return `Invalid tag "<${body.slice(0, 20)}>" on line ${lineOf(lt)}.`;
        if (body.startsWith("/")) {
            const open = stack.pop();
            if (open !== name) return open ? `Expected </${open}> but found </${name}> on line ${lineOf(lt)}.` : `Unexpected </${name}> on line ${lineOf(lt)}.`;
        } else if (!body.endsWith("/")) {
            if (stack.length === 0 && ++roots > 1) return `More than one root element (second one on line ${lineOf(lt)}).`;
            stack.push(name);
        } else if (stack.length === 0 && ++roots > 1) {
            return `More than one root element (second one on line ${lineOf(lt)}).`;
        }
        i = j + 1;
    }
    if (stack.length) return `<${stack[stack.length - 1]}> is never closed.`;
    if (roots === 0) return "The document has no root element.";
    return null;
}

// Reports the first well-formedness error, or null. Uses the browser's XML
// parser when there is one, and checkXmlStructure otherwise.
export function findXmlError(xml: string): string | null {
    if (typeof DOMParser === "undefined") return checkXmlStructure(xml);
    const doc = new DOMParser().parseFromString(xml, "application/xml");
    const error = doc.getElementsByTagName("parsererror")[0];
    if (!error) return null;
    const message = error.textContent?.replace(/\s+/g, " ").trim() || "The document is not well-formed XML.";
    return message.replace(/^This page contains the following errors:\s*/i, "").replace(/\s*Below is a rendering.*$/i, "");
}
