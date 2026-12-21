"use client";

import type { ReactNode } from "react";
import { useCallback, useEffect, useState } from "react";
import {
    Check,
    Copy,
    Download,
    Eye,
    EyeOff,
    KeyRound,
    RefreshCw,
    ShieldCheck,
} from "lucide-react";
import { ToolAdRail } from "@/components/ads/tool-ad-rail";
import { ToolColumnAd } from "@/components/ads/tool-column-ad";
import { useI18n } from "@/components/layout/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { downloadBytes } from "@/lib/download";
import {
    DEFAULT_BATCH_COUNT,
    DEFAULT_WORD_COUNT,
    MAX_BATCH_COUNT,
    MAX_WORD_COUNT,
    MIN_BATCH_COUNT,
    MIN_WORD_COUNT,
    formatPassphrasesCsv,
    formatPassphrasesJson,
    formatPassphrasesReport,
    generatePassphrases,
    type PassphraseCaseMode,
    type PassphraseGenerationResult,
    type PassphraseSeparator,
} from "@/lib/passphrase-generator";

const TOOL_NAME = "Passphrase Generator";
const TOOL_DESCRIPTION =
    "Generate memorable multi-word Diceware passphrases using Web Crypto (crypto.getRandomValues) with customizable word count, separator, casing, numbers, and symbols. Everything stays in your browser.";

const QUICK_WORD_COUNTS = [3, 4, 5, 6, 8, 10] as const;
const QUICK_BATCH_COUNTS = [1, 5, 10, 25] as const;

const SEPARATOR_OPTIONS: { key: string; value: PassphraseSeparator; label: string }[] = [
    { key: "dash", value: "-", label: "Hyphen (-)" },
    { key: "underscore", value: "_", label: "Underscore (_)" },
    { key: "dot", value: ".", label: "Period (.)" },
    { key: "space", value: " ", label: "Space ( )" },
    { key: "comma", value: ",", label: "Comma (,)" },
    { key: "none", value: "", label: "None (concatenated)" },
];

const CASE_MODE_LABELS: { value: PassphraseCaseMode; label: string }[] = [
    { value: "title", label: "Title Case (Coral-Atlas)" },
    { value: "lower", label: "Lowercase (coral-atlas)" },
    { value: "upper", label: "UPPERCASE (CORAL-ATLAS)" },
    { value: "alternating", label: "Alternating (Coral-atlas)" },
    { value: "random-upper", label: "Random uppercase word" },
];

function separatorToKey(sep: PassphraseSeparator): string {
    return SEPARATOR_OPTIONS.find((item) => item.value === sep)?.key ?? "dash";
}

function keyToSeparator(key: string): PassphraseSeparator {
    return SEPARATOR_OPTIONS.find((item) => item.key === key)?.value ?? "-";
}

function strengthBarClass(level: string): string {
    switch (level) {
        case "standard":
            return "bg-amber-500";
        case "strong":
            return "bg-emerald-500";
        case "very-strong":
        case "maximum":
            return "bg-emerald-600 dark:bg-emerald-400";
        default:
            return "bg-primary";
    }
}

function maskPassphrase(value: string): string {
    return "•".repeat(Math.min(Math.max(value.length, 10), 32));
}

export function PassphraseGeneratorPage({ help }: { help?: ReactNode }) {
    const { toolName, toolDescription } = useI18n();

    const [wordCountInput, setWordCountInput] = useState(String(DEFAULT_WORD_COUNT));
    const [separator, setSeparator] = useState<PassphraseSeparator>("-");
    const [caseMode, setCaseMode] = useState<PassphraseCaseMode>("title");
    const [uniqueWords, setUniqueWords] = useState(false);
    const [includeNumber, setIncludeNumber] = useState(false);
    const [includeSymbol, setIncludeSymbol] = useState(false);
    const [countInput, setCountInput] = useState(String(DEFAULT_BATCH_COUNT));

    const [revealed, setRevealed] = useState(true);
    const [result, setResult] = useState<PassphraseGenerationResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const runGeneration = useCallback(
        (cfg: {
            wordCountInput: string;
            separator: PassphraseSeparator;
            caseMode: PassphraseCaseMode;
            uniqueWords: boolean;
            includeNumber: boolean;
            includeSymbol: boolean;
            countInput: string;
        }) => {
            try {
                const parsedWordCount = Number(cfg.wordCountInput.trim());
                if (!cfg.wordCountInput.trim() || !Number.isInteger(parsedWordCount)) {
                    throw new Error(
                        `Word count must be a whole number (${MIN_WORD_COUNT}–${MAX_WORD_COUNT}).`,
                    );
                }
                const parsedCount = Number(cfg.countInput.trim());
                if (!cfg.countInput.trim() || !Number.isInteger(parsedCount)) {
                    throw new Error(
                        `Quantity must be a whole number (${MIN_BATCH_COUNT}–${MAX_BATCH_COUNT}).`,
                    );
                }

                const next = generatePassphrases({
                    wordCount: parsedWordCount,
                    separator: cfg.separator,
                    caseMode: cfg.caseMode,
                    uniqueWords: cfg.uniqueWords,
                    includeNumber: cfg.includeNumber,
                    includeSymbol: cfg.includeSymbol,
                    count: parsedCount,
                });
                setResult(next);
                setError(null);
            } catch (err) {
                setResult(null);
                setError(err instanceof Error ? err.message : "Could not generate passphrase.");
            }
        },
        [],
    );

    useEffect(() => {
        const id = window.setTimeout(() => {
            runGeneration({
                wordCountInput,
                separator,
                caseMode,
                uniqueWords,
                includeNumber,
                includeSymbol,
                countInput,
            });
        }, 0);
        return () => window.clearTimeout(id);
        // Generate initial passphrases once on client mount to avoid SSR hydration mismatch.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const currentSnapshot = (overrides: Partial<Parameters<typeof runGeneration>[0]> = {}) => ({
        wordCountInput,
        separator,
        caseMode,
        uniqueWords,
        includeNumber,
        includeSymbol,
        countInput,
        ...overrides,
    });

    const copyText = async (value: string, id: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopiedId(id);
            window.setTimeout(() => {
                setCopiedId((current) => (current === id ? null : current));
            }, 1500);
        } catch {
            setError("Clipboard access was blocked. Select the passphrase and copy it manually.");
        }
    };

    const handleDownload = (kind: "txt" | "csv" | "json") => {
        if (!result) return;
        const encoder = new TextEncoder();
        if (kind === "txt") {
            downloadBytes(
                encoder.encode(formatPassphrasesReport(result) + "\n"),
                "passphrases.txt",
                "text/plain;charset=utf-8",
            );
            return;
        }
        if (kind === "csv") {
            downloadBytes(
                encoder.encode(formatPassphrasesCsv(result) + "\n"),
                "passphrases.csv",
                "text/csv;charset=utf-8",
            );
            return;
        }
        downloadBytes(
            encoder.encode(formatPassphrasesJson(result) + "\n"),
            "passphrases.json",
            "application/json;charset=utf-8",
        );
    };

    const primaryEntry = result?.passphrases[0] ?? null;
    const sliderWords = Number.isInteger(Number(wordCountInput))
        ? Math.min(MAX_WORD_COUNT, Math.max(MIN_WORD_COUNT, Number(wordCountInput)))
        : DEFAULT_WORD_COUNT;

    return (
        <div className="h-full w-full overflow-y-auto bg-background custom-scrollbar">
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,56rem)_minmax(0,1fr)]">
                <div className="col-start-2 row-start-1 flex w-full min-w-0 flex-col gap-6 p-4 sm:p-6 md:p-8">
                    <header className="space-y-2">
                        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                            {toolName({ name: TOOL_NAME })}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {toolDescription({ name: TOOL_NAME, description: TOOL_DESCRIPTION })}
                        </p>
                    </header>

                    <div className="rounded-xl border bg-card p-4 shadow-sm sm:p-5 md:p-6">
                        <div className="w-full min-w-0 space-y-5 sm:space-y-6">
                            {result && primaryEntry && (
                                <div className="w-full min-w-0 space-y-3 rounded-xl border bg-muted/30 p-3.5 sm:p-4">
                                    <p
                                        data-testid="primary-passphrase-output"
                                        aria-live="polite"
                                        className="min-w-0 break-words rounded-lg border bg-background px-3 py-3 font-mono text-sm leading-relaxed select-all min-[400px]:text-base sm:text-lg"
                                    >
                                        {revealed ? primaryEntry.value : maskPassphrase(primaryEntry.value)}
                                    </p>

                                    <div className="flex flex-wrap items-center gap-2">
                                        <Button
                                            type="button"
                                            size="sm"
                                            className="h-9 flex-1 gap-1.5 min-[420px]:flex-none"
                                            onClick={() => runGeneration(currentSnapshot())}
                                        >
                                            <RefreshCw className="size-3.5" aria-hidden />
                                            Generate
                                        </Button>
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            className="h-9 flex-1 gap-1.5 min-[420px]:flex-none"
                                            onClick={() => void copyText(primaryEntry.value, "primary")}
                                        >
                                            {copiedId === "primary" ? (
                                                <Check className="size-3.5" aria-hidden />
                                            ) : (
                                                <Copy className="size-3.5" aria-hidden />
                                            )}
                                            {copiedId === "primary" ? "Copied" : "Copy"}
                                        </Button>
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            className="h-9 gap-1.5"
                                            aria-label={revealed ? "Mask passphrase" : "Reveal passphrase"}
                                            onClick={() => setRevealed((prev) => !prev)}
                                        >
                                            {revealed ? (
                                                <EyeOff className="size-3.5" aria-hidden />
                                            ) : (
                                                <Eye className="size-3.5" aria-hidden />
                                            )}
                                            <span className="hidden min-[360px]:inline">
                                                {revealed ? "Mask" : "Reveal"}
                                            </span>
                                        </Button>
                                    </div>

                                    <div className="space-y-2 pt-1">
                                        <div
                                            className="h-2 w-full overflow-hidden rounded-full bg-muted"
                                            role="progressbar"
                                            aria-label="Passphrase strength"
                                            aria-valuemin={0}
                                            aria-valuemax={100}
                                            aria-valuenow={result.strength.score}
                                        >
                                            <div
                                                className={`h-full transition-all ${strengthBarClass(result.strength.level)}`}
                                                style={{ width: `${result.strength.score}%` }}
                                            />
                                        </div>
                                        <div className="flex flex-wrap items-center gap-1.5">
                                            <Badge variant="secondary" className="gap-1 text-xs">
                                                <KeyRound className="size-3" aria-hidden />
                                                {result.strength.label}
                                            </Badge>
                                            <Badge variant="outline" className="text-xs">
                                                {result.entropyBits} bits entropy
                                            </Badge>
                                            <Badge variant="outline" className="text-xs">
                                                Crack est: {result.strength.offlineCrackLabel}
                                            </Badge>
                                            <Badge variant="outline" className="text-xs">
                                                {primaryEntry.charLength} chars · {result.wordlistSize}-word list
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {error && (
                                <div
                                    role="alert"
                                    className="rounded-lg border border-destructive/40 bg-destructive/10 px-3.5 py-3 text-xs text-destructive sm:text-sm"
                                >
                                    {error}
                                </div>
                            )}

                            <div className="space-y-2">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <Label htmlFor="passphrase-words">
                                        Word Count ({MIN_WORD_COUNT}–{MAX_WORD_COUNT})
                                    </Label>
                                    <span className="text-xs text-muted-foreground">
                                        {wordCountInput || 0} words
                                    </span>
                                </div>

                                <div className="flex flex-col gap-3 min-[360px]:flex-row min-[360px]:items-center">
                                    <Slider
                                        aria-label="Word count slider"
                                        min={MIN_WORD_COUNT}
                                        max={MAX_WORD_COUNT}
                                        step={1}
                                        value={[sliderWords]}
                                        onValueChange={([val]) => {
                                            const next = String(val);
                                            setWordCountInput(next);
                                            runGeneration(currentSnapshot({ wordCountInput: next }));
                                        }}
                                        className="w-full min-w-0 flex-1"
                                    />
                                    <Input
                                        id="passphrase-words"
                                        type="number"
                                        min={MIN_WORD_COUNT}
                                        max={MAX_WORD_COUNT}
                                        step={1}
                                        value={wordCountInput}
                                        onChange={(e) => {
                                            const next = e.target.value;
                                            setWordCountInput(next);
                                            runGeneration(currentSnapshot({ wordCountInput: next }));
                                        }}
                                        className="w-full font-mono min-[360px]:w-20"
                                    />
                                </div>

                                <div className="flex flex-wrap gap-1.5">
                                    {QUICK_WORD_COUNTS.map((n) => (
                                        <Button
                                            key={n}
                                            type="button"
                                            size="sm"
                                            variant={wordCountInput === String(n) ? "secondary" : "outline"}
                                            className="h-7 px-2.5 text-xs"
                                            onClick={() => {
                                                const next = String(n);
                                                setWordCountInput(next);
                                                runGeneration(currentSnapshot({ wordCountInput: next }));
                                            }}
                                        >
                                            {n} words
                                        </Button>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="min-w-0 space-y-1.5">
                                    <Label htmlFor="passphrase-separator">Word Separator</Label>
                                    <Select
                                        value={separatorToKey(separator)}
                                        onValueChange={(val) => {
                                            const nextSep = keyToSeparator(val);
                                            setSeparator(nextSep);
                                            runGeneration(currentSnapshot({ separator: nextSep }));
                                        }}
                                    >
                                        <SelectTrigger id="passphrase-separator" aria-label="Word separator" className="w-full">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {SEPARATOR_OPTIONS.map((item) => (
                                                <SelectItem key={item.key} value={item.key}>
                                                    {item.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="min-w-0 space-y-1.5">
                                    <Label htmlFor="passphrase-case">Word Casing</Label>
                                    <Select
                                        value={caseMode}
                                        onValueChange={(val) => {
                                            const nextCase = val as PassphraseCaseMode;
                                            setCaseMode(nextCase);
                                            runGeneration(currentSnapshot({ caseMode: nextCase }));
                                        }}
                                    >
                                        <SelectTrigger id="passphrase-case" aria-label="Word casing" className="w-full">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {CASE_MODE_LABELS.map((item) => (
                                                <SelectItem key={item.value} value={item.value}>
                                                    {item.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                                <label
                                    htmlFor="passphrase-unique"
                                    className="flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs sm:text-sm"
                                >
                                    <span className="truncate font-medium">No repeated words</span>
                                    <Switch
                                        id="passphrase-unique"
                                        checked={uniqueWords}
                                        onCheckedChange={(checked) => {
                                            setUniqueWords(checked);
                                            runGeneration(currentSnapshot({ uniqueWords: checked }));
                                        }}
                                    />
                                </label>

                                <label
                                    htmlFor="passphrase-number"
                                    className="flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs sm:text-sm"
                                >
                                    <span className="truncate font-medium">Add 2-digit number</span>
                                    <Switch
                                        id="passphrase-number"
                                        checked={includeNumber}
                                        onCheckedChange={(checked) => {
                                            setIncludeNumber(checked);
                                            runGeneration(currentSnapshot({ includeNumber: checked }));
                                        }}
                                    />
                                </label>

                                <label
                                    htmlFor="passphrase-symbol"
                                    className="flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs sm:text-sm"
                                >
                                    <span className="truncate font-medium">Add symbol (!@#$...)</span>
                                    <Switch
                                        id="passphrase-symbol"
                                        checked={includeSymbol}
                                        onCheckedChange={(checked) => {
                                            setIncludeSymbol(checked);
                                            runGeneration(currentSnapshot({ includeSymbol: checked }));
                                        }}
                                    />
                                </label>
                            </div>

                            <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-end sm:justify-between">
                                <div className="min-w-0 space-y-1.5">
                                    <Label htmlFor="passphrase-count">
                                        Batch Quantity ({MIN_BATCH_COUNT}–{MAX_BATCH_COUNT})
                                    </Label>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Input
                                            id="passphrase-count"
                                            type="number"
                                            min={MIN_BATCH_COUNT}
                                            max={MAX_BATCH_COUNT}
                                            step={1}
                                            value={countInput}
                                            onChange={(e) => {
                                                const next = e.target.value;
                                                setCountInput(next);
                                                runGeneration(currentSnapshot({ countInput: next }));
                                            }}
                                            className="w-20 font-mono"
                                        />
                                        <div className="flex flex-wrap gap-1.5">
                                            {QUICK_BATCH_COUNTS.map((n) => (
                                                <Button
                                                    key={n}
                                                    type="button"
                                                    size="sm"
                                                    variant={countInput === String(n) ? "secondary" : "outline"}
                                                    className="h-8 px-2.5 text-xs"
                                                    onClick={() => {
                                                        const next = String(n);
                                                        setCountInput(next);
                                                        runGeneration(currentSnapshot({ countInput: next }));
                                                    }}
                                                >
                                                    {n}×
                                                </Button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <ShieldCheck className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
                                    <span>Browser CSPRNG (crypto.getRandomValues)</span>
                                </div>
                            </div>

                            {result && (
                                <div className="space-y-3 border-t pt-4">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="text-xs font-medium text-muted-foreground">
                                            {result.passphrases.length > 1
                                                ? `Generated ${result.passphrases.length} passphrases`
                                                : "Export passphrase"}
                                        </span>
                                        <div className="flex flex-wrap items-center gap-2">
                                            {result.passphrases.length > 1 && (
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="sm"
                                                    className="h-8 gap-1.5 text-xs"
                                                    onClick={() => void copyText(formatPassphrasesReport(result), "all")}
                                                >
                                                    {copiedId === "all" ? (
                                                        <Check className="size-3.5" aria-hidden />
                                                    ) : (
                                                        <Copy className="size-3.5" aria-hidden />
                                                    )}
                                                    {copiedId === "all" ? "Copied all" : "Copy all"}
                                                </Button>
                                            )}
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                className="h-8 gap-1.5 text-xs"
                                                onClick={() => handleDownload("txt")}
                                            >
                                                <Download className="size-3.5" aria-hidden />
                                                .txt
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                className="h-8 gap-1.5 text-xs"
                                                onClick={() => handleDownload("csv")}
                                            >
                                                <Download className="size-3.5" aria-hidden />
                                                .csv
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                className="h-8 gap-1.5 text-xs"
                                                onClick={() => handleDownload("json")}
                                            >
                                                <Download className="size-3.5" aria-hidden />
                                                .json
                                            </Button>
                                        </div>
                                    </div>

                                    {result.passphrases.length > 1 && (
                                        <div className="space-y-2">
                                            {result.passphrases.map((entry) => {
                                                const rowId = `phrase-row-${entry.index}`;
                                                return (
                                                    <div
                                                        key={entry.index}
                                                        className="flex flex-col gap-2 rounded-lg border bg-muted/30 px-3 py-2.5 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between"
                                                    >
                                                        <p className="min-w-0 flex-1 break-words font-mono text-xs leading-relaxed select-all sm:text-sm">
                                                            {revealed ? entry.value : maskPassphrase(entry.value)}
                                                        </p>
                                                        <Button
                                                            type="button"
                                                            size="sm"
                                                            variant="outline"
                                                            className="h-8 shrink-0 gap-1.5 text-xs"
                                                            aria-label={`Copy passphrase ${entry.index}`}
                                                            onClick={() => void copyText(entry.value, rowId)}
                                                        >
                                                            {copiedId === rowId ? (
                                                                <Check className="size-3.5" aria-hidden />
                                                            ) : (
                                                                <Copy className="size-3.5" aria-hidden />
                                                            )}
                                                            {copiedId === rowId ? "Copied" : "Copy"}
                                                        </Button>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <ToolColumnAd />
                    {help}
                </div>
                <ToolAdRail />
            </div>
        </div>
    );
}
