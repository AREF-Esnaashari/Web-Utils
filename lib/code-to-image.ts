export const MAX_CODE_LENGTH = 50_000;
export const MAX_CODE_LINES = 500;
export const MAX_FILENAME_LENGTH = 80;
export const MIN_FONT_SIZE = 10;
export const MAX_FONT_SIZE = 32;
export const MIN_PADDING = 0;
export const MAX_PADDING = 96;
export const MIN_BORDER_RADIUS = 0;
export const MAX_BORDER_RADIUS = 24;
export const MIN_START_LINE = 1;
export const MAX_START_LINE = 9999;
export const CODE_EXPORT_FORMATS = ["png", "svg", "webp", "jpeg"] as const;
export const CODE_EXPORT_SCALES = [1, 2, 3] as const;
export const CODE_WINDOW_STYLES = ["mac", "minimal", "none"] as const;
export const CODE_WIDTH_MODES = ["auto", "640", "800", "1024"] as const;

export type CodeExportFormat = (typeof CODE_EXPORT_FORMATS)[number];
export type CodeExportScale = (typeof CODE_EXPORT_SCALES)[number];
export type CodeWindowStyle = (typeof CODE_WINDOW_STYLES)[number];
export type CodeWidthMode = (typeof CODE_WIDTH_MODES)[number];

export interface CodeLanguageOption {
    id: string;
    label: string;
}

export const CODE_LANGUAGES: readonly CodeLanguageOption[] = [
    { id: "auto", label: "Auto-detect" },
    { id: "typescript", label: "TypeScript" },
    { id: "tsx", label: "TypeScript (TSX)" },
    { id: "javascript", label: "JavaScript" },
    { id: "jsx", label: "JavaScript (JSX)" },
    { id: "python", label: "Python" },
    { id: "rust", label: "Rust" },
    { id: "go", label: "Go" },
    { id: "java", label: "Java" },
    { id: "csharp", label: "C#" },
    { id: "cpp", label: "C++" },
    { id: "c", label: "C" },
    { id: "ruby", label: "Ruby" },
    { id: "php", label: "PHP" },
    { id: "swift", label: "Swift" },
    { id: "kotlin", label: "Kotlin" },
    { id: "sql", label: "SQL" },
    { id: "json", label: "JSON" },
    { id: "yaml", label: "YAML" },
    { id: "bash", label: "Bash / Shell" },
    { id: "markup", label: "HTML" },
    { id: "css", label: "CSS" },
    { id: "markdown", label: "Markdown" },
    { id: "plaintext", label: "Plain Text" },
];

export type CodeLanguageId = (typeof CODE_LANGUAGES)[number]["id"];

export interface CodeTheme {
    id: string;
    name: string;
    isDark: boolean;
    windowBg: string;
    chromeBg: string;
    text: string;
    lineNumber: string;
    highlightLineBg: string;
    borderColor: string;
    tokens: Record<string, string>;
}

export const CODE_THEMES: readonly CodeTheme[] = [
    {
        id: "midnight",
        name: "Midnight",
        isDark: true,
        windowBg: "#1e222a",
        chromeBg: "#181b22",
        text: "#abb2bf",
        lineNumber: "#5c6370",
        highlightLineBg: "rgba(97, 175, 239, 0.14)",
        borderColor: "rgba(255,255,255,0.12)",
        tokens: {
            comment: "#6c7483",
            prolog: "#6c7483",
            doctype: "#6c7483",
            cdata: "#6c7483",
            punctuation: "#abb2bf",
            property: "#d19a66",
            tag: "#e06c75",
            boolean: "#d19a66",
            number: "#d19a66",
            constant: "#d19a66",
            symbol: "#d19a66",
            selector: "#98c379",
            "attr-name": "#d19a66",
            string: "#98c379",
            char: "#98c379",
            builtin: "#56b6c2",
            inserted: "#98c379",
            operator: "#56b6c2",
            entity: "#56b6c2",
            url: "#56b6c2",
            atrule: "#c678dd",
            "attr-value": "#98c379",
            keyword: "#c678dd",
            function: "#61afef",
            "class-name": "#e5c07b",
            regex: "#98c379",
            important: "#c678dd",
            variable: "#e06c75",
        },
    },
    {
        id: "dracula",
        name: "Dracula",
        isDark: true,
        windowBg: "#282a36",
        chromeBg: "#21222c",
        text: "#f8f8f2",
        lineNumber: "#6272a4",
        highlightLineBg: "rgba(189, 147, 249, 0.16)",
        borderColor: "rgba(255,255,255,0.12)",
        tokens: {
            comment: "#6272a4",
            punctuation: "#f8f8f2",
            property: "#bd93f9",
            tag: "#ff79c6",
            boolean: "#bd93f9",
            number: "#bd93f9",
            constant: "#bd93f9",
            selector: "#50fa7b",
            "attr-name": "#50fa7b",
            string: "#f1fa8c",
            char: "#f1fa8c",
            builtin: "#8be9fd",
            operator: "#ff79c6",
            entity: "#8be9fd",
            url: "#8be9fd",
            atrule: "#ff79c6",
            "attr-value": "#f1fa8c",
            keyword: "#ff79c6",
            function: "#50fa7b",
            "class-name": "#8be9fd",
            regex: "#f1fa8c",
            important: "#ff79c6",
            variable: "#f8f8f2",
        },
    },
    {
        id: "nord",
        name: "Nord",
        isDark: true,
        windowBg: "#2e3440",
        chromeBg: "#272c36",
        text: "#d8dee9",
        lineNumber: "#616e88",
        highlightLineBg: "rgba(136, 192, 208, 0.15)",
        borderColor: "rgba(255,255,255,0.12)",
        tokens: {
            comment: "#616e88",
            punctuation: "#eceff4",
            property: "#8fbcbb",
            tag: "#81a1c1",
            boolean: "#b48ead",
            number: "#b48ead",
            constant: "#8fbcbb",
            selector: "#a3be8c",
            "attr-name": "#8fbcbb",
            string: "#a3be8c",
            char: "#a3be8c",
            builtin: "#88c0d0",
            operator: "#81a1c1",
            entity: "#88c0d0",
            url: "#88c0d0",
            atrule: "#81a1c1",
            "attr-value": "#a3be8c",
            keyword: "#81a1c1",
            function: "#88c0d0",
            "class-name": "#8fbcbb",
            regex: "#ebcb8b",
            important: "#81a1c1",
            variable: "#d8dee9",
        },
    },
    {
        id: "monokai",
        name: "Monokai",
        isDark: true,
        windowBg: "#272822",
        chromeBg: "#1f201b",
        text: "#f8f8f2",
        lineNumber: "#75715e",
        highlightLineBg: "rgba(166, 226, 46, 0.13)",
        borderColor: "rgba(255,255,255,0.12)",
        tokens: {
            comment: "#75715e",
            punctuation: "#f8f8f2",
            property: "#ae81ff",
            tag: "#f92672",
            boolean: "#ae81ff",
            number: "#ae81ff",
            constant: "#ae81ff",
            selector: "#a6e22e",
            "attr-name": "#a6e22e",
            string: "#e6db74",
            char: "#e6db74",
            builtin: "#66d9ef",
            operator: "#f92672",
            entity: "#66d9ef",
            url: "#66d9ef",
            atrule: "#f92672",
            "attr-value": "#e6db74",
            keyword: "#f92672",
            function: "#a6e22e",
            "class-name": "#a6e22e",
            regex: "#e6db74",
            important: "#f92672",
            variable: "#f8f8f2",
        },
    },
    {
        id: "github-dark",
        name: "GitHub Dark",
        isDark: true,
        windowBg: "#0d1117",
        chromeBg: "#161b22",
        text: "#e6edf3",
        lineNumber: "#6e7681",
        highlightLineBg: "rgba(88, 166, 255, 0.15)",
        borderColor: "rgba(240,246,252,0.14)",
        tokens: {
            comment: "#8b949e",
            punctuation: "#e6edf3",
            property: "#79c0ff",
            tag: "#7ee787",
            boolean: "#79c0ff",
            number: "#79c0ff",
            constant: "#79c0ff",
            selector: "#7ee787",
            "attr-name": "#79c0ff",
            string: "#a5d6ff",
            char: "#a5d6ff",
            builtin: "#ffa657",
            operator: "#ff7b72",
            entity: "#d2a8ff",
            url: "#a5d6ff",
            atrule: "#ff7b72",
            "attr-value": "#a5d6ff",
            keyword: "#ff7b72",
            function: "#d2a8ff",
            "class-name": "#ffa657",
            regex: "#7ee787",
            important: "#ff7b72",
            variable: "#ffa657",
        },
    },
    {
        id: "github-light",
        name: "GitHub Light",
        isDark: false,
        windowBg: "#ffffff",
        chromeBg: "#f6f8fa",
        text: "#24292e",
        lineNumber: "#8c959f",
        highlightLineBg: "rgba(9, 105, 218, 0.1)",
        borderColor: "rgba(27,31,36,0.14)",
        tokens: {
            comment: "#6e7781",
            punctuation: "#24292f",
            property: "#0550ae",
            tag: "#116329",
            boolean: "#0550ae",
            number: "#0550ae",
            constant: "#0550ae",
            selector: "#116329",
            "attr-name": "#8250df",
            string: "#0a3069",
            char: "#0a3069",
            builtin: "#0550ae",
            operator: "#cf222e",
            entity: "#8250df",
            url: "#0a3069",
            atrule: "#cf222e",
            "attr-value": "#0a3069",
            keyword: "#cf222e",
            function: "#8250df",
            "class-name": "#953800",
            regex: "#0a3069",
            important: "#cf222e",
            variable: "#953800",
        },
    },
    {
        id: "synthwave",
        name: "Synthwave",
        isDark: true,
        windowBg: "#241b2f",
        chromeBg: "#1c1527",
        text: "#f4f2ff",
        lineNumber: "#7a6396",
        highlightLineBg: "rgba(54, 249, 246, 0.14)",
        borderColor: "rgba(255,255,255,0.14)",
        tokens: {
            comment: "#7a6396",
            punctuation: "#f4f2ff",
            property: "#f97e72",
            tag: "#ff7edb",
            boolean: "#f97e72",
            number: "#f97e72",
            constant: "#f97e72",
            selector: "#fede5d",
            "attr-name": "#36f9f6",
            string: "#fede5d",
            char: "#fede5d",
            builtin: "#36f9f6",
            operator: "#ff7edb",
            entity: "#36f9f6",
            url: "#36f9f6",
            atrule: "#ff7edb",
            "attr-value": "#fede5d",
            keyword: "#ff7edb",
            function: "#36f9f6",
            "class-name": "#fede5d",
            regex: "#fede5d",
            important: "#ff7edb",
            variable: "#f4f2ff",
        },
    },
    {
        id: "solarized-light",
        name: "Solarized Light",
        isDark: false,
        windowBg: "#fdf6e3",
        chromeBg: "#eee8d5",
        text: "#586e75",
        lineNumber: "#93a1a1",
        highlightLineBg: "rgba(38, 139, 210, 0.12)",
        borderColor: "rgba(101,123,131,0.2)",
        tokens: {
            comment: "#93a1a1",
            punctuation: "#586e75",
            property: "#268bd2",
            tag: "#268bd2",
            boolean: "#d33682",
            number: "#d33682",
            constant: "#b58900",
            selector: "#859900",
            "attr-name": "#b58900",
            string: "#2aa198",
            char: "#2aa198",
            builtin: "#268bd2",
            operator: "#859900",
            entity: "#cb4b16",
            url: "#2aa198",
            atrule: "#859900",
            "attr-value": "#2aa198",
            keyword: "#859900",
            function: "#268bd2",
            "class-name": "#b58900",
            regex: "#dc322f",
            important: "#cb4b16",
            variable: "#cb4b16",
        },
    },
];

export interface CodeBackgroundPreset {
    id: string;
    name: string;
    swatch: string;
    stops: readonly string[];
    angle: number;
}

export const CODE_BACKGROUNDS: readonly CodeBackgroundPreset[] = [
    {
        id: "ocean",
        name: "Ocean",
        swatch: "linear-gradient(135deg, #0f2027, #2c5364)",
        stops: ["#0f2027", "#203a43", "#2c5364"],
        angle: 135,
    },
    {
        id: "sunset",
        name: "Sunset",
        swatch: "linear-gradient(135deg, #ff512f, #8e2de2)",
        stops: ["#ff512f", "#dd2476", "#8e2de2"],
        angle: 135,
    },
    {
        id: "aurora",
        name: "Aurora",
        swatch: "linear-gradient(135deg, #43cea2, #185a9d)",
        stops: ["#43cea2", "#185a9d"],
        angle: 135,
    },
    {
        id: "candy",
        name: "Candy",
        swatch: "linear-gradient(135deg, #ee9ca7, #ffdde1)",
        stops: ["#ee9ca7", "#ffdde1"],
        angle: 135,
    },
    {
        id: "forest",
        name: "Forest",
        swatch: "linear-gradient(135deg, #134e5e, #71b280)",
        stops: ["#134e5e", "#71b280"],
        angle: 135,
    },
    {
        id: "crimson",
        name: "Crimson",
        swatch: "linear-gradient(135deg, #8e0e00, #1f1c18)",
        stops: ["#8e0e00", "#1f1c18"],
        angle: 135,
    },
    {
        id: "midnight-slate",
        name: "Slate",
        swatch: "#0f172a",
        stops: ["#0f172a"],
        angle: 135,
    },
    {
        id: "paper",
        name: "Paper",
        swatch: "#e5e7eb",
        stops: ["#e5e7eb"],
        angle: 135,
    },
    {
        id: "transparent",
        name: "Transparent",
        swatch: "repeating-conic-gradient(#d1d5db 0% 25%, #f9fafb 0% 50%) 50% / 12px 12px",
        stops: [],
        angle: 135,
    },
];

export interface CodeFontOption {
    id: string;
    name: string;
    family: string;
}

export const CODE_FONT_FAMILIES: readonly CodeFontOption[] = [
    {
        id: "jetbrains",
        name: "JetBrains Mono",
        family: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    },
    {
        id: "fira",
        name: "Fira Code",
        family: '"Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    },
    {
        id: "geist-mono",
        name: "Geist Mono",
        family: '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    },
    {
        id: "monospace",
        name: "System Monospace",
        family: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    },
];

export interface CodeToImageOptions {
    languageId: CodeLanguageId;
    themeId: string;
    backgroundId: string;
    windowStyle: CodeWindowStyle;
    fileName: string;
    watermark: string;
    fontFamilyId: string;
    fontSize: number;
    padding: number;
    borderRadius: number;
    showLineNumbers: boolean;
    startLine: number;
    highlightLines: string;
    dropShadow: boolean;
    widthMode: CodeWidthMode;
    format: CodeExportFormat;
    scale: CodeExportScale;
}

export const DEFAULT_CODE_SAMPLE = `interface UserProfile {
  id: string;
  name: string;
  role: "admin" | "member";
}

export function formatGreeting(user: UserProfile): string {
  const badge = user.role === "admin" ? "[Admin]" : "";
  return \`Hello, \${user.name} \${badge}\`.trim();
}`;

export const DEFAULT_CODE_TO_IMAGE_OPTIONS: CodeToImageOptions = {
    languageId: "auto",
    themeId: "midnight",
    backgroundId: "ocean",
    windowStyle: "mac",
    fileName: "greeting.ts",
    watermark: "",
    fontFamilyId: "jetbrains",
    fontSize: 15,
    padding: 48,
    borderRadius: 12,
    showLineNumbers: true,
    startLine: 1,
    highlightLines: "8",
    dropShadow: true,
    widthMode: "auto",
    format: "png",
    scale: 2,
};

export interface CodeTokenRun {
    text: string;
    color: string;
}

export interface RenderedCodeLine {
    sourceLineNumber: number;
    displayedLineNumber: number | null;
    highlighted: boolean;
    runs: CodeTokenRun[];
}

export interface CodeImageLayout {
    width: number;
    height: number;
    outerPadding: number;
    windowX: number;
    windowY: number;
    windowW: number;
    windowH: number;
    chromeH: number;
    innerPadX: number;
    innerPadY: number;
    gutterW: number;
    fontSize: number;
    lineHeight: number;
    charWidth: number;
    borderRadius: number;
    resolvedLanguage: string;
    theme: CodeTheme;
    background: CodeBackgroundPreset;
    font: CodeFontOption;
    lines: RenderedCodeLine[];
    maxColumns: number;
    footerH: number;
}

export interface SvgCodeRenderResult {
    svg: string;
    width: number;
    height: number;
    lineCount: number;
    resolvedLanguage: string;
}

const KNOWN_LANGUAGES = new Set(CODE_LANGUAGES.map((l) => l.id));
const KNOWN_THEMES = new Map(CODE_THEMES.map((t) => [t.id, t]));
const KNOWN_BACKGROUNDS = new Map(CODE_BACKGROUNDS.map((b) => [b.id, b]));
const KNOWN_FONTS = new Map(CODE_FONT_FAMILIES.map((f) => [f.id, f]));

export function getCodeTheme(id: string): CodeTheme {
    return KNOWN_THEMES.get(id) ?? CODE_THEMES[0];
}

export function getCodeBackground(id: string): CodeBackgroundPreset {
    return KNOWN_BACKGROUNDS.get(id) ?? CODE_BACKGROUNDS[0];
}

export function getCodeFont(id: string): CodeFontOption {
    return KNOWN_FONTS.get(id) ?? CODE_FONT_FAMILIES[0];
}

export function resolveTokenColor(theme: CodeTheme, aliases: readonly string[]): string {
    for (const alias of aliases) {
        if (theme.tokens[alias]) return theme.tokens[alias];
    }
    return theme.text;
}

/** Validate and normalize raw source code for rendering. */
export function validateCodeInput(code: string): string {
    if (typeof code !== "string") {
        throw new Error("Code input must be text.");
    }
    const normalized = code.replace(/\r\n?/g, "\n");
    if (!normalized.trim()) {
        throw new Error("Enter or paste some code to render an image.");
    }
    if (normalized.length > MAX_CODE_LENGTH) {
        throw new Error(
            `Code exceeds the ${MAX_CODE_LENGTH.toLocaleString("en-US")}-character limit (${normalized.length.toLocaleString("en-US")} characters). Trim it to keep image export fast.`,
        );
    }
    const lineCount = normalized.split("\n").length;
    if (lineCount > MAX_CODE_LINES) {
        throw new Error(`Code exceeds ${MAX_CODE_LINES} lines (${lineCount} lines). Split it into smaller snippets.`);
    }
    return normalized;
}

/** Parse comma-separated 1-based line highlights such as "2, 4-6". */
export function parseHighlightLines(spec: string, minLine = 1): Set<number> {
    const trimmed = spec.trim();
    const highlighted = new Set<number>();
    if (!trimmed) return highlighted;

    const parts = trimmed.split(",");
    for (const rawPart of parts) {
        const part = rawPart.trim();
        if (!part) {
            throw new Error(`Highlight lines contain an empty entry in "${spec}". Use numbers or ranges like "2, 4-6".`);
        }
        const rangeMatch = /^(\d+)\s*-\s*(\d+)$/.exec(part);
        if (rangeMatch) {
            const start = Number(rangeMatch[1]);
            const end = Number(rangeMatch[2]);
            if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < minLine) {
                throw new Error(`Highlight line numbers must be ${minLine} or higher ("${part}").`);
            }
            if (start > end) {
                throw new Error(`Highlight range "${part}" is reversed: start line must be less than or equal to end line.`);
            }
            if (end - start > MAX_CODE_LINES) {
                throw new Error(`Highlight range "${part}" spans more than ${MAX_CODE_LINES} lines.`);
            }
            for (let n = start; n <= end; n++) highlighted.add(n);
            continue;
        }
        if (/^\d+$/.test(part)) {
            const n = Number(part);
            if (!Number.isSafeInteger(n) || n < minLine) {
                throw new Error(`Highlight line numbers must be ${minLine} or higher ("${part}").`);
            }
            highlighted.add(n);
            continue;
        }
        throw new Error(`Invalid highlight expression "${part}". Use line numbers or ranges like "2, 4-6".`);
    }
    return highlighted;
}

function clampInteger(value: number, min: number, max: number, label: string): number {
    if (!Number.isFinite(value)) {
        throw new Error(`${label} must be a finite number.`);
    }
    const rounded = Math.round(value);
    if (rounded < min || rounded > max) {
        throw new Error(`${label} must be between ${min} and ${max}.`);
    }
    return rounded;
}

/** Validate and normalize full option state. */
export function validateCodeToImageOptions(partial: Partial<CodeToImageOptions> = {}): CodeToImageOptions {
    const merged: CodeToImageOptions = { ...DEFAULT_CODE_TO_IMAGE_OPTIONS, ...partial };

    if (!KNOWN_LANGUAGES.has(merged.languageId)) {
        throw new Error(`Unsupported language "${merged.languageId}".`);
    }
    if (!KNOWN_THEMES.has(merged.themeId)) {
        throw new Error(`Unsupported theme "${merged.themeId}".`);
    }
    if (!KNOWN_BACKGROUNDS.has(merged.backgroundId)) {
        throw new Error(`Unsupported background preset "${merged.backgroundId}".`);
    }
    if (!KNOWN_FONTS.has(merged.fontFamilyId)) {
        throw new Error(`Unsupported font family "${merged.fontFamilyId}".`);
    }
    if (!CODE_WINDOW_STYLES.includes(merged.windowStyle)) {
        throw new Error(`Unsupported window style "${merged.windowStyle}".`);
    }
    if (!CODE_WIDTH_MODES.includes(merged.widthMode)) {
        throw new Error(`Unsupported width mode "${merged.widthMode}".`);
    }
    if (!CODE_EXPORT_FORMATS.includes(merged.format)) {
        throw new Error(`Unsupported export format "${merged.format}".`);
    }
    if (!CODE_EXPORT_SCALES.includes(merged.scale)) {
        throw new Error(`Unsupported scale "${String(merged.scale)}". Choose 1x, 2x, or 3x.`);
    }

    const startLine = clampInteger(merged.startLine, MIN_START_LINE, MAX_START_LINE, "Start line");
    parseHighlightLines(merged.highlightLines, 1);

    const fileName = merged.fileName.trim();
    if (fileName.length > MAX_FILENAME_LENGTH) {
        throw new Error(`Window title must be ${MAX_FILENAME_LENGTH} characters or fewer.`);
    }

    const watermark = merged.watermark.trim();
    if (watermark.length > MAX_FILENAME_LENGTH) {
        throw new Error(`Footer watermark must be ${MAX_FILENAME_LENGTH} characters or fewer.`);
    }

    return {
        ...merged,
        fileName,
        watermark,
        startLine,
        fontSize: clampInteger(merged.fontSize, MIN_FONT_SIZE, MAX_FONT_SIZE, "Font size"),
        padding: clampInteger(merged.padding, MIN_PADDING, MAX_PADDING, "Padding"),
        borderRadius: clampInteger(merged.borderRadius, MIN_BORDER_RADIUS, MAX_BORDER_RADIUS, "Border radius"),
        showLineNumbers: Boolean(merged.showLineNumbers),
        dropShadow: Boolean(merged.dropShadow),
    };
}

/** Heuristic language detection for auto mode (falls back cleanly to javascript or plaintext). */
export function detectCodeLanguage(code: string): Exclude<CodeLanguageId, "auto"> {
    const trimmed = code.trim();
    if (!trimmed) return "plaintext";

    if (/^#!\/(?:usr\/)?(?:local\/)?bin\/(?:env\s+)?(?:bash|sh|zsh)\b/m.test(trimmed)) return "bash";
    if (/^#!\/(?:usr\/)?bin\/(?:env\s+)?python/m.test(trimmed)) return "python";
    if (/^<!DOCTYPE\s+html/i.test(trimmed) || /<(?:html|head|body|section|div|span|main)\b[^>]*>/i.test(trimmed)) {
        if (/\breturn\s*\(/m.test(trimmed) && /\bclassName=/.test(trimmed)) {
            return /\binterface\b|\b:\s*(?:string|number|boolean|React\.)/.test(trimmed) ? "tsx" : "jsx";
        }
        return "markup";
    }
    if ((trimmed.startsWith("{") && trimmed.endsWith("}")) || (trimmed.startsWith("[") && trimmed.endsWith("]"))) {
        try {
            JSON.parse(trimmed);
            return "json";
        } catch {
            // Continue heuristic checks if not strict JSON.
        }
    }
    if (/^<\?php\b/m.test(trimmed)) return "php";
    if (/^\s*(?:SELECT|INSERT\s+INTO|UPDATE\s+\w+\s+SET|DELETE\s+FROM|CREATE\s+TABLE|WITH\s+\w+\s+AS)\b/im.test(trimmed)) {
        return "sql";
    }
    if (/\b(?:fn\s+\w+\s*\(|let\s+mut\s+|println!\s*\(|impl\s+\w+\s+for\s+|use\s+std::)/.test(trimmed)) {
        return "rust";
    }
    if (/^package\s+\w+/m.test(trimmed) && /\bfunc\s+\w+\s*\(/.test(trimmed)) {
        return "go";
    }
    if (/^\s*(?:def\s+\w+\s*\(|from\s+[\w.]+\s+import\s+|elif\s+.+:)/m.test(trimmed)) {
        return "python";
    }
    if (/\b(?:interface|type)\s+[A-Z]\w*\s*(?:=|\{)|:\s*(?:string|number|boolean|unknown|never|Record<)/.test(trimmed)) {
        return /<[A-Z]\w*[\s/>]/.test(trimmed) ? "tsx" : "typescript";
    }
    if (/\b(?:public|private|protected)\s+class\s+\w+|System\.out\.println/.test(trimmed)) {
        return "java";
    }
    if (/#include\s*<[^>]+>/.test(trimmed)) {
        return /\b(?:std::|cout|vector<|template\s*<)/.test(trimmed) ? "cpp" : "c";
    }
    if (/\b(?:const|let|var|function|export|import)\b/.test(trimmed) || /=>/.test(trimmed)) {
        return "javascript";
    }
    if (/^[.#]?[a-zA-Z_-][\w-]*\s*\{[^}]*:\s*[^;]+;[^}]*\}/m.test(trimmed)) {
        return "css";
    }
    if (/^---\s*$|^[\w.-]+:\s+\S+/m.test(trimmed) && !trimmed.includes(";")) {
        return "yaml";
    }
    if (/^#{1,6}\s+\S+/m.test(trimmed) && /\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)/.test(trimmed)) {
        return "markdown";
    }
    return "plaintext";
}

export function resolveCodeLanguage(languageId: CodeLanguageId, code: string): Exclude<CodeLanguageId, "auto"> {
    return languageId === "auto" ? detectCodeLanguage(code) : languageId;
}

/** Expand tabs cleanly inside token runs so Canvas and SVG widths always agree. */
function expandTabsInRuns(runs: readonly CodeTokenRun[], tabSize = 4): CodeTokenRun[] {
    let column = 0;
    const expanded: CodeTokenRun[] = [];
    for (const run of runs) {
        if (!run.text.includes("\t")) {
            column += run.text.length;
            if (run.text.length > 0) expanded.push(run);
            continue;
        }
        let out = "";
        for (const ch of run.text) {
            if (ch === "\t") {
                const spaces = tabSize - (column % tabSize);
                out += " ".repeat(spaces);
                column += spaces;
            } else {
                out += ch;
                column += 1;
            }
        }
        if (out.length > 0) expanded.push({ text: out, color: run.color });
    }
    return expanded;
}

/** Wrap expanded runs onto multiple visual rows bounded by maxColumns. */
function wrapLineRuns(runs: readonly CodeTokenRun[], maxColumns: number): CodeTokenRun[][] {
    const flat: { ch: string; color: string }[] = [];
    for (const run of expandTabsInRuns(runs)) {
        for (const ch of run.text) {
            flat.push({ ch, color: run.color });
        }
    }
    if (flat.length === 0) return [[]];

    const wrappedRows: { ch: string; color: string }[][] = [];
    let index = 0;
    while (index < flat.length) {
        if (flat.length - index <= maxColumns) {
            wrappedRows.push(flat.slice(index));
            break;
        }
        let splitAt = index + maxColumns;
        for (let lookback = splitAt - 1; lookback > index + Math.floor(maxColumns * 0.45); lookback--) {
            if (flat[lookback].ch === " ") {
                splitAt = lookback + 1;
                break;
            }
        }
        wrappedRows.push(flat.slice(index, splitAt));
        index = splitAt;
    }

    return wrappedRows.map((chars) => {
        const merged: CodeTokenRun[] = [];
        for (const item of chars) {
            const last = merged[merged.length - 1];
            if (last && last.color === item.color) {
                last.text += item.ch;
            } else {
                merged.push({ text: item.ch, color: item.color });
            }
        }
        return merged;
    });
}

function defaultPlainRuns(normalizedCode: string, theme: CodeTheme): CodeTokenRun[][] {
    return normalizedCode.split("\n").map((line) => (line ? [{ text: line, color: theme.text }] : []));
}

/** Compute exact geometry for both SVG generation and Canvas 2D rendering. */
export function computeCodeImageLayout(
    code: string,
    rawOptions: Partial<CodeToImageOptions> = {},
    tokenizedLines?: CodeTokenRun[][],
    measuredCharWidth?: number,
): CodeImageLayout {
    const normalizedCode = validateCodeInput(code);
    const options = validateCodeToImageOptions(rawOptions);
    const resolvedLanguage = resolveCodeLanguage(options.languageId, normalizedCode);
    const theme = getCodeTheme(options.themeId);
    const background = getCodeBackground(options.backgroundId);
    const font = getCodeFont(options.fontFamilyId);

    const fontSize = options.fontSize;
    const lineHeight = Math.round(fontSize * 1.55);
    const charWidth = measuredCharWidth && measuredCharWidth > 0 ? measuredCharWidth : fontSize * 0.602;
    const chromeH = options.windowStyle === "none" ? 0 : 42;
    const innerPadX = Math.max(18, Math.round(fontSize * 1.5));
    const innerPadY = Math.max(16, Math.round(fontSize * 1.3));
    const footerH = options.watermark ? 22 : 0;

    const rawLines = tokenizedLines ?? defaultPlainRuns(normalizedCode, theme);
    const highlightSet = parseHighlightLines(options.highlightLines, 1);

    const maxSourceLineNum = options.startLine + Math.max(0, rawLines.length - 1);
    const digits = String(maxSourceLineNum).length;
    const gutterW = options.showLineNumbers ? Math.ceil((digits + 2) * charWidth) : 0;

    const targetWindowW = options.widthMode === "auto" ? null : Number(options.widthMode);
    const maxColumns =
        targetWindowW !== null
            ? Math.max(24, Math.floor((targetWindowW - innerPadX * 2 - gutterW) / charWidth))
            : 120;

    const renderedLines: RenderedCodeLine[] = [];
    let longestRowChars = 0;

    for (let i = 0; i < rawLines.length; i++) {
        const displayNum = options.startLine + i;
        const isHighlighted = highlightSet.has(displayNum);
        const rows = wrapLineRuns(rawLines[i] ?? [], maxColumns);
        rows.forEach((runs, rowIdx) => {
            const len = runs.reduce((sum, r) => sum + r.text.length, 0);
            if (len > longestRowChars) longestRowChars = len;
            renderedLines.push({
                sourceLineNumber: i + 1,
                displayedLineNumber: rowIdx === 0 ? displayNum : null,
                highlighted: isHighlighted,
                runs,
            });
        });
    }

    const codeContentW = Math.ceil(Math.max(18, longestRowChars) * charWidth);
    const naturalWindowW = Math.max(320, gutterW + codeContentW + innerPadX * 2);
    const windowW = targetWindowW !== null ? Math.max(targetWindowW, 320) : Math.min(naturalWindowW, 1280);
    const windowH = chromeH + innerPadY * 2 + renderedLines.length * lineHeight;

    const outerPadding = options.padding;
    const width = windowW + outerPadding * 2;
    const height = windowH + outerPadding * 2 + footerH;

    return {
        width,
        height,
        outerPadding,
        windowX: outerPadding,
        windowY: outerPadding,
        windowW,
        windowH,
        chromeH,
        innerPadX,
        innerPadY,
        gutterW,
        fontSize,
        lineHeight,
        charWidth,
        borderRadius: options.borderRadius,
        resolvedLanguage,
        theme,
        background,
        font,
        lines: renderedLines,
        maxColumns,
        footerH,
    };
}

function escapeXml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

/** Compute gradient coordinates from angle (matching CSS/Canvas gradient direction). */
export function gradientCoordinates(angleDeg: number): { x1: string; y1: string; x2: string; y2: string } {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    const x = Math.cos(rad);
    const y = Math.sin(rad);
    const pct = (v: number) => `${Math.round((0.5 + v * 0.5) * 100)}%`;
    return { x1: pct(-x), y1: pct(-y), x2: pct(x), y2: pct(y) };
}

/** Render syntax-highlighted code snippet directly to a standalone SVG string (DOM-free). */
export function renderCodeToSvg(
    code: string,
    rawOptions: Partial<CodeToImageOptions> = {},
    tokenizedLines?: CodeTokenRun[][],
): SvgCodeRenderResult {
    const options = validateCodeToImageOptions(rawOptions);
    const layout = computeCodeImageLayout(code, options, tokenizedLines);
    const {
        width,
        height,
        windowX,
        windowY,
        windowW,
        windowH,
        chromeH,
        innerPadX,
        innerPadY,
        gutterW,
        fontSize,
        lineHeight,
        charWidth,
        borderRadius,
        theme,
        background,
        font,
        lines,
        resolvedLanguage,
        footerH,
    } = layout;

    const defs: string[] = [];
    if (background.stops.length > 1) {
        const coords = gradientCoordinates(background.angle);
        const stopsXml = background.stops
            .map((color, i) => {
                const offset = Math.round((i / (background.stops.length - 1)) * 100);
                return `<stop offset="${offset}%" stop-color="${escapeXml(color)}"/>`;
            })
            .join("");
        defs.push(
            `<linearGradient id="code-bg-grad" x1="${coords.x1}" y1="${coords.y1}" x2="${coords.x2}" y2="${coords.y2}">${stopsXml}</linearGradient>`,
        );
    }

    if (options.dropShadow) {
        defs.push(
            `<filter id="window-shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#000000" flood-opacity="0.38"/></filter>`,
        );
    }

    defs.push(
        `<clipPath id="window-clip"><rect x="${windowX}" y="${windowY}" width="${windowW}" height="${windowH}" rx="${borderRadius}" ry="${borderRadius}"/></clipPath>`,
    );

    const parts: string[] = [];
    parts.push(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Formatted code image">`,
    );
    parts.push(`<defs>${defs.join("")}</defs>`);

    // Outer background
    if (background.stops.length === 1) {
        parts.push(`<rect width="${width}" height="${height}" fill="${escapeXml(background.stops[0])}"/>`);
    } else if (background.stops.length > 1) {
        parts.push(`<rect width="${width}" height="${height}" fill="url(#code-bg-grad)"/>`);
    }

    // Card container with optional shadow
    const filterAttr = options.dropShadow ? ' filter="url(#window-shadow)"' : "";
    parts.push(`<g${filterAttr}>`);
    parts.push(
        `<rect x="${windowX}" y="${windowY}" width="${windowW}" height="${windowH}" rx="${borderRadius}" ry="${borderRadius}" fill="${escapeXml(theme.windowBg)}" stroke="${escapeXml(theme.borderColor)}" stroke-width="1"/>`,
    );
    parts.push(`</g>`);

    // Clipped window internals
    parts.push(`<g clip-path="url(#window-clip)">`);
    if (chromeH > 0) {
        parts.push(`<rect x="${windowX}" y="${windowY}" width="${windowW}" height="${chromeH}" fill="${escapeXml(theme.chromeBg)}"/>`);
        if (options.windowStyle === "mac") {
            const cy = windowY + chromeH / 2;
            const dots = ["#ff5f57", "#febc2e", "#28c840"];
            dots.forEach((dotColor, i) => {
                parts.push(`<circle cx="${windowX + 20 + i * 18}" cy="${cy}" r="6" fill="${dotColor}"/>`);
            });
        }
        if (options.fileName) {
            const titleX = windowX + windowW / 2;
            const titleY = windowY + chromeH / 2 + 4;
            parts.push(
                `<text x="${titleX}" y="${titleY}" fill="${escapeXml(theme.lineNumber)}" font-family="${escapeXml(font.family)}" font-size="12" text-anchor="middle">${escapeXml(options.fileName)}</text>`,
            );
        }
    }

    const codeStartY = windowY + chromeH + innerPadY;
    const codeX = windowX + innerPadX + gutterW;
    const gutterRightX = windowX + innerPadX + gutterW - Math.round(charWidth * 1.4);
    const baselineOffset = Math.round(fontSize * 1.05);

    lines.forEach((line, idx) => {
        const y = codeStartY + idx * lineHeight;
        if (line.highlighted) {
            parts.push(
                `<rect x="${windowX}" y="${y}" width="${windowW}" height="${lineHeight}" fill="${escapeXml(theme.highlightLineBg)}"/>`,
            );
        }
        if (options.showLineNumbers && line.displayedLineNumber !== null) {
            parts.push(
                `<text x="${gutterRightX}" y="${y + baselineOffset}" fill="${escapeXml(theme.lineNumber)}" font-family="${escapeXml(font.family)}" font-size="${fontSize}" text-anchor="end">${line.displayedLineNumber}</text>`,
            );
        }
        if (line.runs.length > 0) {
            const tspans = line.runs
                .map(
                    (run) =>
                        `<tspan fill="${escapeXml(run.color)}">${escapeXml(run.text)}</tspan>`,
                )
                .join("");
            parts.push(
                `<text x="${codeX}" y="${y + baselineOffset}" xml:space="preserve" font-family="${escapeXml(font.family)}" font-size="${fontSize}">${tspans}</text>`,
            );
        }
    });
    parts.push(`</g>`);

    if (footerH > 0 && options.watermark) {
        const footerColor = background.id === "paper" ? "#475569" : theme.isDark ? "rgba(255,255,255,0.75)" : "#334155";
        parts.push(
            `<text x="${width - options.padding}" y="${height - Math.max(8, Math.round(options.padding * 0.3))}" fill="${footerColor}" font-family="${escapeXml(font.family)}" font-size="11" text-anchor="end">${escapeXml(options.watermark)}</text>`,
        );
    }

    parts.push(`</svg>`);

    return {
        svg: parts.join("\n"),
        width,
        height,
        lineCount: lines.length,
        resolvedLanguage,
    };
}

/** Build a clean download filename matching the export format. */
export function buildCodeImageFilename(fileName: string, format: CodeExportFormat): string {
    const ext = format === "jpeg" ? "jpg" : format;
    const base = fileName
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9._-]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .replace(/\./g, "-");
    return `${base || "code-snippet"}.${ext}`;
}

/** Map catalog field strings into validated CodeToImageOptions. */
export function parseCodeToImageOptionsFromFields(fields: Record<string, string>): CodeToImageOptions {
    const partial: Partial<CodeToImageOptions> = {};
    if (fields.language) partial.languageId = fields.language;
    if (fields.theme) partial.themeId = fields.theme;
    if (fields.background) partial.backgroundId = fields.background;
    if (fields.windowStyle && CODE_WINDOW_STYLES.includes(fields.windowStyle as CodeWindowStyle)) {
        partial.windowStyle = fields.windowStyle as CodeWindowStyle;
    }
    if (fields.fileName !== undefined) partial.fileName = fields.fileName;
    if (fields.fontSize) partial.fontSize = Number(fields.fontSize);
    if (fields.padding) partial.padding = Number(fields.padding);
    if (fields.highlightLines !== undefined) partial.highlightLines = fields.highlightLines;
    if (fields.showLineNumbers !== undefined) partial.showLineNumbers = fields.showLineNumbers !== "false";
    return validateCodeToImageOptions(partial);
}
