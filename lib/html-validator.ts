function getLineAndCol(text: string, charIndex: number): { line: number; col: number } {
    let line = 1;
    let col = 1;
    for (let i = 0; i < charIndex && i < text.length; i++) {
        if (text[i] === "\n") {
            line++;
            col = 1;
        } else {
            col++;
        }
    }
    return { line, col };
}

const SELF_CLOSING: Set<string> = new Set([
    "area", "base", "br", "col", "embed", "hr", "img", "input", "link",
    "meta", "param", "source", "track", "wbr",
]);

export interface HtmlValidationIssue {
    line: number;
    col: number;
    message: string;
}

const OPENING_TAG = /^<([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*?>/;
const CLOSING_TAG = /^<\/([a-zA-Z][a-zA-Z0-9-]*)\s*>/;
const COMMENT = /^<!--[\s\S]*?(?:-->|$)/;
const DECLARATION = /^<![^>]*>/;
const PROCESSING_INSTRUCTION = /^<\?[\s\S]*?(?:\?>|$)/;

export function validateHtmlIssues(text: string): HtmlValidationIssue[] {
    const issues: HtmlValidationIssue[] = [];

    if (!text.trim()) {
        return [{ line: 1, col: 1, message: "No HTML input provided." }];
    }

    const hasDoctype = /^\s*<!DOCTYPE\s+html\s*>/i.test(text);
    const hasHtmlTag = /<html\b/i.test(text);
    const hasHeadTag = /<head\b/i.test(text);
    const hasBodyTag = /<body\b/i.test(text);

    if (!hasDoctype) {
        issues.push({ line: 1, col: 1, message: "Consider adding a DOCTYPE declaration." });
    }
    if (!hasHtmlTag) {
        issues.push({ line: 1, col: 1, message: "Missing <html> tag." });
    }
    if (!hasHeadTag) {
        issues.push({ line: 1, col: 1, message: "Missing <head> tag." });
    }
    if (!hasBodyTag) {
        issues.push({ line: 1, col: 1, message: "Missing <body> tag." });
    }

    const tagStack: { name: string; line: number }[] = [];

    let searchPos = 0;
    while (searchPos < text.length) {
        const tagStart = text.indexOf("<", searchPos);
        if (tagStart === -1) break;

        const rest = text.slice(tagStart);

        const comment = rest.match(COMMENT);
        if (comment) {
            searchPos = tagStart + comment[0].length;
            continue;
        }

        const declaration = rest.match(DECLARATION);
        if (declaration) {
            searchPos = tagStart + declaration[0].length;
            continue;
        }

        const instruction = rest.match(PROCESSING_INSTRUCTION);
        if (instruction) {
            searchPos = tagStart + instruction[0].length;
            continue;
        }

        const { line, col } = getLineAndCol(text, tagStart);

        const closeMatch = rest.match(CLOSING_TAG);
        if (closeMatch) {
            const name = closeMatch[1].toLowerCase();
            if (tagStack.length === 0) {
                issues.push({
                    line,
                    col,
                    message: `Unexpected closing tag </${name}>`,
                });
            } else if (tagStack[tagStack.length - 1].name !== name) {
                issues.push({
                    line,
                    col,
                    message: `Closing tag </${name}> does not match <${tagStack[tagStack.length - 1].name}>`,
                });
            } else {
                tagStack.pop();
            }
            searchPos = tagStart + closeMatch[0].length;
            continue;
        }

        const openMatch = rest.match(OPENING_TAG);
        if (openMatch) {
            const name = openMatch[1].toLowerCase();
            const isSelfClosing = /\/\s*>$/.test(openMatch[0]);
            if (!SELF_CLOSING.has(name) && !isSelfClosing) {
                tagStack.push({ name, line });
            }
            searchPos = tagStart + openMatch[0].length;
            continue;
        }

        // A "<" that does not start a tag (e.g. text content); keep scanning.
        searchPos = tagStart + 1;
    }

    while (tagStack.length > 0) {
        const item = tagStack.pop()!;
        issues.push({
            line: item.line,
            col: 1,
            message: `Unclosed tag <${item.name}>`,
        });
    }

    return issues;
}

export function validateHtml(text: string): string {
    if (!text.trim()) {
        return "Error: No HTML input provided.";
    }

    const issues = validateHtmlIssues(text);
    if (issues.length === 0) {
        return "HTML is valid.";
    }
    return issues.map((issue) => `${issue.line}:${issue.col}: ${issue.message}`).join("\n");
}
