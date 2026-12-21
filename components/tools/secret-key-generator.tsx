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
import { downloadBytes } from "@/lib/download";
import {
    DEFAULT_BYTE_LENGTH,
    DEFAULT_ENV_KEY_NAME,
    DEFAULT_GROUP_SIZE,
    DEFAULT_KEY_COUNT,
    MAX_BYTE_LENGTH,
    MAX_GROUP_SIZE,
    MAX_KEY_COUNT,
    MIN_BYTE_LENGTH,
    MIN_GROUP_SIZE,
    MIN_KEY_COUNT,
    QUICK_BIT_STRENGTHS,
    SECRET_KEY_FORMAT_META,
    SECRET_KEY_FORMATS,
    SECRET_KEY_PRESETS,
    SECRET_KEY_SEPARATORS,
    formatSecretKeysJson,
    formatSecretKeysReport,
    generateSecretKeys,
    getPresetById,
    type SecretKeyFormat,
    type SecretKeyGenerationResult,
    type SecretKeyPresetId,
    type SecretKeySeparator,
} from "@/lib/secret-key-generator";

function maskSecret(value: string): string {
    if (value.length <= 12) return "*".repeat(value.length);
    return `${value.slice(0, 6)}${"*".repeat(Math.min(24, value.length - 10))}${value.slice(-4)}`;
}

export function SecretKeyGeneratorPage() {
    const [presetId, setPresetId] = useState<SecretKeyPresetId>("jwt-hs256");
    const [format, setFormat] = useState<SecretKeyFormat>("base64url");
    const [byteLengthInput, setByteLengthInput] = useState<string>(String(DEFAULT_BYTE_LENGTH));
    const [countInput, setCountInput] = useState<string>(String(DEFAULT_KEY_COUNT));
    const [prefix, setPrefix] = useState<string>("");
    const [separator, setSeparator] = useState<SecretKeySeparator>("none");
    const [groupSizeInput, setGroupSizeInput] = useState<string>(String(DEFAULT_GROUP_SIZE));
    const [envKeyName, setEnvKeyName] = useState<string>("JWT_SECRET");

    const [revealed, setRevealed] = useState<boolean>(true);
    const [result, setResult] = useState<SecretKeyGenerationResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const runGeneration = useCallback(
        (next: {
            format: SecretKeyFormat;
            byteLengthInput: string;
            countInput: string;
            prefix: string;
            separator: SecretKeySeparator;
            groupSizeInput: string;
            envKeyName: string;
        }) => {
            try {
                const parsedByteLength =
                    next.format === "uuid-v4"
                        ? 16
                        : Number(next.byteLengthInput.trim());
                if (
                    next.format !== "uuid-v4" &&
                    (!next.byteLengthInput.trim() || !Number.isInteger(parsedByteLength))
                ) {
                    throw new Error(
                        `Byte length must be a whole number between ${MIN_BYTE_LENGTH} and ${MAX_BYTE_LENGTH}.`,
                    );
                }

                const parsedCount = Number(next.countInput.trim());
                if (!next.countInput.trim() || !Number.isInteger(parsedCount)) {
                    throw new Error(
                        `Quantity must be a whole number between ${MIN_KEY_COUNT} and ${MAX_KEY_COUNT}.`,
                    );
                }

                const parsedGroupSize = Number(next.groupSizeInput.trim());
                if (!next.groupSizeInput.trim() || !Number.isInteger(parsedGroupSize)) {
                    throw new Error(
                        `Group size must be a whole number between ${MIN_GROUP_SIZE} and ${MAX_GROUP_SIZE}.`,
                    );
                }

                const nextResult = generateSecretKeys({
                    format: next.format,
                    byteLength: parsedByteLength,
                    count: parsedCount,
                    prefix: next.prefix,
                    separator: next.separator,
                    groupSize: parsedGroupSize,
                    envKeyName: next.envKeyName.trim() || DEFAULT_ENV_KEY_NAME,
                });
                setResult(nextResult);
                setError(null);
            } catch (err) {
                setResult(null);
                setError(err instanceof Error ? err.message : "Invalid secret key configuration.");
            }
        },
        [],
    );

    useEffect(() => {
        const id = window.setTimeout(() => {
            runGeneration({
                format,
                byteLengthInput,
                countInput,
                prefix,
                separator,
                groupSizeInput,
                envKeyName,
            });
        }, 0);
        return () => window.clearTimeout(id);
        // Generate initial key set once on client mount to avoid SSR hydration mismatch.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const applyPreset = (id: SecretKeyPresetId) => {
        const preset = getPresetById(id);
        const nextBytes = String(preset.byteLength);
        const nextGroup = String(preset.groupSize);
        setPresetId(id);
        setFormat(preset.format);
        setByteLengthInput(nextBytes);
        setPrefix(preset.prefix);
        setSeparator(preset.separator);
        setGroupSizeInput(nextGroup);
        setEnvKeyName(preset.envKeyName);
        runGeneration({
            format: preset.format,
            byteLengthInput: nextBytes,
            countInput,
            prefix: preset.prefix,
            separator: preset.separator,
            groupSizeInput: nextGroup,
            envKeyName: preset.envKeyName,
        });
    };

    const handleRegenerate = () => {
        runGeneration({
            format,
            byteLengthInput,
            countInput,
            prefix,
            separator,
            groupSizeInput,
            envKeyName,
        });
    };

    const copyText = async (text: string, id: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedId(id);
            window.setTimeout(() => {
                setCopiedId((current) => (current === id ? null : current));
            }, 1500);
        } catch {
            setError("Clipboard access was blocked. Select the key text and copy it manually.");
        }
    };

    const handleDownload = (kind: "txt" | "env" | "json") => {
        if (!result) return;
        const encoder = new TextEncoder();
        if (kind === "txt") {
            downloadBytes(
                encoder.encode(formatSecretKeysReport(result) + "\n"),
                "secret-keys.txt",
                "text/plain;charset=utf-8",
            );
            return;
        }
        if (kind === "env") {
            downloadBytes(
                encoder.encode(result.envSnippet + "\n"),
                ".env.secret",
                "text/plain;charset=utf-8",
            );
            return;
        }
        downloadBytes(
            encoder.encode(formatSecretKeysJson(result) + "\n"),
            "secret-keys.json",
            "application/json;charset=utf-8",
        );
    };

    const currentBitTarget =
        format === "uuid-v4"
            ? 128
            : Number.isInteger(Number(byteLengthInput))
            ? Number(byteLengthInput) * 8
            : null;

    const primaryKey = result?.keys[0] ?? null;

    return (
        <ToolFrame
            name="Secret Key Generator"
            description="Generate cryptographically random secret keys for JWTs, AES encryption, webhooks, sessions, and API tokens using Web Crypto. Keys never leave this tab."
        >
            <div className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="secret-preset">Preset</Label>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                        <Select
                            value={presetId}
                            onValueChange={(value) => applyPreset(value as SecretKeyPresetId)}
                        >
                            <SelectTrigger id="secret-preset" aria-label="Preset" className="w-full sm:w-80">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {SECRET_KEY_PRESETS.map((preset) => (
                                    <SelectItem key={preset.id} value={preset.id}>
                                        {preset.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <div className="flex flex-wrap gap-1.5">
                            {(["jwt-hs256", "aes-256", "webhook-secret", "api-key", "recovery-key"] as const).map(
                                (id) => {
                                    const preset = getPresetById(id);
                                    const active = presetId === id;
                                    return (
                                        <Button
                                            key={id}
                                            type="button"
                                            size="sm"
                                            variant={active ? "default" : "outline"}
                                            className="h-8 text-xs"
                                            onClick={() => applyPreset(id)}
                                        >
                                            {preset.label.split(" (")[0]}
                                        </Button>
                                    );
                                },
                            )}
                        </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        {getPresetById(presetId).description}
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="space-y-1.5">
                        <Label htmlFor="secret-format">Encoding Format</Label>
                        <Select
                            value={format}
                            onValueChange={(value) => {
                                const nextFormat = value as SecretKeyFormat;
                                const nextBytes =
                                    nextFormat === "uuid-v4"
                                        ? "16"
                                        : format === "uuid-v4"
                                        ? "32"
                                        : byteLengthInput;
                                setPresetId("custom");
                                setFormat(nextFormat);
                                setByteLengthInput(nextBytes);
                                runGeneration({
                                    format: nextFormat,
                                    byteLengthInput: nextBytes,
                                    countInput,
                                    prefix,
                                    separator,
                                    groupSizeInput,
                                    envKeyName,
                                });
                            }}
                        >
                            <SelectTrigger id="secret-format" aria-label="Encoding Format">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {SECRET_KEY_FORMATS.map((fmt) => (
                                    <SelectItem key={fmt} value={fmt}>
                                        {SECRET_KEY_FORMAT_META[fmt].label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="secret-bytes">
                            Byte Length ({MIN_BYTE_LENGTH}–{MAX_BYTE_LENGTH})
                        </Label>
                        <Input
                            id="secret-bytes"
                            type="number"
                            min={MIN_BYTE_LENGTH}
                            max={MAX_BYTE_LENGTH}
                            step={1}
                            disabled={format === "uuid-v4"}
                            value={format === "uuid-v4" ? "16" : byteLengthInput}
                            onChange={(e) => {
                                const nextBytes = e.target.value;
                                setPresetId("custom");
                                setByteLengthInput(nextBytes);
                                runGeneration({
                                    format,
                                    byteLengthInput: nextBytes,
                                    countInput,
                                    prefix,
                                    separator,
                                    groupSizeInput,
                                    envKeyName,
                                });
                            }}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="secret-count">
                            Quantity ({MIN_KEY_COUNT}–{MAX_KEY_COUNT})
                        </Label>
                        <Input
                            id="secret-count"
                            type="number"
                            min={MIN_KEY_COUNT}
                            max={MAX_KEY_COUNT}
                            step={1}
                            value={countInput}
                            onChange={(e) => {
                                const nextCount = e.target.value;
                                setCountInput(nextCount);
                                runGeneration({
                                    format,
                                    byteLengthInput,
                                    countInput: nextCount,
                                    prefix,
                                    separator,
                                    groupSizeInput,
                                    envKeyName,
                                });
                            }}
                        />
                    </div>
                </div>

                {format !== "uuid-v4" && (
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-medium text-muted-foreground">Bit strength:</span>
                        {QUICK_BIT_STRENGTHS.map((bits) => {
                            const bytes = bits / 8;
                            const active = byteLengthInput === String(bytes);
                            return (
                                <Button
                                    key={bits}
                                    type="button"
                                    size="sm"
                                    variant={active ? "secondary" : "outline"}
                                    className="h-7 px-2.5 text-xs"
                                    onClick={() => {
                                        const nextBytes = String(bytes);
                                        setPresetId("custom");
                                        setByteLengthInput(nextBytes);
                                        runGeneration({
                                            format,
                                            byteLengthInput: nextBytes,
                                            countInput,
                                            prefix,
                                            separator,
                                            groupSizeInput,
                                            envKeyName,
                                        });
                                    }}
                                >
                                    {bits}-bit ({bytes} B)
                                </Button>
                            );
                        })}
                    </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-1.5">
                        <Label htmlFor="secret-prefix">Prefix (optional)</Label>
                        <Input
                            id="secret-prefix"
                            value={prefix}
                            maxLength={32}
                            placeholder="e.g. sk_live_ or whsec_"
                            onChange={(e) => {
                                const nextPrefix = e.target.value;
                                setPresetId("custom");
                                setPrefix(nextPrefix);
                                runGeneration({
                                    format,
                                    byteLengthInput,
                                    countInput,
                                    prefix: nextPrefix,
                                    separator,
                                    groupSizeInput,
                                    envKeyName,
                                });
                            }}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="secret-separator">Grouping Separator</Label>
                        <Select
                            value={separator}
                            disabled={format === "uuid-v4"}
                            onValueChange={(value) => {
                                const nextSep = value as SecretKeySeparator;
                                setPresetId("custom");
                                setSeparator(nextSep);
                                runGeneration({
                                    format,
                                    byteLengthInput,
                                    countInput,
                                    prefix,
                                    separator: nextSep,
                                    groupSizeInput,
                                    envKeyName,
                                });
                            }}
                        >
                            <SelectTrigger id="secret-separator" aria-label="Grouping Separator">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {SECRET_KEY_SEPARATORS.map((sep) => (
                                    <SelectItem key={sep} value={sep}>
                                        {sep === "none" ? "None" : sep === "dash" ? "Hyphen (-)" : "Space ( )"}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="secret-group-size">Group Size (4–16)</Label>
                        <Input
                            id="secret-group-size"
                            type="number"
                            min={MIN_GROUP_SIZE}
                            max={MAX_GROUP_SIZE}
                            step={1}
                            disabled={format === "uuid-v4" || separator === "none"}
                            value={groupSizeInput}
                            onChange={(e) => {
                                const nextGroup = e.target.value;
                                setPresetId("custom");
                                setGroupSizeInput(nextGroup);
                                runGeneration({
                                    format,
                                    byteLengthInput,
                                    countInput,
                                    prefix,
                                    separator,
                                    groupSizeInput: nextGroup,
                                    envKeyName,
                                });
                            }}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="secret-env-name">.env Variable Name</Label>
                        <Input
                            id="secret-env-name"
                            value={envKeyName}
                            maxLength={64}
                            placeholder="SECRET_KEY"
                            onChange={(e) => {
                                const nextEnv = e.target.value;
                                setEnvKeyName(nextEnv);
                                runGeneration({
                                    format,
                                    byteLengthInput,
                                    countInput,
                                    prefix,
                                    separator,
                                    groupSizeInput,
                                    envKeyName: nextEnv,
                                });
                            }}
                        />
                    </div>
                </div>

                {error && (
                    <div
                        role="alert"
                        className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                    >
                        {error}
                    </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 border-y py-3">
                    <div className="flex flex-wrap items-center gap-2">
                        <Button type="button" onClick={handleRegenerate} className="gap-2">
                            <RefreshCw className="size-4" aria-hidden />
                            Generate New Key{Number(countInput) > 1 ? "s" : ""}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setRevealed((prev) => !prev)}
                            className="gap-2"
                        >
                            {revealed ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
                            {revealed ? "Mask" : "Reveal"}
                        </Button>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
                        <span>Generated via browser CSPRNG (crypto.getRandomValues)</span>
                    </div>
                </div>

                {result && (
                    <div className="space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <Badge variant="secondary" className="gap-1">
                                    <KeyRound className="size-3" aria-hidden />
                                    {SECRET_KEY_FORMAT_META[result.options.format].shortLabel}
                                </Badge>
                                <Badge variant="outline">
                                    {result.options.byteLength} bytes · {currentBitTarget ?? result.bitLength}-bit
                                </Badge>
                                <Badge variant="outline">Entropy: {result.entropyBits} bits</Badge>
                                <Badge variant="outline">{result.strength.label}</Badge>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                {result.keys.length > 1 && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="gap-1.5 text-xs"
                                        onClick={() => void copyText(formatSecretKeysReport(result), "all")}
                                    >
                                        {copiedId === "all" ? (
                                            <Check className="size-3.5" aria-hidden />
                                        ) : (
                                            <Copy className="size-3.5" aria-hidden />
                                        )}
                                        {copiedId === "all" ? "Copied all" : `Copy all (${result.keys.length})`}
                                    </Button>
                                )}
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="gap-1.5 text-xs"
                                    onClick={() => handleDownload("txt")}
                                >
                                    <Download className="size-3.5" aria-hidden />
                                    .txt
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="gap-1.5 text-xs"
                                    onClick={() => handleDownload("env")}
                                >
                                    <Download className="size-3.5" aria-hidden />
                                    .env
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="gap-1.5 text-xs"
                                    onClick={() => handleDownload("json")}
                                >
                                    <Download className="size-3.5" aria-hidden />
                                    .json
                                </Button>
                            </div>
                        </div>

                        <div className="space-y-2" aria-live="polite" aria-label="Generated secret keys">
                            {result.keys.map((item) => {
                                const displayValue = revealed ? item.value : maskSecret(item.value);
                                const rowCopyId = `key-${item.index}`;
                                return (
                                    <div
                                        key={item.index}
                                        className="flex items-center justify-between gap-3 rounded-lg border bg-muted/30 px-3.5 py-2.5"
                                    >
                                        <div className="min-w-0 flex-1 space-y-0.5">
                                            {result.keys.length > 1 && (
                                                <span className="text-[11px] font-medium text-muted-foreground">
                                                    Key #{item.index} · {item.charLength} chars
                                                </span>
                                            )}
                                            <p
                                                data-testid={`generated-key-${item.index}`}
                                                className="break-all font-mono text-sm leading-relaxed select-all"
                                            >
                                                {displayValue}
                                            </p>
                                        </div>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            className="shrink-0 gap-1.5 text-xs"
                                            aria-label={`Copy key ${item.index}`}
                                            onClick={() => void copyText(item.value, rowCopyId)}
                                        >
                                            {copiedId === rowCopyId ? (
                                                <Check className="size-3.5" aria-hidden />
                                            ) : (
                                                <Copy className="size-3.5" aria-hidden />
                                            )}
                                            {copiedId === rowCopyId ? "Copied" : "Copy"}
                                        </Button>
                                    </div>
                                );
                            })}
                        </div>

                        {result.keys.length === 1 && primaryKey?.alternates && (
                            <div className="space-y-2 rounded-xl border p-4">
                                <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                    Same Key in Other Encodings
                                </h2>
                                <div className="space-y-2">
                                    {(
                                        [
                                            ["Hex", primaryKey.alternates.hex, "alt-hex"],
                                            ["Base64", primaryKey.alternates.base64, "alt-b64"],
                                            ["Base64URL", primaryKey.alternates.base64url, "alt-b64url"],
                                            ["Base32", primaryKey.alternates.base32, "alt-b32"],
                                        ] as const
                                    ).map(([label, val, id]) => (
                                        <div
                                            key={id}
                                            className="flex items-center justify-between gap-3 rounded-md bg-muted/40 px-3 py-2"
                                        >
                                            <span className="w-20 shrink-0 text-xs font-medium text-muted-foreground">
                                                {label}
                                            </span>
                                            <code className="min-w-0 flex-1 truncate font-mono text-xs">
                                                {revealed ? val : maskSecret(val)}
                                            </code>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                className="h-7 shrink-0 gap-1 px-2 text-xs"
                                                onClick={() => void copyText(val, id)}
                                            >
                                                {copiedId === id ? (
                                                    <Check className="size-3" aria-hidden />
                                                ) : (
                                                    <Copy className="size-3" aria-hidden />
                                                )}
                                                {copiedId === id ? "Copied" : "Copy"}
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="space-y-2 rounded-xl border p-4">
                            <div className="flex items-center justify-between gap-2">
                                <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                    .env Ready Snippet
                                </h2>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="h-7 gap-1 px-2 text-xs"
                                    onClick={() => void copyText(result.envSnippet, "env-snippet")}
                                >
                                    {copiedId === "env-snippet" ? (
                                        <Check className="size-3.5" aria-hidden />
                                    ) : (
                                        <Copy className="size-3.5" aria-hidden />
                                    )}
                                    {copiedId === "env-snippet" ? "Copied" : "Copy .env"}
                                </Button>
                            </div>
                            <pre className="max-h-40 overflow-auto rounded-md bg-muted/40 p-3 font-mono text-xs">
                                {revealed
                                    ? result.envSnippet
                                    : result.keys
                                          .map((k, idx) =>
                                              result.keys.length === 1
                                                  ? `${result.options.envKeyName}=${maskSecret(k.value)}`
                                                  : `${result.options.envKeyName}_${idx + 1}=${maskSecret(k.value)}`,
                                          )
                                          .join("\n")}
                            </pre>
                        </div>
                    </div>
                )}
            </div>
        </ToolFrame>
    );
}
