"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Copy, Download, Maximize2, Minimize2, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { MonacoEditor as Editor, type OnMount } from "@/components/shared/lazy-monaco";
import { Button } from "@/components/ui/button";
import {
    activeTab,
    addTab,
    closeTab,
    createInitialTabs,
    downloadName,
    EDITOR_LANGUAGES,
    type EditorTabsState,
    languageById,
    languageForFormat,
    parseSavedTabs,
    renameTab,
    selectTab,
    updateTab,
} from "@/lib/editor-tabs";
import { clearEditorFormat, readEditorFormat, readSessionContent } from "@/lib/hooks/use-editor";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "wu-text-editor-tabs";

const subscribeNever = () => () => {};

/** Saved tabs, plus anything a viewer handed over with "Open in Editor" in its own tab. */
function loadTabs(): EditorTabsState {
    let tabs = parseSavedTabs(window.localStorage.getItem(STORAGE_KEY));
    const handedFormat = readEditorFormat();
    const handedContent = handedFormat ? readSessionContent(handedFormat) : null;
    if (handedFormat && handedContent !== null) {
        const language = languageForFormat(handedFormat);
        tabs = addTab(tabs, { name: `index.${languageById(language).ext}`, content: handedContent, language });
    }
    return tabs;
}

/**
 * A Notepad++-style text editor on Monaco: tabs (add, switch, rename, close),
 * plain text by default, a language per tab, and everything saved locally.
 */
export function TextEditor() {
    const { resolvedTheme } = useTheme();
    // Server render and hydration show nothing in the strip; the saved tabs appear right after.
    const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
    const [loaded, setLoaded] = useState<EditorTabsState>(() =>
        typeof window === "undefined" ? createInitialTabs() : loadTabs(),
    );
    const state = hydrated ? loaded : null;
    const setState = (update: (s: EditorTabsState | null) => EditorTabsState | null | undefined) =>
        setLoaded((s) => update(s) ?? s);
    const [renamingId, setRenamingId] = useState<string | null>(null);
    const [cursor, setCursor] = useState({ line: 1, col: 1 });
    const [fullscreen, setFullscreen] = useState(false);
    const stripRef = useRef<HTMLDivElement>(null);

    // The handoff has been turned into a tab (see loadTabs); forget it so a reload doesn't add it again.
    useEffect(() => {
        clearEditorFormat();
    }, []);

    // Auto-save.
    useEffect(() => {
        if (!hydrated) return;
        const timer = window.setTimeout(() => window.localStorage.setItem(STORAGE_KEY, JSON.stringify(loaded)), 300);
        return () => window.clearTimeout(timer);
    }, [hydrated, loaded]);

    // Esc leaves full screen.
    useEffect(() => {
        if (!fullscreen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFullscreen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [fullscreen]);

    // Keep the active tab in view when tabs overflow.
    useEffect(() => {
        stripRef.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, [state?.activeId]);

    const tab = state ? activeTab(state) : null;

    const handleMount: OnMount = (editor) => {
        editor.onDidChangeCursorPosition((e) => setCursor({ line: e.position.lineNumber, col: e.position.column }));
    };

    const copy = () => {
        if (!tab) return;
        navigator.clipboard.writeText(tab.content).then(
            () => toast.success("Copied to clipboard"),
            () => toast.error("Couldn't copy: the browser blocked clipboard access."),
        );
    };

    const download = () => {
        if (!tab) return;
        const url = URL.createObjectURL(new Blob([tab.content], { type: "text/plain" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = downloadName(tab);
        link.click();
        URL.revokeObjectURL(url);
    };

    const iconButton = "size-8 rounded-md text-muted-foreground hover:text-foreground";

    return (
        <div className={cn("flex w-full flex-col bg-background", fullscreen ? "fixed inset-0 z-[200] h-dvh" : "h-full border-t")}>
            {/* Tab strip + actions */}
            <div className="flex h-10 items-stretch border-b bg-muted/30">
                <div ref={stripRef} role="tablist" aria-label="Open files" className="flex min-w-0 flex-1 items-stretch overflow-x-auto">
                    {state?.tabs.map((t) => {
                        const isActive = t.id === state.activeId;
                        return (
                            <div
                                key={t.id}
                                role="tab"
                                aria-selected={isActive}
                                tabIndex={isActive ? 0 : -1}
                                title={t.name}
                                onClick={() => setState((s) => s && selectTab(s, t.id))}
                                onDoubleClick={() => setRenamingId(t.id)}
                                onAuxClick={(e) => e.button === 1 && setState((s) => s && closeTab(s, t.id))}
                                onKeyDown={(e) => e.key === "F2" && setRenamingId(t.id)}
                                className={cn(
                                    "group relative flex max-w-[220px] shrink-0 cursor-pointer select-none items-center gap-1.5 border-r pl-3 pr-1.5 text-sm transition-colors",
                                    isActive
                                        ? "bg-background text-foreground after:absolute after:inset-x-0 after:top-0 after:h-0.5 after:bg-primary"
                                        : "text-muted-foreground hover:bg-background/60 hover:text-foreground",
                                )}
                            >
                                {renamingId === t.id ? (
                                    <input
                                        autoFocus
                                        defaultValue={t.name}
                                        aria-label="Tab name"
                                        onClick={(e) => e.stopPropagation()}
                                        onFocus={(e) => e.currentTarget.select()}
                                        onBlur={(e) => {
                                            const name = e.currentTarget.value;
                                            setState((s) => s && renameTab(s, t.id, name));
                                            setRenamingId(null);
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") e.currentTarget.blur();
                                            if (e.key === "Escape") setRenamingId(null);
                                        }}
                                        className="w-32 rounded-sm bg-muted px-1 text-sm text-foreground outline-none ring-1 ring-primary"
                                    />
                                ) : (
                                    <span className="truncate">{t.name}</span>
                                )}
                                <button
                                    type="button"
                                    aria-label={`Close ${t.name}`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setState((s) => s && closeTab(s, t.id));
                                    }}
                                    className={cn(
                                        "rounded p-0.5 hover:bg-muted",
                                        isActive ? "opacity-70 hover:opacity-100" : "opacity-0 group-hover:opacity-70",
                                    )}
                                >
                                    <X className="size-3.5" />
                                </button>
                            </div>
                        );
                    })}
                    <button
                        type="button"
                        aria-label="New tab"
                        title="New tab"
                        onClick={() => setState((s) => s && addTab(s))}
                        className="flex shrink-0 items-center px-2.5 text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <Plus className="size-4" />
                    </button>
                </div>
                <div className="flex shrink-0 items-center gap-0.5 border-l px-1.5">
                    <Button variant="ghost" size="icon" onClick={copy} className={iconButton} title="Copy" aria-label="Copy">
                        <Copy className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={download} className={iconButton} title="Download" aria-label="Download">
                        <Download className="size-4" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setFullscreen((f) => !f)}
                        className={iconButton}
                        title={fullscreen ? "Exit full screen (Esc)" : "Full screen"}
                        aria-label={fullscreen ? "Exit full screen" : "Full screen"}
                        aria-pressed={fullscreen}
                    >
                        {fullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
                    </Button>
                </div>
            </div>

            {/* Editor: one Monaco model per tab (path), so undo history and cursor stay with each tab. */}
            <div className="relative min-h-0 flex-1">
                {tab ? (
                    <Editor
                        height="100%"
                        path={tab.id}
                        language={tab.language}
                        value={tab.content}
                        onChange={(value) => setState((s) => s && updateTab(s, tab.id, { content: value ?? "" }))}
                        onMount={handleMount}
                        theme={resolvedTheme === "dark" ? "vs-dark" : "light"}
                        options={{
                            minimap: { enabled: false },
                            wordWrap: "on",
                            fontSize: 14,
                            automaticLayout: true,
                            scrollBeyondLastLine: false,
                            lineNumbersMinChars: 3,
                            padding: { top: 12 },
                            renderLineHighlight: "line",
                        }}
                    />
                ) : null}
            </div>

            {/* Status bar: per-tab language like Notepad++ */}
            <div className="flex h-7 items-center justify-between gap-4 border-t bg-muted/30 px-3 text-[11px] tabular-nums text-muted-foreground">
                <span>
                    Ln {cursor.line}, Col {cursor.col}
                    <span className="mx-2 opacity-40">|</span>
                    {tab?.content.length ?? 0} characters
                </span>
                {tab ? (
                    <select
                        aria-label="Language of this tab"
                        value={tab.language}
                        onChange={(e) => {
                            const language = e.target.value;
                            setState((s) => s && updateTab(s, tab.id, { language }));
                        }}
                        className="cursor-pointer rounded bg-transparent px-1 py-0.5 text-[11px] text-muted-foreground outline-none hover:bg-muted hover:text-foreground"
                    >
                        {EDITOR_LANGUAGES.map((lang) => (
                            <option key={lang.id} value={lang.id}>
                                {lang.label}
                            </option>
                        ))}
                    </select>
                ) : null}
            </div>
        </div>
    );
}
