type FormatEntry = {
    route?: string;
    ext?: string[];
    lang?: string;
};

const FORMAT_ENTRIES = {
    html: { route: "/html-preview", ext: ["htm"] },
    json: { route: "/json-formatter" },
    yaml: { route: "/yaml-formatter", ext: ["yml"] },
    react: { route: "/react-preview", ext: ["tsx", "jsx"], lang: "tsx" },
    markdown: { route: "/markdown-preview", ext: ["md"] },
    xml: { route: "/xml-formatter" },
    svg: { route: "/svg-viewer", lang: "xml" },
    csv: { route: "/csv-viewer" },
    "android-xml": { route: "/android-xml-viewer", lang: "xml" },
    typescript: { ext: ["ts"] },
    javascript: { ext: ["js", "mjs", "cjs"] },
    css: {},
    sql: {},
    python: { ext: ["py"] },
    golang: { ext: ["go"], lang: "go" },
    rust: { ext: ["rs"] },
    cpp: { ext: ["cc", "cxx", "hpp", "h"] },
    java: {},
} as const satisfies Record<string, FormatEntry>;

export type Format = keyof typeof FORMAT_ENTRIES | (string & {});

export interface ContainerProps {
    initialContent: string;
    initialFormat: Format;
    /** When false, only the source editor is shown (used by `/editor`). */
    showPreview?: boolean;
}

const ENTRIES: Record<string, FormatEntry> = FORMAT_ENTRIES;

export const ALL_FORMATS: Format[] = Object.keys(ENTRIES);

export const PREVIEWABLE_FORMATS: Format[] = ALL_FORMATS.filter((f) => Boolean(ENTRIES[f].route));

export const FORMAT_ROUTES: Record<string, string> = Object.fromEntries(
    PREVIEWABLE_FORMATS.map((f) => [f, ENTRIES[f].route!]),
);

export const EXTENSION_ALIASES: Record<string, Format> = Object.fromEntries(
    ALL_FORMATS.flatMap((f) => (ENTRIES[f].ext ?? []).map((ext) => [ext, f])),
);

export const LANGUAGE_ALIASES: Record<string, string> = Object.fromEntries(
    ALL_FORMATS.filter((f) => Boolean(ENTRIES[f].lang)).map((f) => [f, ENTRIES[f].lang!]),
);

/** Extracts the editor format from a file name's extension, or null when absent. */
export function formatFromFileName(fileName: string): Format | null {
    const dot = fileName.lastIndexOf(".");
    if (dot < 0 || dot === fileName.length - 1) return null;
    const ext = fileName.slice(dot + 1).toLowerCase();
    if (EXTENSION_ALIASES[ext]) return EXTENSION_ALIASES[ext];
    return ALL_FORMATS.includes(ext) ? ext : null;
}

export function routeForFormat(format: string): string {
    return FORMAT_ROUTES[format] ?? "/json-formatter";
}

export function getLanguage(fmt: string): string {
    const f = fmt.toLowerCase();
    return LANGUAGE_ALIASES[f] ?? f;
}
