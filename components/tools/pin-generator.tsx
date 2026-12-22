"use client";

import { useCallback, useEffect, useState } from "react";
import {
    Check,
    Copy,
    Download,
    Eye,
    EyeOff,
    Hash,
    RefreshCw,
    ShieldCheck,
} from "lucide-react";
import { ToolFrame } from "@/components/tool-kit/frame";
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
    DEFAULT_PIN_COUNT,
    DEFAULT_PIN_LENGTH,
    MAX_PIN_COUNT,
    MAX_PIN_LENGTH,
    MIN_PIN_COUNT,
    MIN_PIN_LENGTH,
    PIN_MODES,
    PIN_MODE_LABELS,
    PIN_PRESETS,
    formatPinsCsv,
    formatPinsJson,
    formatPinsReport,
    generatePins,
    type PinGenerationResult,
    type PinGroupSize,
    type PinMode,
    type PinPreset,
    type PinSeparator,
} from "@/lib/pin-generator";

const TOOL_NAME = "Pin Generator";
const TOOL_DESCRIPTION =
    "Generate cryptographically random numeric, hex, and alphanumeric PIN codes in your browser using Web Crypto (crypto.getRandomValues). Customize length, grouping, uniqueness, and weak-pattern filtering without uploading anything.";

const QUICK_LENGTHS = [4, 6, 8, 10, 12] as const;
const QUICK_COUNTS = [1, 5, 10, 25] as const;

const GROUP_OPTIONS: { value: string; groupSize: PinGroupSize; label: string }[] = [
    { value: "0", groupSize: 0, label: "No grouping" },
    { value: "2", groupSize: 2, label: "Every 2 characters" },
    { value: "3", groupSize: 3, label: "Every 3 characters" },
    { value: "4", groupSize: 4, label: "Every 4 characters" },
];

const SEPARATOR_OPTIONS: { value: PinSeparator; label: string }[] = [
    { value: "dash", label: "Hyphen (-)" },
    { value: "space", label: "Space ( )" },
    { value: "none", label: "None" },
];

function strengthBarClass(level: string): string {
    switch (level) {
        case "short":
            return "bg-amber-500";
        case "moderate":
            return "bg-sky-500";
        case "strong":
            return "bg-emerald-500";
        case "very-strong":
            return "bg-emerald-600 dark:bg-emerald-400";
        default:
            return "bg-primary";
    }
}

function maskPin(value: string): string {
    return value.replace(/[0-9A-Z]/g, "•");
}

interface PinConfigState {
    mode: PinMode;
    lengthInput: string;
    groupSize: PinGroupSize;
    separator: PinSeparator;
    uniqueCharacters: boolean;
    avoidSequential: boolean;
    excludeAmbiguous: boolean;
    countInput: string;
}

export function PinGeneratorPage() {
    const [activePresetId, setActivePresetId] = useState<string>("passcode-6");
    const [mode, setMode] = useState<PinMode>("numeric");
    const [lengthInput, setLengthInput] = useState(String(DEFAULT_PIN_LENGTH));
    const [groupSize, setGroupSize] = useState<PinGroupSize>(0);
    const [separator, setSeparator] = useState<PinSeparator>("none");
    const [uniqueCharacters, setUniqueCharacters] = useState(false);
    const [avoidSequential, setAvoidSequential] = useState(true);
    const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
    const [countInput, setCountInput] = useState(String(DEFAULT_PIN_COUNT));

    const [revealed, setRevealed] = useState(true);
    const [result, setResult] = useState<PinGenerationResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const runGeneration = useCallback((cfg: PinConfigState) => {
        try {
            const parsedLength = Number(cfg.lengthInput.trim());
            if (!cfg.lengthInput.trim() || !Number.isInteger(parsedLength)) {
                throw new Error(
                    `PIN length must be a whole number (${MIN_PIN_LENGTH}–${MAX_PIN_LENGTH}).`,
                );
            }
            const parsedCount = Number(cfg.countInput.trim());
            if (!cfg.countInput.trim() || !Number.isInteger(parsedCount)) {
                throw new Error(
                    `Batch quantity must be a whole number (${MIN_PIN_COUNT}–${MAX_PIN_COUNT}).`,
                );
            }

            const next = generatePins({
                mode: cfg.mode,
                length: parsedLength,
                count: parsedCount,
                groupSize: cfg.groupSize,
                separator: cfg.groupSize === 0 ? "none" : cfg.separator,
                uniqueCharacters: cfg.uniqueCharacters,
                avoidSequential: cfg.avoidSequential,
                excludeAmbiguous: cfg.excludeAmbiguous,
            });
            setResult(next);
            setError(null);
        } catch (err) {
            setResult(null);
            setError(err instanceof Error ? err.message : "Could not generate PIN.");
        }
    }, []);

    useEffect(() => {
        const id = window.setTimeout(() => {
            runGeneration({
                mode,
                lengthInput,
                groupSize,
                separator,
                uniqueCharacters,
                avoidSequential,
                excludeAmbiguous,
                countInput,
            });
        }, 0);
        return () => window.clearTimeout(id);
        // Generate initial PINs once on client mount to avoid SSR hydration mismatch.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const currentSnapshot = (overrides: Partial<PinConfigState> = {}): PinConfigState => ({
        mode,
        lengthInput,
        groupSize,
        separator,
        uniqueCharacters,
        avoidSequential,
        excludeAmbiguous,
        countInput,
        ...overrides,
    });

    const applyPreset = (preset: PinPreset) => {
        const nextLength = String(preset.length);
        setActivePresetId(preset.id);
        setMode(preset.mode);
        setLengthInput(nextLength);
        setGroupSize(preset.groupSize);
        setSeparator(preset.separator);
        setExcludeAmbiguous(preset.excludeAmbiguous);
        setUniqueCharacters(preset.uniqueCharacters);
        setAvoidSequential(preset.avoidSequential);
        runGeneration(
            currentSnapshot({
                mode: preset.mode,
                lengthInput: nextLength,
                groupSize: preset.groupSize,
                separator: preset.separator,
                excludeAmbiguous: preset.excludeAmbiguous,
                uniqueCharacters: preset.uniqueCharacters,
                avoidSequential: preset.avoidSequential,
            }),
        );
    };

    const copyText = async (value: string, id: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopiedId(id);
            window.setTimeout(() => {
                setCopiedId((current) => (current === id ? null : current));
            }, 1500);
        } catch {
            setError("Clipboard access was blocked. Select the PIN and copy it manually.");
        }
    };

    const handleDownload = (kind: "txt" | "csv" | "json") => {
        if (!result) return;
        const encoder = new TextEncoder();
        if (kind === "txt") {
            downloadBytes(
                encoder.encode(formatPinsReport(result) + "\n"),
                "pins.txt",
                "text/plain;charset=utf-8",
            );
            return;
        }
        if (kind === "csv") {
            downloadBytes(
                encoder.encode(formatPinsCsv(result) + "\n"),
                "pins.csv",
                "text/csv;charset=utf-8",
            );
            return;
        }
        downloadBytes(
            encoder.encode(formatPinsJson(result) + "\n"),
            "pins.json",
            "application/json;charset=utf-8",
        );
    };

    const primaryPin = result?.pins[0] ?? null;
    const sliderLength = Number.isInteger(Number(lengthInput))
        ? Math.min(MAX_PIN_LENGTH, Math.max(MIN_PIN_LENGTH, Number(lengthInput)))
        : DEFAULT_PIN_LENGTH;

    return (
        <ToolFrame name={TOOL_NAME} description={TOOL_DESCRIPTION}>
            <div className="w-full min-w-0 space-y-5 sm:space-y-6">
                {result && primaryPin && (
                    <div className="w-full min-w-0 space-y-3 rounded-xl border bg-muted/30 p-3.5 sm:p-4">
                        <p
                            data-testid="primary-pin-output"
                            aria-live="polite"
                            className="min-w-0 break-all rounded-lg border bg-background px-3 py-3 text-center font-mono text-xl font-semibold tracking-widest select-all min-[400px]:text-2xl sm:text-3xl"
                        >
                            {revealed ? primaryPin.formatted : maskPin(primaryPin.formatted)}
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
                                onClick={() => void copyText(primaryPin.formatted, "primary")}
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
                                aria-label={revealed ? "Mask PIN" : "Reveal PIN"}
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
                                aria-label="PIN strength"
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
                                    <Hash className="size-3" aria-hidden />
                                    {result.strength.label}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                    {result.entropyBits} bits entropy
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                    {result.strength.combinationsLabel} combinations
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                    {result.poolSize}-symbol pool
                                </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{result.strength.guidance}</p>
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
                    <Label className="text-xs font-medium text-muted-foreground">Presets</Label>
                    <div className="flex flex-wrap gap-1.5">
                        {PIN_PRESETS.map((preset) => (
                            <Button
                                key={preset.id}
                                type="button"
                                size="sm"
                                variant={activePresetId === preset.id ? "secondary" : "outline"}
                                className="h-8 px-2.5 text-xs"
                                onClick={() => applyPreset(preset)}
                            >
                                {preset.label}
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <Label htmlFor="pin-length">
                            PIN Length ({MIN_PIN_LENGTH}–{MAX_PIN_LENGTH})
                        </Label>
                        <span className="text-xs text-muted-foreground">
                            {lengthInput || 0} characters
                        </span>
                    </div>

                    <div className="flex flex-col gap-3 min-[360px]:flex-row min-[360px]:items-center">
                        <Slider
                            aria-label="PIN length slider"
                            min={MIN_PIN_LENGTH}
                            max={MAX_PIN_LENGTH}
                            step={1}
                            value={[sliderLength]}
                            onValueChange={([val]) => {
                                const next = String(val);
                                setActivePresetId("");
                                setLengthInput(next);
                                runGeneration(currentSnapshot({ lengthInput: next }));
                            }}
                            className="w-full min-w-0 flex-1"
                        />
                        <Input
                            id="pin-length"
                            type="number"
                            min={MIN_PIN_LENGTH}
                            max={MAX_PIN_LENGTH}
                            step={1}
                            value={lengthInput}
                            onChange={(e) => {
                                const next = e.target.value;
                                setActivePresetId("");
                                setLengthInput(next);
                                runGeneration(currentSnapshot({ lengthInput: next }));
                            }}
                            className="w-full font-mono min-[360px]:w-20"
                        />
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                        {QUICK_LENGTHS.map((n) => (
                            <Button
                                key={n}
                                type="button"
                                size="sm"
                                variant={lengthInput === String(n) ? "secondary" : "outline"}
                                className="h-7 px-2.5 text-xs"
                                onClick={() => {
                                    const next = String(n);
                                    setActivePresetId("");
                                    setLengthInput(next);
                                    runGeneration(currentSnapshot({ lengthInput: next }));
                                }}
                            >
                                {n} digits
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="min-w-0 space-y-1.5">
                        <Label htmlFor="pin-mode">Character Mode</Label>
                        <Select
                            value={mode}
                            onValueChange={(val) => {
                                const nextMode = val as PinMode;
                                setActivePresetId("");
                                setMode(nextMode);
                                runGeneration(currentSnapshot({ mode: nextMode }));
                            }}
                        >
                            <SelectTrigger id="pin-mode" aria-label="Character mode" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {PIN_MODES.map((m) => (
                                    <SelectItem key={m} value={m}>
                                        {PIN_MODE_LABELS[m]}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="min-w-0 space-y-1.5">
                        <Label htmlFor="pin-grouping">Digit Grouping</Label>
                        <Select
                            value={String(groupSize)}
                            onValueChange={(val) => {
                                const nextGroup = Number(val) as PinGroupSize;
                                const nextSep: PinSeparator =
                                    nextGroup === 0
                                        ? "none"
                                        : separator === "none"
                                          ? "dash"
                                          : separator;
                                setActivePresetId("");
                                setGroupSize(nextGroup);
                                setSeparator(nextSep);
                                runGeneration(
                                    currentSnapshot({ groupSize: nextGroup, separator: nextSep }),
                                );
                            }}
                        >
                            <SelectTrigger id="pin-grouping" aria-label="Digit grouping" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {GROUP_OPTIONS.map((item) => (
                                    <SelectItem key={item.value} value={item.value}>
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="min-w-0 space-y-1.5">
                        <Label htmlFor="pin-separator">Group Separator</Label>
                        <Select
                            value={separator}
                            disabled={groupSize === 0}
                            onValueChange={(val) => {
                                const nextSep = val as PinSeparator;
                                setActivePresetId("");
                                setSeparator(nextSep);
                                runGeneration(currentSnapshot({ separator: nextSep }));
                            }}
                        >
                            <SelectTrigger id="pin-separator" aria-label="Group separator" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {SEPARATOR_OPTIONS.map((item) => (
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
                        htmlFor="pin-avoid-sequential"
                        className="flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs sm:text-sm"
                    >
                        <span className="truncate font-medium">Avoid 123 / 1111 patterns</span>
                        <Switch
                            id="pin-avoid-sequential"
                            checked={avoidSequential}
                            onCheckedChange={(checked) => {
                                setActivePresetId("");
                                setAvoidSequential(checked);
                                runGeneration(currentSnapshot({ avoidSequential: checked }));
                            }}
                        />
                    </label>

                    <label
                        htmlFor="pin-unique"
                        className="flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs sm:text-sm"
                    >
                        <span className="truncate font-medium">No repeating characters</span>
                        <Switch
                            id="pin-unique"
                            checked={uniqueCharacters}
                            onCheckedChange={(checked) => {
                                setActivePresetId("");
                                setUniqueCharacters(checked);
                                runGeneration(currentSnapshot({ uniqueCharacters: checked }));
                            }}
                        />
                    </label>

                    <label
                        htmlFor="pin-ambiguous"
                        className={`flex min-w-0 items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs sm:text-sm ${
                            mode === "alphanumeric"
                                ? "cursor-pointer"
                                : "cursor-not-allowed opacity-60"
                        }`}
                    >
                        <span className="truncate font-medium">Exclude 0 / O / 1 / I</span>
                        <Switch
                            id="pin-ambiguous"
                            disabled={mode !== "alphanumeric"}
                            checked={excludeAmbiguous}
                            onCheckedChange={(checked) => {
                                setActivePresetId("");
                                setExcludeAmbiguous(checked);
                                runGeneration(currentSnapshot({ excludeAmbiguous: checked }));
                            }}
                        />
                    </label>
                </div>

                <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="min-w-0 space-y-1.5">
                        <Label htmlFor="pin-count">
                            Batch Quantity ({MIN_PIN_COUNT}–{MAX_PIN_COUNT})
                        </Label>
                        <div className="flex flex-wrap items-center gap-2">
                            <Input
                                id="pin-count"
                                type="number"
                                min={MIN_PIN_COUNT}
                                max={MAX_PIN_COUNT}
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
                                {QUICK_COUNTS.map((n) => (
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
                        <ShieldCheck
                            className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                            aria-hidden
                        />
                        <span>Browser CSPRNG (crypto.getRandomValues)</span>
                    </div>
                </div>

                {result && (
                    <div className="space-y-3 border-t pt-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-medium text-muted-foreground">
                                {result.pins.length > 1
                                    ? `Generated ${result.pins.length} PINs`
                                    : "Export PIN"}
                            </span>
                            <div className="flex flex-wrap items-center gap-2">
                                {result.pins.length > 1 && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="h-8 gap-1.5 text-xs"
                                        onClick={() => void copyText(formatPinsReport(result), "all")}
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

                        {result.pins.length > 1 && (
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                {result.pins.map((entry) => {
                                    const rowId = `pin-row-${entry.index}`;
                                    return (
                                        <div
                                            key={entry.index}
                                            className="flex items-center justify-between gap-2 rounded-lg border bg-muted/30 px-3 py-2"
                                        >
                                            <span className="min-w-0 flex-1 break-all font-mono text-sm font-medium select-all">
                                                {revealed ? entry.formatted : maskPin(entry.formatted)}
                                            </span>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                className="h-7 shrink-0 gap-1 px-2 text-xs"
                                                aria-label={`Copy PIN ${entry.index}`}
                                                onClick={() => void copyText(entry.formatted, rowId)}
                                            >
                                                {copiedId === rowId ? (
                                                    <Check className="size-3" aria-hidden />
                                                ) : (
                                                    <Copy className="size-3" aria-hidden />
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
        </ToolFrame>
    );
}
