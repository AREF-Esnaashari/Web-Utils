/**
 * State for the Text Editor's tabs (Notepad++ style): each tab is its own
 * document with a name, content and language. Pure functions, so the
 * component stays small and the behaviour is unit-tested.
 */

export type EditorLanguage = {
    /** Monaco language id. */
    id: string;
    label: string;
    /** Extension added on download when the tab name has none. */
    ext: string;
};

export const EDITOR_LANGUAGES: EditorLanguage[] = [
    { id: "plaintext", label: "Plain Text", ext: "txt" },
    { id: "markdown", label: "Markdown", ext: "md" },
    { id: "json", label: "JSON", ext: "json" },
    { id: "yaml", label: "YAML", ext: "yaml" },
    { id: "xml", label: "XML", ext: "xml" },
    { id: "html", label: "HTML", ext: "html" },
    { id: "css", label: "CSS", ext: "css" },
    { id: "javascript", label: "JavaScript", ext: "js" },
    { id: "typescript", label: "TypeScript", ext: "ts" },
    { id: "sql", label: "SQL", ext: "sql" },
    { id: "python", label: "Python", ext: "py" },
    { id: "java", label: "Java", ext: "java" },
    { id: "cpp", label: "C++", ext: "cpp" },
    { id: "go", label: "Go", ext: "go" },
    { id: "rust", label: "Rust", ext: "rs" },
    { id: "shell", label: "Shell", ext: "sh" },
];

export const DEFAULT_LANGUAGE = "plaintext";

const FORMAT_LANGUAGES: Record<string, string> = {
    html: "html",
    json: "json",
    yaml: "yaml",
    markdown: "markdown",
    xml: "xml",
    svg: "xml",
    "android-xml": "xml",
    react: "typescript",
    typescript: "typescript",
    javascript: "javascript",
    css: "css",
    sql: "sql",
    python: "python",
    golang: "go",
    rust: "rust",
    cpp: "cpp",
    java: "java",
};

/** The editor language for a viewer format handed over with "Open in Editor" (csv and unknown: plain text). */
export function languageForFormat(format: string): string {
    return FORMAT_LANGUAGES[format] ?? DEFAULT_LANGUAGE;
}

export function languageById(id: string): EditorLanguage {
    return EDITOR_LANGUAGES.find((lang) => lang.id === id) ?? EDITOR_LANGUAGES[0];
}

export type EditorTab = {
    id: string;
    name: string;
    content: string;
    language: string;
};

export type EditorTabsState = {
    tabs: EditorTab[];
    activeId: string;
    /** Last "Untitled N" number used, so new tabs never reuse a name. */
    counter: number;
};

function untitled(counter: number): EditorTab {
    return { id: `tab-${counter}`, name: `Untitled ${counter}`, content: "", language: DEFAULT_LANGUAGE };
}

export function createInitialTabs(): EditorTabsState {
    return { tabs: [untitled(1)], activeId: "tab-1", counter: 1 };
}

export function activeTab(state: EditorTabsState): EditorTab {
    return state.tabs.find((tab) => tab.id === state.activeId) ?? state.tabs[0];
}

/** Adds a tab and makes it active. Without `init` it is an empty "Untitled N". */
export function addTab(state: EditorTabsState, init?: Partial<Omit<EditorTab, "id">>): EditorTabsState {
    const counter = state.counter + 1;
    const tab = { ...untitled(counter), ...init, id: `tab-${counter}` };
    return { tabs: [...state.tabs, tab], activeId: tab.id, counter };
}

/** Closes a tab. The neighbour to its right (else left) becomes active; closing the last tab opens a fresh one. */
export function closeTab(state: EditorTabsState, id: string): EditorTabsState {
    const index = state.tabs.findIndex((tab) => tab.id === id);
    if (index < 0) return state;
    const tabs = state.tabs.filter((tab) => tab.id !== id);
    if (tabs.length === 0) {
        const counter = state.counter + 1;
        const fresh = untitled(counter);
        return { tabs: [fresh], activeId: fresh.id, counter };
    }
    const activeId = state.activeId === id ? tabs[Math.min(index, tabs.length - 1)].id : state.activeId;
    return { ...state, tabs, activeId };
}

export function selectTab(state: EditorTabsState, id: string): EditorTabsState {
    return state.tabs.some((tab) => tab.id === id) ? { ...state, activeId: id } : state;
}

export function updateTab(state: EditorTabsState, id: string, patch: Partial<Omit<EditorTab, "id">>): EditorTabsState {
    return { ...state, tabs: state.tabs.map((tab) => (tab.id === id ? { ...tab, ...patch } : tab)) };
}

/** Renames a tab; a blank name keeps the old one. */
export function renameTab(state: EditorTabsState, id: string, name: string): EditorTabsState {
    const trimmed = name.trim();
    return trimmed ? updateTab(state, id, { name: trimmed }) : state;
}

/** The download file name: the tab name, plus the language's extension if it has none. */
export function downloadName(tab: EditorTab): string {
    return /\.[A-Za-z0-9]+$/.test(tab.name) ? tab.name : `${tab.name}.${languageById(tab.language).ext}`;
}

/** Reads saved tabs; anything malformed falls back to one empty tab. */
export function parseSavedTabs(raw: string | null): EditorTabsState {
    if (!raw) return createInitialTabs();
    try {
        const value = JSON.parse(raw) as Partial<EditorTabsState>;
        const tabs = Array.isArray(value.tabs)
            ? value.tabs.filter(
                  (tab): tab is EditorTab =>
                      !!tab &&
                      typeof tab.id === "string" &&
                      typeof tab.name === "string" &&
                      typeof tab.content === "string" &&
                      typeof tab.language === "string",
              )
            : [];
        if (tabs.length === 0) return createInitialTabs();
        const counter = typeof value.counter === "number" && value.counter >= tabs.length ? value.counter : tabs.length;
        const activeId = tabs.some((tab) => tab.id === value.activeId) ? (value.activeId as string) : tabs[0].id;
        return { tabs, activeId, counter };
    } catch {
        return createInitialTabs();
    }
}
