"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download, Sparkles, Trash2 } from "lucide-react";
import { downloadBytes } from "@/components/offline/download";
import { ToolFrame } from "@/components/tools/_frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
    CURSIVE_STYLES,
    DEFAULT_CURSIVE_TEXT_OPTIONS,
    generateAllCursiveStyles,
    generateCursiveText,
    type CursiveCaseMode,
    type CursiveDigitMode,
    type CursiveStyleId,
} from "@/lib/cursive-text";

const SAMPLE_TEXT = "Hello, Web Utils! 2026";

const CASE_LABELS: Record<CursiveCaseMode, string> = {
    preserve: "Preserve case",
    title: "Title Case",
    lower: "lowercase",
    upper: "UPPERCASE",
};

const DIGIT_LABELS: Record<CursiveDigitMode, string> = {
    keep: "Keep plain (0–9)",
    bold: "Bold digits (𝟬–𝟵)",
};

export function CursiveTextGeneratorPage() {
    const [text, setText] = useState(SAMPLE_TEXT);
    const [style, setStyle] = useState<CursiveStyleId>(DEFAULT_CURSIVE_TEXT_OPTIONS.style);
    const [caseMode, setCaseMode] = useState<CursiveCaseMode>(DEFAULT_CURSIVE_TEXT_OPTIONS.caseMode);
    const [digits, setDigits] = useState<CursiveDigitMode>(DEFAULT_CURSIVE_TEXT_OPTIONS.digits);
    const [error, setError] = useState<string | null>(null);
    const [copiedKey, setCopiedKey] = useState<string | null>(null);

    const liveResult = useMemo(() => {
        if (!text.trim()) return null;
        try {
            return generateCursiveText(text, { style, caseMode, digits });
        } catch {
            return null;
        }
    }, [caseMode, digits, style, text]);

    const allPreviews = useMemo(() => {
        if (!text.trim()) return [];
        try {
            return generateAllCursiveStyles(text, { caseMode, digits });
        } catch {
            return [];
        }
    }, [caseMode, digits, text]);

    const handleConvert = () => {
        setCopiedKey(null);
        try {
            generateCursiveText(text, { style, caseMode, digits });
            setError(null);
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Enter some text to convert to cursive.");
        }
    };

    const copyValue = async (value: string, key: string) => {
        if (!value) return;
        try {
            await navigator.clipboard.writeText(value);
            setCopiedKey(key);
            setError(null);
            window.setTimeout(() => {
                setCopiedKey((current) => (current === key ? null : current));
            }, 2000);
        } catch {
            setError("Could not copy — your browser blocked clipboard access. Select the text and copy it manually.");
        }
    };

    const downloadOutput = () => {
        if (!liveResult?.text) {
            handleConvert();
            return;
        }
        downloadBytes(
            new TextEncoder().encode(`${liveResult.text}\n`),
            `cursive-${liveResult.style}.txt`,
            "text/plain;charset=utf-8",
        );
    };

    const clear = () => {
        setText("");
        setError(null);
        setCopiedKey(null);
    };

    const loadSample = () => {
        setText(SAMPLE_TEXT);
        setError(null);
        setCopiedKey(null);
    };

    return (
        <ToolFrame
            name="Cursive Text Generator"
            description="Convert plain text into Unicode cursive and calligraphic script styles for bios, captions and messages. Everything runs locally in this tab."
        >
            <div className="space-y-6">
                {/* Input */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="cursive-text-input">Text</Label>
                        <span className="font-mono text-xs text-muted-foreground">{text.length} chars</span>
                    </div>
                    <Textarea
                        id="cursive-text-input"
                        value={text}
                        onChange={(event) => {
                            setText(event.target.value);
                            if (error) setError(null);
                        }}
                        rows={4}
                        placeholder="Type or paste text to convert into cursive Unicode script..."
                    />
                </div>

                {/* Options */}
                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="space-y-2">
                        <Label htmlFor="cursive-style-select">Cursive style</Label>
                        <Select value={style} onValueChange={(value) => setStyle(value as CursiveStyleId)}>
                            <SelectTrigger id="cursive-style-select" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {CURSIVE_STYLES.map((item) => (
                                    <SelectItem key={item.id} value={item.id}>
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="cursive-case-select">Letter case</Label>
                        <Select value={caseMode} onValueChange={(value) => setCaseMode(value as CursiveCaseMode)}>
                            <SelectTrigger id="cursive-case-select" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.entries(CASE_LABELS).map(([value, label]) => (
                                    <SelectItem key={value} value={value}>
                                        {label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="cursive-digits-select">Digits</Label>
                        <Select value={digits} onValueChange={(value) => setDigits(value as CursiveDigitMode)}>
                            <SelectTrigger id="cursive-digits-select" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.entries(DIGIT_LABELS).map(([value, label]) => (
                                    <SelectItem key={value} value={value}>
                                        {label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2">
                    <Button type="button" onClick={handleConvert}>
                        <Sparkles className="size-4" />
                        Convert to cursive
                    </Button>
                    <Button type="button" variant="outline" onClick={loadSample}>
                        Sample
                    </Button>
                    <Button type="button" variant="ghost" onClick={clear} disabled={!text && !error}>
                        <Trash2 className="size-4" />
                        Clear
                    </Button>
                </div>

                {error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                ) : null}

                {/* Primary Output */}
                <div aria-live="polite" className="space-y-3">
                    {liveResult ? (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <Label htmlFor="cursive-text-output">Cursive text output</Label>
                                <div className="flex items-center gap-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => void copyValue(liveResult.text, "primary")}
                                    >
                                        {copiedKey === "primary" ? (
                                            <Check className="size-4" />
                                        ) : (
                                            <Copy className="size-4" />
                                        )}
                                        {copiedKey === "primary" ? "Copied" : "Copy"}
                                    </Button>
                                    <Button type="button" variant="outline" size="sm" onClick={downloadOutput}>
                                        <Download className="size-4" />
                                        Download .txt
                                    </Button>
                                </div>
                            </div>
                            <Textarea
                                id="cursive-text-output"
                                readOnly
                                value={liveResult.text}
                                rows={3}
                                className="text-lg leading-relaxed"
                                aria-label="Cursive text output"
                            />
                            <p className="text-xs text-muted-foreground">
                                {liveResult.convertedCount} character{liveResult.convertedCount === 1 ? "" : "s"}{" "}
                                converted · {liveResult.unchangedCount} unchanged (spaces, punctuation or non-ASCII).
                            </p>
                        </>
                    ) : !error ? (
                        <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                            Enter text above to preview cursive Unicode styles immediately. Everything stays on this
                            device.
                        </p>
                    ) : null}
                </div>

                {/* All Styles Comparison */}
                {allPreviews.length > 0 ? (
                    <div className="space-y-3 border-t pt-5">
                        <h2 className="text-sm font-semibold">All script &amp; calligraphic styles</h2>
                        <div className="grid gap-3">
                            {allPreviews.map((item) => {
                                const isActive = item.id === style;
                                const isCopied = copiedKey === item.id;
                                return (
                                    <div
                                        key={item.id}
                                        className={`flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between ${
                                            isActive ? "border-primary/50 bg-primary/5" : "bg-muted/20"
                                        }`}
                                    >
                                        <div className="min-w-0 space-y-1">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-medium text-muted-foreground">
                                                    {item.label}
                                                </span>
                                                {isActive ? (
                                                    <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                                                        Selected
                                                    </span>
                                                ) : null}
                                            </div>
                                            <p className="break-words text-base">{item.text}</p>
                                        </div>
                                        <div className="flex shrink-0 items-center gap-2">
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => setStyle(item.id)}
                                                disabled={isActive}
                                            >
                                                Use
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                aria-label={`Copy ${item.label}`}
                                                onClick={() => void copyValue(item.text, item.id)}
                                            >
                                                {isCopied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                                                {isCopied ? "Copied" : "Copy"}
                                            </Button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
