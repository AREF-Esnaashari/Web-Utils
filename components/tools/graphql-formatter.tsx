"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Braces, Check, Code2, Copy, Download, Trash2, Upload } from "lucide-react";
import { downloadBytes } from "@/components/offline/download";
import { MonacoEditor as Editor } from "@/components/shared/lazy-monaco";
import { Button } from "@/components/ui/button";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useIsMobile } from "@/lib/hooks/use-mobile";
import { cn } from "@/lib/utils";
import {
    DEFAULT_GRAPHQL_OPTIONS,
    GRAPHQL_INDENTS,
    GRAPHQL_PRINT_WIDTHS,
    GRAPHQL_SAMPLES,
    formatGraphql,
    validateGraphqlInput,
    type GraphqlDocumentStats,
    type GraphqlFormatMode,
    type GraphqlIndentOption,
} from "@/lib/graphql-formatter";

const INDENT_LABELS: Record<GraphqlIndentOption, string> = {
    "2": "2 spaces",
    "4": "4 spaces",
    tab: "Tab",
};

const MAX_UPLOAD_BYTES = 512 * 1024;

export function GraphqlFormatterPage() {
    const { resolvedTheme } = useTheme();
    const isMobile = useIsMobile();

    const [input, setInput] = useState(GRAPHQL_SAMPLES[0].source);
    const [mode, setMode] = useState<GraphqlFormatMode>(DEFAULT_GRAPHQL_OPTIONS.mode);
    const [indent, setIndent] = useState<GraphqlIndentOption>(DEFAULT_GRAPHQL_OPTIONS.indent);
    const [printWidth, setPrintWidth] = useState<number>(DEFAULT_GRAPHQL_OPTIONS.printWidth);
    const [output, setOutput] = useState("");
    const [stats, setStats] = useState<GraphqlDocumentStats | null>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const copyTimerRef = useRef<number | null>(null);
    const requestIdRef = useRef(0);

    const runFormatting = useCallback(
        async (
            source: string,
            nextMode: GraphqlFormatMode,
            nextIndent: GraphqlIndentOption,
            nextWidth: number,
            showEmptyError: boolean,
        ) => {
            const requestId = ++requestIdRef.current;
            if (!source.trim()) {
                setOutput("");
                setStats(null);
                setBusy(false);
                setError(
                    showEmptyError
                        ? "Paste a GraphQL query, mutation, fragment, or schema to format."
                        : null,
                );
                return;
            }

            setBusy(true);
            try {
                const res = await formatGraphql(source, {
                    mode: nextMode,
                    indent: nextIndent,
                    printWidth: nextWidth,
                });
                if (requestId !== requestIdRef.current) return;
                setOutput(res.output);
                setStats(res.stats);
                setError(null);
            } catch (caught) {
                if (requestId !== requestIdRef.current) return;
                setOutput("");
                setStats(null);
                setError(caught instanceof Error ? caught.message : "Could not format GraphQL input.");
            } finally {
                if (requestId === requestIdRef.current) {
                    setBusy(false);
                }
            }
        },
        [],
    );

    useEffect(() => {
        const timer = window.setTimeout(() => {
            void runFormatting(input, mode, indent, printWidth, false);
        }, 120);
        return () => window.clearTimeout(timer);
    }, [indent, input, mode, printWidth, runFormatting]);

    useEffect(
        () => () => {
            if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
        },
        [],
    );

    const handleFormatClick = () => {
        setCopied(false);
        void runFormatting(input, mode, indent, printWidth, true);
    };

    const handleCopy = async () => {
        if (!output) {
            handleFormatClick();
            return;
        }
        try {
            await navigator.clipboard.writeText(output);
            setCopied(true);
            setError(null);
            if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
            copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
        } catch {
            setError("Could not copy — your browser blocked clipboard access. Select the formatted output manually.");
        }
    };

    const handleDownload = () => {
        if (!output) {
            handleFormatClick();
            return;
        }
        const filename = mode === "minify" ? "formatted.min.graphql" : "formatted.graphql";
        downloadBytes(new TextEncoder().encode(output), filename, "application/graphql;charset=utf-8");
    };

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;
        setError(null);
        setCopied(false);
        if (file.size === 0) {
            setError(`Could not read "${file.name}": file is empty.`);
            return;
        }
        if (file.size > MAX_UPLOAD_BYTES) {
            setError(`"${file.name}" is too large (${Math.round(file.size / 1024)} KB). Choose a file under 512 KB.`);
            return;
        }
        try {
            const text = await file.text();
            setInput(validateGraphqlInput(text));
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : `Could not read "${file.name}".`);
        }
    };

    const handleClear = () => {
        requestIdRef.current += 1;
        setInput("");
        setOutput("");
        setStats(null);
        setError(null);
        setCopied(false);
        setBusy(false);
    };

    const editorTheme = resolvedTheme === "dark" ? "vs-dark" : "light";
    const tabSize = indent === "4" ? 4 : 2;
    const inputLineCount = input ? input.replace(/\r\n?/g, "\n").split("\n").length : 0;

    return (
        <div className="flex h-full w-full flex-col bg-background">
            {/* Top Toolbar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b bg-muted/10 px-4 py-2">
                <div className="flex flex-wrap items-center gap-1.5">
                    <div className="mr-2 flex items-center gap-2">
                        <Code2 className="size-4 text-primary" aria-hidden="true" />
                        <span className="text-xs font-black uppercase tracking-widest text-foreground">
                            GraphQL Formatter
                        </span>
                    </div>
                    {GRAPHQL_SAMPLES.map((sample) => (
                        <Button
                            key={sample.id}
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-7 px-2.5 text-xs"
                            onClick={() => {
                                setInput(sample.source);
                                setCopied(false);
                                setError(null);
                            }}
                        >
                            {sample.label} sample
                        </Button>
                    ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Select
                        value={mode}
                        onValueChange={(value) => {
                            setMode(value as GraphqlFormatMode);
                            setCopied(false);
                        }}
                    >
                        <SelectTrigger id="graphql-formatter-mode" aria-label="Mode" size="sm" className="w-40">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="format">Format (Pretty)</SelectItem>
                            <SelectItem value="minify">Minify (Compact)</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select
                        value={indent}
                        disabled={mode === "minify"}
                        onValueChange={(value) => {
                            setIndent(value as GraphqlIndentOption);
                            setCopied(false);
                        }}
                    >
                        <SelectTrigger id="graphql-formatter-indent" aria-label="Indent" size="sm" className="w-28">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {GRAPHQL_INDENTS.map((item) => (
                                <SelectItem key={item} value={item}>
                                    {INDENT_LABELS[item]}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    <Select
                        value={String(printWidth)}
                        disabled={mode === "minify"}
                        onValueChange={(value) => {
                            setPrintWidth(Number(value));
                            setCopied(false);
                        }}
                    >
                        <SelectTrigger
                            id="graphql-formatter-width"
                            aria-label="Line width"
                            size="sm"
                            className="w-32"
                        >
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {GRAPHQL_PRINT_WIDTHS.map((w) => (
                                <SelectItem key={w} value={String(w)}>
                                    {w} columns
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    <Button type="button" size="sm" className="h-8 gap-1.5 text-xs font-semibold" onClick={handleFormatClick} disabled={busy}>
                        <Braces className="size-3.5" />
                        {mode === "minify" ? "Minify GraphQL" : "Format GraphQL"}
                    </Button>
                </div>
            </div>

            {/* Split Workspace: Left = Input, Right = Output */}
            <div className={cn("min-h-0 min-w-0 flex-1 overflow-hidden", isMobile && "overflow-y-auto custom-scrollbar")}>
                <ResizablePanelGroup
                    key={isMobile ? "mobile" : "desktop"}
                    direction={isMobile ? "vertical" : "horizontal"}
                    className={cn("min-h-0 min-w-0", isMobile && "min-h-[720px]")}
                >
                    {/* Left Panel: GraphQL Input */}
                    <ResizablePanel defaultSize={50} minSize={25} className="min-h-0 min-w-0">
                        <div className="flex h-full min-h-0 min-w-0 flex-col border-b bg-muted/5 md:border-r md:border-b-0">
                            <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b bg-muted/10 px-4">
                                <div className="flex items-center gap-2.5">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                        Input
                                    </span>
                                    <span className="text-[10px] font-medium tabular-nums text-muted-foreground">
                                        {inputLineCount} {inputLineCount === 1 ? "line" : "lines"} · {input.length.toLocaleString()} chars
                                    </span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept=".graphql,.gql,.txt,text/*"
                                        className="hidden"
                                        onChange={handleFileUpload}
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="h-7 gap-1 px-2 text-[11px]"
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        <Upload className="size-3" />
                                        Load file
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="h-7 gap-1 px-2 text-[11px] text-destructive"
                                        onClick={handleClear}
                                        disabled={!input && !output}
                                    >
                                        <Trash2 className="size-3" />
                                        Clear
                                    </Button>
                                </div>
                            </div>

                            <div className="relative min-h-0 flex-1 overflow-hidden" data-testid="graphql-input-editor">
                                <Editor
                                    height="100%"
                                    language="graphql"
                                    value={input}
                                    onChange={(value) => {
                                        setInput(value ?? "");
                                        setCopied(false);
                                    }}
                                    theme={editorTheme}
                                    options={{
                                        minimap: { enabled: false },
                                        fontSize: 13,
                                        lineHeight: 20,
                                        tabSize,
                                        lineNumbers: "on",
                                        lineNumbersMinChars: 3,
                                        wordWrap: "on",
                                        automaticLayout: true,
                                        padding: { top: 12 },
                                        scrollBeyondLastLine: false,
                                        renderLineHighlight: "all",
                                        guides: { indentation: true },
                                    }}
                                />
                            </div>
                        </div>
                    </ResizablePanel>

                    <ResizableHandle withHandle />

                    {/* Right Panel: Formatted GraphQL Output */}
                    <ResizablePanel defaultSize={50} minSize={25} className="min-h-0 min-w-0">
                        <div className="flex h-full min-h-0 min-w-0 flex-col bg-background">
                            <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b bg-muted/10 px-4">
                                <div className="flex items-center gap-2.5" aria-live="polite">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                        Output
                                    </span>
                                    {stats ? (
                                        <span className="text-[10px] font-medium tabular-nums text-muted-foreground">
                                            {stats.lines} {stats.lines === 1 ? "line" : "lines"} · {stats.inputChars} →{" "}
                                            {stats.outputChars} chars · {stats.operations} ops · {stats.definitions} defs
                                        </span>
                                    ) : null}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="h-7 gap-1 px-2.5 text-[11px]"
                                        onClick={() => void handleCopy()}
                                        disabled={busy}
                                    >
                                        {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
                                        {copied ? "Copied" : "Copy output"}
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="h-7 gap-1 px-2.5 text-[11px]"
                                        onClick={handleDownload}
                                        disabled={busy}
                                    >
                                        <Download className="size-3" />
                                        Download .graphql
                                    </Button>
                                </div>
                            </div>

                            {error ? (
                                <p
                                    role="alert"
                                    className="shrink-0 border-b border-destructive/40 bg-destructive/10 px-4 py-2 text-xs text-destructive"
                                >
                                    {error}
                                </p>
                            ) : null}

                            <div className="relative min-h-0 flex-1 overflow-hidden" data-testid="graphql-output-editor">
                                {!output && !error ? (
                                    <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted-foreground">
                                        Paste GraphQL in the Input editor on the left, or choose a sample above.
                                    </div>
                                ) : (
                                    <Editor
                                        height="100%"
                                        language="graphql"
                                        value={output}
                                        theme={editorTheme}
                                        options={{
                                            readOnly: true,
                                            domReadOnly: true,
                                            minimap: { enabled: false },
                                            fontSize: 13,
                                            lineHeight: 20,
                                            tabSize,
                                            lineNumbers: "on",
                                            lineNumbersMinChars: 3,
                                            wordWrap: "on",
                                            automaticLayout: true,
                                            padding: { top: 12 },
                                            scrollBeyondLastLine: false,
                                            renderLineHighlight: "line",
                                            guides: { indentation: true },
                                        }}
                                    />
                                )}
                            </div>
                        </div>
                    </ResizablePanel>
                </ResizablePanelGroup>
            </div>
        </div>
    );
}
