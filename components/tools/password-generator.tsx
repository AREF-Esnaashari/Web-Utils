"use client";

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
    DEFAULT_PASSWORD_COUNT,
    DEFAULT_PASSWORD_LENGTH,
    DEFAULT_SYMBOLS,
    DEFAULT_WORD_COUNT,
    MAX_PASSWORD_COUNT,
    MAX_PASSWORD_LENGTH,
    MAX_WORD_COUNT,
    MIN_PASSWORD_COUNT,
    MIN_PASSWORD_LENGTH,
    MIN_WORD_COUNT,
    formatPasswordsCsv,
    formatPasswordsJson,
    formatPasswordsReport,
    generatePasswords,
    type PassphraseSeparator,
    type PasswordGenerationResult,
    type PasswordGeneratorMode,
} from "@/lib/password-generator";

const QUICK_LENGTHS = [8, 12, 16, 24, 32, 64] as const;
const QUICK_COUNTS = [1, 5, 10, 25] as const;

const SEPARATOR_LABELS: { value: string; raw: PassphraseSeparator; label: string }[] = [
    { value: "dash", raw: "-", label: "Hyphen (-)" },
    { value: "underscore", raw: "_", label: "Underscore (_)" },
    { value: "dot", raw: ".", label: "Period (.)" },
    { value: "space", raw: " ", label: "Space ( )" },
    { value: "none", raw: "", label: "None" },
];

function separatorToKey(sep: PassphraseSeparator): string {
    return SEPARATOR_LABELS.find((item) => item.raw === sep)?.value ?? "dash";
}

function keyToSeparator(key: string): PassphraseSeparator {
    return SEPARATOR_LABELS.find((item) => item.value === key)?.raw ?? "-";
}

function strengthBarClass(level: string): string {
    switch (level) {
        case "weak":
            return "bg-destructive";
        case "fair":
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

function maskPassword(value: string): string {
    return "•".repeat(Math.min(Math.max(value.length, 8), 28));
}

export function PasswordGeneratorPage() {
    const [mode, setMode] = useState<PasswordGeneratorMode>("random");
    const [lengthInput, setLengthInput] = useState(String(DEFAULT_PASSWORD_LENGTH));
    const [uppercase, setUppercase] = useState(true);
    const [lowercase, setLowercase] = useState(true);
    const [numbers, setNumbers] = useState(true);
    const [symbols, setSymbols] = useState(true);
    const [customSymbols, setCustomSymbols] = useState(DEFAULT_SYMBOLS);
    const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
    const [excludeCharacters, setExcludeCharacters] = useState("");
    const [requireEverySelectedSet, setRequireEverySelectedSet] = useState(true);

    const [wordCountInput, setWordCountInput] = useState(String(DEFAULT_WORD_COUNT));
    const [separator, setSeparator] = useState<PassphraseSeparator>("-");
    const [capitalize, setCapitalize] = useState(true);
    const [includeNumber, setIncludeNumber] = useState(false);

    const [countInput, setCountInput] = useState(String(DEFAULT_PASSWORD_COUNT));
    const [revealed, setRevealed] = useState(true);

    const [result, setResult] = useState<PasswordGenerationResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const runGeneration = useCallback(
        (cfg: {
            mode: PasswordGeneratorMode;
            lengthInput: string;
            uppercase: boolean;
            lowercase: boolean;
            numbers: boolean;
            symbols: boolean;
            customSymbols: string;
            excludeAmbiguous: boolean;
            excludeCharacters: string;
            requireEverySelectedSet: boolean;
            wordCountInput: string;
            separator: PassphraseSeparator;
            capitalize: boolean;
            includeNumber: boolean;
            countInput: string;
        }) => {
            try {
                const parsedLength = Number(cfg.lengthInput.trim());
                if (!cfg.lengthInput.trim() || !Number.isInteger(parsedLength)) {
                    throw new Error(
                        `Password length must be a whole number (${MIN_PASSWORD_LENGTH}–${MAX_PASSWORD_LENGTH}).`,
                    );
                }
                const parsedWordCount = Number(cfg.wordCountInput.trim());
                if (!cfg.wordCountInput.trim() || !Number.isInteger(parsedWordCount)) {
                    throw new Error(
                        `Word count must be a whole number (${MIN_WORD_COUNT}–${MAX_WORD_COUNT}).`,
                    );
                }
                const parsedCount = Number(cfg.countInput.trim());
                if (!cfg.countInput.trim() || !Number.isInteger(parsedCount)) {
                    throw new Error(
                        `Quantity must be a whole number (${MIN_PASSWORD_COUNT}–${MAX_PASSWORD_COUNT}).`,
                    );
                }

                const next = generatePasswords({
                    mode: cfg.mode,
                    length: parsedLength,
                    uppercase: cfg.uppercase,
                    lowercase: cfg.lowercase,
                    numbers: cfg.numbers,
                    symbols: cfg.symbols,
                    customSymbols: cfg.customSymbols,
                    excludeAmbiguous: cfg.excludeAmbiguous,
                    excludeCharacters: cfg.excludeCharacters,
                    requireEverySelectedSet: cfg.requireEverySelectedSet,
                    wordCount: parsedWordCount,
                    separator: cfg.separator,
                    capitalize: cfg.capitalize,
                    includeNumber: cfg.includeNumber,
                    count: parsedCount,
                });
                setResult(next);
                setError(null);
            } catch (err) {
                setResult(null);
                setError(err instanceof Error ? err.message : "Unable to generate password.");
            }
        },
        [],
    );

    useEffect(() => {
        const id = window.setTimeout(() => {
            runGeneration({
                mode,
                lengthInput,
                uppercase,
                lowercase,
                numbers,
                symbols,
                customSymbols,
                excludeAmbiguous,
                excludeCharacters,
                requireEverySelectedSet,
                wordCountInput,
                separator,
                capitalize,
                includeNumber,
                countInput,
            });
        }, 0);
        return () => window.clearTimeout(id);
        // Generate initial passwords once on client mount to prevent SSR hydration mismatch.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const currentSnapshot = (overrides: Partial<Parameters<typeof runGeneration>[0]> = {}) => ({
        mode,
        lengthInput,
        uppercase,
        lowercase,
        numbers,
        symbols,
        customSymbols,
        excludeAmbiguous,
        excludeCharacters,
        requireEverySelectedSet,
        wordCountInput,
        separator,
        capitalize,
        includeNumber,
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
            setError("Clipboard access was blocked. Select the password text and copy it manually.");
        }
    };

    const handleDownload = (kind: "txt" | "csv" | "json") => {
        if (!result) return;
        const encoder = new TextEncoder();
        if (kind === "txt") {
            downloadBytes(
                encoder.encode(formatPasswordsReport(result) + "\n"),
                "passwords.txt",
                "text/plain;charset=utf-8",
            );
            return;
        }
        if (kind === "csv") {
            downloadBytes(
                encoder.encode(formatPasswordsCsv(result) + "\n"),
                "passwords.csv",
                "text/csv;charset=utf-8",
            );
            return;
        }
        downloadBytes(
            encoder.encode(formatPasswordsJson(result) + "\n"),
            "passwords.json",
            "application/json;charset=utf-8",
        );
    };

    const primaryPassword = result?.passwords[0] ?? null;
    const sliderLength = Number.isInteger(Number(lengthInput))
        ? Math.min(MAX_PASSWORD_LENGTH, Math.max(MIN_PASSWORD_LENGTH, Number(lengthInput)))
        : DEFAULT_PASSWORD_LENGTH;
    const sliderWords = Number.isInteger(Number(wordCountInput))
        ? Math.min(MAX_WORD_COUNT, Math.max(MIN_WORD_COUNT, Number(wordCountInput)))
        : DEFAULT_WORD_COUNT;

    return (
        <ToolFrame
            name="Password Generator"
            description="Generate strong, unbiased random passwords and Diceware passphrases locally using Web Crypto (crypto.getRandomValues). Nothing is stored or uploaded."
        >
            <div className="w-full min-w-0 space-y-5 sm:space-y-6">
                <div
                    role="tablist"
                    aria-label="Password generation mode"
                    className="grid w-full min-w-0 grid-cols-1 gap-2 min-[380px]:grid-cols-2"
                >
                    <Button
                        type="button"
                        role="tab"
                        aria-selected={mode === "random"}
                        variant={mode === "random" ? "default" : "outline"}
                        className="h-9 w-full text-xs sm:text-sm"
                        onClick={() => {
                            setMode("random");
                            runGeneration(currentSnapshot({ mode: "random" }));
                        }}
                    >
                        Random Characters
                    </Button>
                    <Button
                        type="button"
                        role="tab"
                        aria-selected={mode === "passphrase"}
                        variant={mode === "passphrase" ? "default" : "outline"}
                        className="h-9 w-full text-xs sm:text-sm"
                        onClick={() => {
                            setMode("passphrase");
                            runGeneration(currentSnapshot({ mode: "passphrase" }));
                        }}
                    >
                        Memorable Passphrase
                    </Button>
                </div>

                {result && primaryPassword && (
                    <div className="w-full min-w-0 space-y-3 rounded-xl border bg-muted/30 p-3.5 sm:p-4">
                        <div className="flex flex-col gap-3">
                            <p
                                data-testid="primary-password-output"
                                aria-live="polite"
                                className="min-w-0 break-all rounded-lg border bg-background px-3 py-2.5 font-mono text-sm leading-relaxed select-all min-[400px]:text-base sm:text-lg"
                            >
                                {revealed ? primaryPassword.value : maskPassword(primaryPassword.value)}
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
                                    onClick={() => void copyText(primaryPassword.value, "primary")}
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
                                    aria-label={revealed ? "Mask password" : "Reveal password"}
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
                        </div>

                        <div className="space-y-2 pt-1">
                            <div
                                className="h-2 w-full overflow-hidden rounded-full bg-muted"
                                role="progressbar"
                                aria-label="Password strength"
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
                                    Crack est: {result.strength.crackTimeLabel}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                    Pool: {result.poolSize} {mode === "passphrase" ? "words" : "chars"}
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

                {mode === "random" ? (
                    <div className="w-full min-w-0 space-y-4">
                        <div className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <Label htmlFor="pwd-length">
                                    Length ({MIN_PASSWORD_LENGTH}–{MAX_PASSWORD_LENGTH})
                                </Label>
                                <span className="text-xs text-muted-foreground">
                                    {lengthInput || 0} characters
                                </span>
                            </div>
                            <div className="flex flex-col gap-3 min-[360px]:flex-row min-[360px]:items-center">
                                <Slider
                                    aria-label="Password length slider"
                                    min={MIN_PASSWORD_LENGTH}
                                    max={MAX_PASSWORD_LENGTH}
                                    step={1}
                                    value={[sliderLength]}
                                    onValueChange={([val]) => {
                                        const nextLen = String(val);
                                        setLengthInput(nextLen);
                                        runGeneration(currentSnapshot({ lengthInput: nextLen }));
                                    }}
                                    className="w-full min-w-0 flex-1"
                                />
                                <Input
                                    id="pwd-length"
                                    type="number"
                                    min={MIN_PASSWORD_LENGTH}
                                    max={MAX_PASSWORD_LENGTH}
                                    step={1}
                                    value={lengthInput}
                                    onChange={(e) => {
                                        const nextLen = e.target.value;
                                        setLengthInput(nextLen);
                                        runGeneration(currentSnapshot({ lengthInput: nextLen }));
                                    }}
                                    className="w-full font-mono min-[360px]:w-20"
                                />
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {QUICK_LENGTHS.map((presetLen) => (
                                    <Button
                                        key={presetLen}
                                        type="button"
                                        size="sm"
                                        variant={lengthInput === String(presetLen) ? "secondary" : "outline"}
                                        className="h-7 px-2.5 text-xs"
                                        onClick={() => {
                                            const nextLen = String(presetLen);
                                            setLengthInput(nextLen);
                                            runGeneration(currentSnapshot({ lengthInput: nextLen }));
                                        }}
                                    >
                                        {presetLen} chars
                                    </Button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
                            {(
                                [
                                    {
                                        id: "pwd-upper",
                                        label: "Uppercase (A–Z)",
                                        checked: uppercase,
                                        onChange: (checked: boolean) => {
                                            setUppercase(checked);
                                            runGeneration(currentSnapshot({ uppercase: checked }));
                                        },
                                    },
                                    {
                                        id: "pwd-lower",
                                        label: "Lowercase (a–z)",
                                        checked: lowercase,
                                        onChange: (checked: boolean) => {
                                            setLowercase(checked);
                                            runGeneration(currentSnapshot({ lowercase: checked }));
                                        },
                                    },
                                    {
                                        id: "pwd-numbers",
                                        label: "Numbers (0–9)",
                                        checked: numbers,
                                        onChange: (checked: boolean) => {
                                            setNumbers(checked);
                                            runGeneration(currentSnapshot({ numbers: checked }));
                                        },
                                    },
                                    {
                                        id: "pwd-symbols",
                                        label: "Symbols (!@#$...)",
                                        checked: symbols,
                                        onChange: (checked: boolean) => {
                                            setSymbols(checked);
                                            runGeneration(currentSnapshot({ symbols: checked }));
                                        },
                                    },
                                ] as const
                            ).map((item) => (
                                <label
                                    key={item.id}
                                    htmlFor={item.id}
                                    className="flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs sm:text-sm"
                                >
                                    <span className="truncate font-medium">{item.label}</span>
                                    <Switch
                                        id={item.id}
                                        checked={item.checked}
                                        onCheckedChange={item.onChange}
                                    />
                                </label>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2">
                            <label
                                htmlFor="pwd-no-ambiguous"
                                className="flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-lg border bg-muted/20 px-3 py-2.5 text-xs sm:text-sm"
                            >
                                <span className="truncate">Exclude ambiguous (0/O/1/l/I)</span>
                                <Switch
                                    id="pwd-no-ambiguous"
                                    checked={excludeAmbiguous}
                                    onCheckedChange={(checked) => {
                                        setExcludeAmbiguous(checked);
                                        runGeneration(currentSnapshot({ excludeAmbiguous: checked }));
                                    }}
                                />
                            </label>
                            <label
                                htmlFor="pwd-require-all"
                                className="flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-lg border bg-muted/20 px-3 py-2.5 text-xs sm:text-sm"
                            >
                                <span className="truncate">Require every selected set</span>
                                <Switch
                                    id="pwd-require-all"
                                    checked={requireEverySelectedSet}
                                    onCheckedChange={(checked) => {
                                        setRequireEverySelectedSet(checked);
                                        runGeneration(currentSnapshot({ requireEverySelectedSet: checked }));
                                    }}
                                />
                            </label>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="min-w-0 space-y-1.5">
                                <Label htmlFor="pwd-exclude">Exclude Specific Characters</Label>
                                <Input
                                    id="pwd-exclude"
                                    value={excludeCharacters}
                                    maxLength={64}
                                    placeholder="e.g. {}[]/`"
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setExcludeCharacters(val);
                                        runGeneration(currentSnapshot({ excludeCharacters: val }));
                                    }}
                                    className="font-mono text-xs sm:text-sm"
                                />
                            </div>
                            <div className="min-w-0 space-y-1.5">
                                <Label htmlFor="pwd-custom-symbols">Allowed Symbols</Label>
                                <Input
                                    id="pwd-custom-symbols"
                                    disabled={!symbols}
                                    value={customSymbols}
                                    maxLength={64}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setCustomSymbols(val);
                                        runGeneration(currentSnapshot({ customSymbols: val }));
                                    }}
                                    className="font-mono text-xs sm:text-sm"
                                />
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="w-full min-w-0 space-y-4">
                        <div className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <Label htmlFor="phrase-words">
                                    Words ({MIN_WORD_COUNT}–{MAX_WORD_COUNT})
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
                                        const nextWords = String(val);
                                        setWordCountInput(nextWords);
                                        runGeneration(currentSnapshot({ wordCountInput: nextWords }));
                                    }}
                                    className="w-full min-w-0 flex-1"
                                />
                                <Input
                                    id="phrase-words"
                                    type="number"
                                    min={MIN_WORD_COUNT}
                                    max={MAX_WORD_COUNT}
                                    step={1}
                                    value={wordCountInput}
                                    onChange={(e) => {
                                        const nextWords = e.target.value;
                                        setWordCountInput(nextWords);
                                        runGeneration(currentSnapshot({ wordCountInput: nextWords }));
                                    }}
                                    className="w-full font-mono min-[360px]:w-20"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <div className="min-w-0 space-y-1.5">
                                <Label htmlFor="phrase-sep">Word Separator</Label>
                                <Select
                                    value={separatorToKey(separator)}
                                    onValueChange={(val) => {
                                        const nextSep = keyToSeparator(val);
                                        setSeparator(nextSep);
                                        runGeneration(currentSnapshot({ separator: nextSep }));
                                    }}
                                >
                                    <SelectTrigger id="phrase-sep" aria-label="Word separator" className="w-full">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {SEPARATOR_LABELS.map((item) => (
                                            <SelectItem key={item.value} value={item.value}>
                                                {item.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <label
                                htmlFor="phrase-cap"
                                className="flex min-w-0 cursor-pointer items-center justify-between gap-2 self-end rounded-lg border px-3 py-2.5 text-xs sm:text-sm"
                            >
                                <span className="truncate">Capitalize words</span>
                                <Switch
                                    id="phrase-cap"
                                    checked={capitalize}
                                    onCheckedChange={(checked) => {
                                        setCapitalize(checked);
                                        runGeneration(currentSnapshot({ capitalize: checked }));
                                    }}
                                />
                            </label>

                            <label
                                htmlFor="phrase-num"
                                className="flex min-w-0 cursor-pointer items-center justify-between gap-2 self-end rounded-lg border px-3 py-2.5 text-xs sm:text-sm"
                            >
                                <span className="truncate">Include 2-digit number</span>
                                <Switch
                                    id="phrase-num"
                                    checked={includeNumber}
                                    onCheckedChange={(checked) => {
                                        setIncludeNumber(checked);
                                        runGeneration(currentSnapshot({ includeNumber: checked }));
                                    }}
                                />
                            </label>
                        </div>
                    </div>
                )}

                <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="min-w-0 space-y-1.5">
                        <Label htmlFor="pwd-count">
                            Batch Quantity ({MIN_PASSWORD_COUNT}–{MAX_PASSWORD_COUNT})
                        </Label>
                        <div className="flex flex-wrap items-center gap-2">
                            <Input
                                id="pwd-count"
                                type="number"
                                min={MIN_PASSWORD_COUNT}
                                max={MAX_PASSWORD_COUNT}
                                step={1}
                                value={countInput}
                                onChange={(e) => {
                                    const nextCount = e.target.value;
                                    setCountInput(nextCount);
                                    runGeneration(currentSnapshot({ countInput: nextCount }));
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
                                            const nextCount = String(n);
                                            setCountInput(nextCount);
                                            runGeneration(currentSnapshot({ countInput: nextCount }));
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
                                {result.passwords.length > 1
                                    ? `Generated ${result.passwords.length} passwords`
                                    : "Export password"}
                            </span>
                            <div className="flex flex-wrap items-center gap-2">
                                {result.passwords.length > 1 && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="h-8 gap-1.5 text-xs"
                                        onClick={() => void copyText(formatPasswordsReport(result), "all")}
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

                        {result.passwords.length > 1 && (
                            <div className="space-y-2">
                                {result.passwords.map((entry) => {
                                    const rowId = `pwd-row-${entry.index}`;
                                    return (
                                        <div
                                            key={entry.index}
                                            className="flex flex-col gap-2 rounded-lg border bg-muted/30 px-3 py-2.5 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between"
                                        >
                                            <p className="min-w-0 flex-1 break-all font-mono text-xs leading-relaxed select-all sm:text-sm">
                                                {revealed ? entry.value : maskPassword(entry.value)}
                                            </p>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                className="h-8 shrink-0 gap-1.5 text-xs"
                                                aria-label={`Copy password ${entry.index}`}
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
        </ToolFrame>
    );
}
