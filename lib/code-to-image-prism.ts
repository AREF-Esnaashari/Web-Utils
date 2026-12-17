import Prism from "prismjs";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-markup";
import "prismjs/components/prism-markup-templating";
import "prismjs/components/prism-css";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";
import "prismjs/components/prism-csharp";
import "prismjs/components/prism-java";
import "prismjs/components/prism-python";
import "prismjs/components/prism-go";
import "prismjs/components/prism-rust";
import "prismjs/components/prism-ruby";
import "prismjs/components/prism-php";
import "prismjs/components/prism-sql";
import "prismjs/components/prism-yaml";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-swift";
import "prismjs/components/prism-kotlin";
import "prismjs/components/prism-markdown";
import "prismjs/components/prism-json";

import {
    renderCodeToSvg,
    resolveCodeLanguage,
    resolveTokenColor,
    validateCodeInput,
    validateCodeToImageOptions,
    type CodeTheme,
    type CodeTokenRun,
    type CodeToImageOptions,
    type SvgCodeRenderResult,
} from "@/lib/code-to-image";

/** Tokenize normalized source code with Prism into colored line runs. */
export function tokenizeCodeWithPrism(
    code: string,
    languageId: string,
    theme: CodeTheme,
): CodeTokenRun[][] {
    const normalized = validateCodeInput(code);
    const resolved = languageId === "auto" ? resolveCodeLanguage("auto", normalized) : languageId;
    if (resolved === "plaintext") {
        return normalized.split("\n").map((line) => (line ? [{ text: line, color: theme.text }] : []));
    }

    const grammar = Prism.languages[resolved] ?? Prism.languages.markup;
    if (!grammar) {
        return normalized.split("\n").map((line) => (line ? [{ text: line, color: theme.text }] : []));
    }

    const tokens = Prism.tokenize(normalized, grammar);
    const lines: CodeTokenRun[][] = [[]];

    const pushSegment = (text: string, color: string) => {
        if (!text) return;
        const chunks = text.split("\n");
        for (let i = 0; i < chunks.length; i++) {
            const chunk = chunks[i];
            if (chunk.length > 0) {
                const line = lines[lines.length - 1];
                const prev = line[line.length - 1];
                if (prev && prev.color === color) {
                    prev.text += chunk;
                } else {
                    line.push({ text: chunk, color });
                }
            }
            if (i < chunks.length - 1) {
                lines.push([]);
            }
        }
    };

    const walk = (list: (string | Prism.Token)[], currentColor: string) => {
        for (const token of list) {
            if (typeof token === "string") {
                pushSegment(token, currentColor);
                continue;
            }
            const aliases = [
                token.type,
                ...(Array.isArray(token.alias) ? token.alias : token.alias ? [token.alias] : []),
            ];
            const tokenColor = resolveTokenColor(theme, aliases);
            if (Array.isArray(token.content)) {
                walk(token.content, tokenColor);
            } else if (typeof token.content === "string") {
                pushSegment(token.content, tokenColor);
            }
        }
    };

    walk(tokens, theme.text);
    return lines;
}

/** Convenience helper that tokenizes with Prism and renders standalone SVG. */
export function renderSyntaxHighlightedSvg(
    code: string,
    rawOptions: Partial<CodeToImageOptions> = {},
): SvgCodeRenderResult {
    const normalized = validateCodeInput(code);
    const options = validateCodeToImageOptions(rawOptions);
    const resolvedLanguage = resolveCodeLanguage(options.languageId, normalized);
    const layout = tokenizeCodeWithPrism(
        normalized,
        resolvedLanguage,
        // Use theme from computeCodeImageLayout validation via dynamic lookup
        validateTheme(options.themeId),
    );
    return renderCodeToSvg(normalized, { ...options, languageId: resolvedLanguage }, layout);
}

import { getCodeTheme } from "@/lib/code-to-image";

function validateTheme(themeId: string): CodeTheme {
    return getCodeTheme(themeId);
}
