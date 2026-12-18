"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Braces, Check, Copy, Download, Trash2, Upload } from "lucide-react";
import { downloadBytes } from "@/components/offline/download";
import { ToolFrame } from "@/components/tools/_frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
    DEFAULT_GRAPHQL_OPTIONS,
    GRAPHQL_INDENTS,
    GRAPHQL_PRINT_WIDTHS,
    GRAPHQL_SAMPLES,
    MAX_GRAPHQL_LENGTH,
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

    return (
        <ToolFrame
            name="Graphql Formatter"
            description="Format, validate, or minify GraphQL queries, mutations, fragments, and SDL schemas locally in your browser. Nothing is uploaded."
        >
            <div className="space-y-6">
                {/* Source input */}
                <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <Label htmlFor="graphql-formatter-input">GraphQL input</Label>
                        <div className="flex flex-wrap items-center gap-1.5">
                            {GRAPHQL_SAMPLES.map((sample) => (
                                <Button
                                    key={sample.id}
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        setInput(sample.source);
                                        setCopied(false);
                                        setError(null);
                                    }}
                                >
                                    {sample.label} sample
                                </Button>
                            ))}
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".graphql,.gql,.txt,text/*"
                                className="hidden"
                                onChange={handleFileUpload}
                            />
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <Upload className="mr-1.5 size-3.5" />
                                Load file
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={handleClear}
                                disabled={!input && !output}
                            >
                                <Trash2 className="mr-1.5 size-3.5" />
                                Clear
                            </Button>
                        </div>
                    </div>
                    <Textarea
                        id="graphql-formatter-input"
                        value={input}
                        onChange={(event) => {
                            setInput(event.target.value);
                            setCopied(false);
                        }}
                        rows={8}
                        maxLength={MAX_GRAPHQL_LENGTH}
                        spellCheck={false}
                        placeholder="query GetUser($id: ID!) { user(id: $id) { id name } }"
                        className="min-h-40 font-mono text-sm"
                    />
                    {!input.trim() ? (
                        <p className="text-xs text-muted-foreground">
                            Paste a GraphQL query, mutation, fragment, or SDL schema above, or load a sample.
                        </p>
                    ) : null}
                </div>

                {/* Formatting options */}
                <div className="grid gap-4 sm:grid-cols-4 sm:items-end">
                    <div className="space-y-1.5">
                        <Label htmlFor="graphql-formatter-mode">Mode</Label>
                        <Select
                            value={mode}
                            onValueChange={(value) => {
                                setMode(value as GraphqlFormatMode);
                                setCopied(false);
                            }}
                        >
                            <SelectTrigger id="graphql-formatter-mode" aria-label="Mode" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="format">Format (Pretty)</SelectItem>
                                <SelectItem value="minify">Minify (Compact)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="graphql-formatter-indent">Indent</Label>
                        <Select
                            value={indent}
                            disabled={mode === "minify"}
                            onValueChange={(value) => {
                                setIndent(value as GraphqlIndentOption);
                                setCopied(false);
                            }}
                        >
                            <SelectTrigger id="graphql-formatter-indent" aria-label="Indent" className="w-full">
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
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="graphql-formatter-width">Line width</Label>
                        <Select
                            value={String(printWidth)}
                            disabled={mode === "minify"}
                            onValueChange={(value) => {
                                setPrintWidth(Number(value));
                                setCopied(false);
                            }}
                        >
                            <SelectTrigger id="graphql-formatter-width" aria-label="Line width" className="w-full">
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
                    </div>

                    <Button type="button" onClick={handleFormatClick} disabled={busy} className="w-full">
                        <Braces className="mr-1.5 size-4" />
                        {mode === "minify" ? "Minify GraphQL" : "Format GraphQL"}
                    </Button>
                </div>

                {error ? (
                    <p
                        role="alert"
                        className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                    >
                        {error}
                    </p>
                ) : null}

                {/* Formatted output */}
                <div className="space-y-2" aria-live="polite">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <Label htmlFor="graphql-formatter-output">Formatted GraphQL output</Label>
                        {stats ? (
                            <span className="text-xs text-muted-foreground tabular-nums">
                                {stats.lines} {stats.lines === 1 ? "line" : "lines"} · {stats.inputChars} →{" "}
                                {stats.outputChars} chars · {stats.operations} ops · {stats.definitions} defs
                            </span>
                        ) : null}
                    </div>
                    <Textarea
                        id="graphql-formatter-output"
                        aria-label="Formatted GraphQL output"
                        value={output}
                        readOnly
                        rows={11}
                        spellCheck={false}
                        placeholder="Formatted GraphQL will appear here..."
                        className="min-h-44 font-mono text-sm"
                    />
                    <div className="flex flex-wrap gap-2">
                        <Button type="button" variant="outline" onClick={() => void handleCopy()} disabled={busy}>
                            {copied ? <Check className="mr-1.5 size-4" /> : <Copy className="mr-1.5 size-4" />}
                            {copied ? "Copied" : "Copy output"}
                        </Button>
                        <Button type="button" variant="outline" onClick={handleDownload} disabled={busy}>
                            <Download className="mr-1.5 size-4" />
                            Download .graphql
                        </Button>
                    </div>
                </div>
            </div>
        </ToolFrame>
    );
}
