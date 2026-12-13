import { jsonrepair } from 'jsonrepair';

export function parseMultipleJson(content: string): unknown[] {
    const text = content.trim();
    if (!text) return [];

    // Try a single JSON object first (most common case, fastest)
    try {
        return [JSON.parse(text)];
    } catch {}

    const results: unknown[] = [];
    let i = 0;

    function skipWhitespaceAndCommas() {
        while (i < text.length && (/\s/.test(text[i]) || text[i] === ',')) {
            i++;
        }
    }

    while (i < text.length) {
        skipWhitespaceAndCommas();
        if (i >= text.length) break;

        const char = text[i];
        const start = i;

        if (char === '{' || char === '[') {
            // Read until balanced
            let braces = 0;
            let brackets = 0;
            let inString = false;
            let escape = false;

            while (i < text.length) {
                const c = text[i];
                if (escape) {
                    escape = false;
                } else if (c === '\\') {
                    escape = true;
                } else if (c === '"') {
                    inString = !inString;
                } else if (!inString) {
                    if (c === '{') braces++;
                    if (c === '}') braces--;
                    if (c === '[') brackets++;
                    if (c === ']') brackets--;
                }

                i++;

                if (!inString && braces === 0 && brackets === 0) {
                    break;
                }
            }

            if (braces === 0 && brackets === 0) {
                const chunk = text.substring(start, i);
                try {
                    results.push(JSON.parse(chunk));
                } catch {
                    try {
                        const repaired = jsonrepair(chunk);
                        results.push(JSON.parse(repaired));
                    } catch {}
                }
            } else {
                // Unbalanced, skip one char to prevent infinite loop
                i++;
            }
        } else if (char === '"') {
            // String literal
            let escape = false;
            i++;
            while (i < text.length) {
                const c = text[i];
                if (escape) {
                    escape = false;
                } else if (c === '\\') {
                    escape = true;
                } else if (c === '"') {
                    i++;
                    break;
                }
                i++;
            }
            try {
                results.push(JSON.parse(text.substring(start, i)));
            } catch {}
        } else {
            // Number, boolean, null
            while (i < text.length && !/\s|,|\]|\}/.test(text[i])) {
                i++;
            }
            if (i > start) {
                const chunk = text.substring(start, i);
                try {
                    results.push(JSON.parse(chunk));
                } catch {
                    try {
                        results.push(JSON.parse(jsonrepair(chunk)));
                    } catch {}
                }
            } else {
                i++;
            }
        }
    }

    if (results.length > 0) return results;

    throw new Error('Invalid JSON format');
}

export function formatMultipleJson(content: string): string {
    try {
        const parsedArray = parseMultipleJson(content);
        return parsedArray.map(obj => JSON.stringify(obj, null, 2)).join('\n\n');
    } catch {
        return content;
    }
}

export type JsonIndent = 2 | 4 | "\t";

export interface JsonStats {
    bytes: number;
    lines: number;
    keys: number;
    nodes: number;
    maxDepth: number;
}

export type JsonValidationResult =
    | { valid: true; stats: JsonStats; documents: number }
    | { valid: false; error: string; line?: number; column?: number };

export function computeJsonStats(value: unknown, rawText = ""): JsonStats {
    let keys = 0;
    let nodes = 0;
    let maxDepth = 0;

    function walk(node: unknown, depth: number) {
        nodes += 1;
        if (depth > maxDepth) maxDepth = depth;
        if (node !== null && typeof node === "object") {
            if (Array.isArray(node)) {
                for (let i = 0; i < node.length; i += 1) {
                    walk(node[i], depth + 1);
                }
            } else {
                const entries = Object.entries(node as Record<string, unknown>);
                keys += entries.length;
                for (const [, v] of entries) {
                    walk(v, depth + 1);
                }
            }
        }
    }

    walk(value, 0);
    const bytes = new TextEncoder().encode(rawText).byteLength;
    const lines = rawText ? rawText.split(/\r?\n/).length : 0;
    return { bytes, lines, keys, nodes, maxDepth };
}

function locateJsonError(text: string, message: string): { line?: number; column?: number } {
    const lineCol = message.match(/line\s+(\d+)\s+column\s+(\d+)/i);
    if (lineCol) {
        return { line: Number(lineCol[1]), column: Number(lineCol[2]) };
    }
    const posMatch = message.match(/position\s+(\d+)/i);
    if (!posMatch) return {};
    const pos = Math.min(text.length, Math.max(0, Number(posMatch[1])));
    const before = text.slice(0, pos).split(/\r?\n/);
    return { line: before.length, column: before[before.length - 1].length + 1 };
}

export function validateJson(content: string): JsonValidationResult {
    const trimmed = content.trim();
    if (!trimmed) {
        return { valid: false, error: "Input is empty." };
    }
    try {
        const parsed = JSON.parse(trimmed);
        return { valid: true, documents: 1, stats: computeJsonStats(parsed, content) };
    } catch (err) {
        try {
            const docs = parseMultipleJson(trimmed);
            if (docs.length > 1) {
                return { valid: true, documents: docs.length, stats: computeJsonStats(docs, content) };
            }
        } catch {
            // Fall through to report exact JSON.parse syntax error
        }
        const message = err instanceof Error ? err.message : "Invalid JSON";
        return { valid: false, error: message, ...locateJsonError(trimmed, message) };
    }
}

export function sortJsonKeys(value: unknown): unknown {
    if (Array.isArray(value)) {
        return value.map(sortJsonKeys);
    }
    if (value !== null && typeof value === "object") {
        const sorted: Record<string, unknown> = {};
        for (const key of Object.keys(value as Record<string, unknown>).sort((a, b) => a.localeCompare(b))) {
            sorted[key] = sortJsonKeys((value as Record<string, unknown>)[key]);
        }
        return sorted;
    }
    return value;
}

export function formatJson(
    content: string,
    options: { indent?: JsonIndent; sortKeys?: boolean } = {}
): string {
    const indent = options.indent ?? 2;
    const docs = parseMultipleJson(content);
    return docs
        .map((doc) => {
            const target = options.sortKeys ? sortJsonKeys(doc) : doc;
            return JSON.stringify(target, null, indent);
        })
        .join("\n\n");
}

export function minifyJson(content: string): string {
    const docs = parseMultipleJson(content);
    return docs.map((doc) => JSON.stringify(doc)).join("\n");
}

export function repairJson(content: string, indent: JsonIndent = 2): string {
    const normalized = content.replace(/\u00a0/g, " ");
    const repaired = jsonrepair(normalized);
    const parsed = JSON.parse(repaired);
    return JSON.stringify(parsed, null, indent);
}

export function escapeJsonString(content: string): string {
    return JSON.stringify(content);
}

export function unescapeJsonString(content: string): string {
    const parsed = JSON.parse(content.trim());
    if (typeof parsed !== "string") {
        throw new Error("Input must be a JSON-encoded string literal.");
    }
    return parsed;
}
