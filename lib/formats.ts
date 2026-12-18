export type Format =
    | "html"
    | "json"
    | "yaml"
    | "react"
    | "markdown"
    | "xml"
    | "android-xml"
    | "svg"
    | "csv"
    | "typescript"
    | "javascript"
    | "css"
    | "sql"
    | "python"
    | "golang"
    | "rust"
    | "cpp"
    | "java";

export interface ContainerProps {
    initialContent: string;
    initialFormat: Format;
    /** When false, only the source editor is shown (used by `/editor`). */
    showPreview?: boolean;
}

export const PREVIEWABLE_FORMATS: Format[] = ['html', 'json', 'yaml', 'react', 'markdown', 'xml', 'svg', 'csv', 'android-xml'];

// Each previewable format is its own top-level tool, at the URL people search
// for. These replaced the old /view/<format> pages, which now redirect here
// (public/_redirects, built into pages by scripts/write-redirect-pages.mjs).
export const FORMAT_ROUTES: Record<string, string> = {
    html: '/html-preview',
    json: '/json-formatter',
    yaml: '/yaml-formatter',
    react: '/react-preview',
    markdown: '/markdown-preview',
    xml: '/xml-formatter',
    svg: '/svg-viewer',
    csv: '/csv-viewer',
    'android-xml': '/android-xml-viewer',
};

const EXTENSION_FORMATS: Record<string, Format> = {
    html: 'html', htm: 'html',
    json: 'json',
    yaml: 'yaml', yml: 'yaml',
    tsx: 'react', jsx: 'react',
    md: 'markdown', markdown: 'markdown',
    xml: 'xml',
    svg: 'svg',
    csv: 'csv',
    ts: 'typescript',
    js: 'javascript', mjs: 'javascript', cjs: 'javascript',
    css: 'css',
    sql: 'sql',
    py: 'python',
    go: 'golang',
    rs: 'rust',
    cpp: 'cpp', cc: 'cpp', cxx: 'cpp', hpp: 'cpp', h: 'cpp',
    java: 'java',
};

/** The editor language a file name's extension asks for (`query.sql` → sql), or null. */
export function formatFromFileName(fileName: string): Format | null {
    const dot = fileName.lastIndexOf('.');
    if (dot < 0 || dot === fileName.length - 1) return null;
    return EXTENSION_FORMATS[fileName.slice(dot + 1).toLowerCase()] ?? null;
}

export function routeForFormat(format: string): string {
    return FORMAT_ROUTES[format] ?? '/json-formatter';
}

export const ALL_FORMATS: Format[] = [
    'html',
    'json',
    'yaml',
    'react',
    'markdown',
    'xml',
    'android-xml',
    'svg',
    'csv',
    'typescript',
    'javascript',
    'css',
    'sql',
    'python',
    'golang',
    'rust',
    'cpp',
    'java'
];

export const getLanguage = (fmt: string) => {
    const f = fmt.toLowerCase();
    if (f === 'react') return 'tsx';
    if (f === 'markdown') return 'markdown';
    if (['svg', 'xml', 'android-xml'].includes(f)) return 'xml';
    if (f === 'typescript') return 'typescript';
    if (f === 'javascript') return 'javascript';
    if (f === 'golang') return 'go';
    if (f === 'python') return 'python';
    return f;
};
