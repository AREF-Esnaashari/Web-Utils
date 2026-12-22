"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
    AlertCircle,
    Check,
    Copy,
    Download,
    Eye,
    EyeOff,
    FileCheck2,
    FileUp,
    LockOpen,
    RotateCcw,
    ShieldCheck,
    Unlock,
} from "lucide-react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { downloadBytes } from "@/lib/download";
import {
    MAX_ENCRYPT_FILE_BYTES,
    MIN_PASSPHRASE_LENGTH,
    decryptAnyFileBytes,
    extractUtf8TextPreview,
    inspectEncryptedEnvelope,
    resolveRecoveredFileName,
    type DecryptFileResult,
    type EncryptedEnvelopeInspection,
    type EncryptedFormatKind,
} from "@/lib/file-encryption";
import { formatBytes } from "@/lib/files";

const TOOL_NAME = "Decrypt File";
const TOOL_DESCRIPTION =
    "Decrypt AES-256-GCM files (.enc WUEF or WU1 encrypted text files) locally in your browser using PBKDF2-HMAC-SHA-256 key derivation. Verify integrity and recover original filenames with zero uploads.";

interface DecryptedOutputState extends DecryptFileResult {
    formatKind: EncryptedFormatKind;
    resolvedFileName: string;
    textPreview: { text: string; truncated: boolean } | null;
    imagePreviewUrl: string | null;
}

export function DecryptFilePage() {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [inspection, setInspection] = useState<EncryptedEnvelopeInspection | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const [passphrase, setPassphrase] = useState("");
    const [revealedPass, setRevealedPass] = useState(false);
    const [outputNameOverride, setOutputNameOverride] = useState("");
    const [autoDownload, setAutoDownload] = useState(true);
    const [showPreview, setShowPreview] = useState(false);

    const [isDecrypting, setIsDecrypting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<DecryptedOutputState | null>(null);
    const [copiedKey, setCopiedKey] = useState<string | null>(null);

    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const requestIdRef = useRef(0);
    const imageUrlRef = useRef<string | null>(null);

    const revokePreviewUrl = useCallback(() => {
        if (imageUrlRef.current) {
            URL.revokeObjectURL(imageUrlRef.current);
            imageUrlRef.current = null;
        }
    }, []);

    useEffect(() => {
        return () => {
            requestIdRef.current += 1;
            revokePreviewUrl();
        };
    }, [revokePreviewUrl]);

    const handlePickFile = async (file: File) => {
        requestIdRef.current += 1;
        revokePreviewUrl();
        setError(null);
        setResult(null);
        setShowPreview(false);
        setInspection(null);

        if (file.size === 0) {
            setSelectedFile(null);
            setError("The selected file is empty (0 bytes). Choose an encrypted file to decrypt.");
            return;
        }
        if (file.size > MAX_ENCRYPT_FILE_BYTES) {
            setSelectedFile(null);
            setError(`File is too large (${formatBytes(file.size)}). Maximum supported size is 100 MB.`);
            return;
        }

        setSelectedFile(file);
        try {
            const bytes = new Uint8Array(await file.arrayBuffer());
            const info = inspectEncryptedEnvelope(bytes, file.name);
            setInspection(info);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unrecognized encrypted file header.",
            );
        }
    };

    const handleDecrypt = async () => {
        setError(null);
        if (!selectedFile) {
            setError("Choose or drop an encrypted file first.");
            return;
        }
        if (!inspection) {
            setError("The selected file does not have a valid WUEF or WU1 encrypted header.");
            return;
        }
        if (passphrase.length < MIN_PASSPHRASE_LENGTH) {
            setError(`Enter a passphrase of at least ${MIN_PASSPHRASE_LENGTH} characters.`);
            return;
        }

        const reqId = requestIdRef.current + 1;
        requestIdRef.current = reqId;
        revokePreviewUrl();
        setResult(null);
        setIsDecrypting(true);

        try {
            const bytes = new Uint8Array(await selectedFile.arrayBuffer());
            const decrypted = await decryptAnyFileBytes(bytes, passphrase, selectedFile.name);
            if (requestIdRef.current !== reqId) return;

            const resolvedFileName = resolveRecoveredFileName(
                decrypted.fileName,
                outputNameOverride,
            );
            const textPreview = extractUtf8TextPreview(decrypted.plaintextBytes);
            let imagePreviewUrl: string | null = null;
            if (
                decrypted.mimeType.startsWith("image/") &&
                decrypted.mimeType !== "image/svg+xml"
            ) {
                const blobBytes = new Uint8Array(decrypted.plaintextBytes.byteLength);
                blobBytes.set(decrypted.plaintextBytes);
                imagePreviewUrl = URL.createObjectURL(
                    new Blob([blobBytes], { type: decrypted.mimeType }),
                );
                imageUrlRef.current = imagePreviewUrl;
            }

            setResult({
                ...decrypted,
                resolvedFileName,
                textPreview,
                imagePreviewUrl,
            });

            if (autoDownload) {
                downloadBytes(
                    decrypted.plaintextBytes,
                    resolvedFileName,
                    decrypted.mimeType,
                );
            }
        } catch (err) {
            if (requestIdRef.current !== reqId) return;
            setError(
                err instanceof Error
                    ? err.message
                    : "Wrong passphrase, or the encrypted file was corrupted.",
            );
        } finally {
            if (requestIdRef.current === reqId) {
                setIsDecrypting(false);
            }
        }
    };

    const handleReset = () => {
        requestIdRef.current += 1;
        revokePreviewUrl();
        setSelectedFile(null);
        setInspection(null);
        setPassphrase("");
        setOutputNameOverride("");
        setShowPreview(false);
        setError(null);
        setResult(null);
        setIsDecrypting(false);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const copyText = async (value: string, key: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopiedKey(key);
            window.setTimeout(() => {
                setCopiedKey((cur) => (cur === key ? null : cur));
            }, 1500);
        } catch {
            setError("Clipboard access was blocked. Copy the value manually.");
        }
    };

    const finalDownloadName = result
        ? resolveRecoveredFileName(result.fileName, outputNameOverride)
        : inspection
          ? resolveRecoveredFileName(inspection.storedFileName, outputNameOverride)
          : "decrypted-file";

    return (
        <ToolFrame name={TOOL_NAME} description={TOOL_DESCRIPTION}>
            <div className="w-full min-w-0 space-y-5 sm:space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted/30 px-3 py-2 text-xs">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                        <ShieldCheck
                            className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                            aria-hidden
                        />
                        <span>Web Crypto AES-256-GCM + PBKDF2-SHA-256 · Zero uploads</span>
                    </div>
                    <Badge variant="outline" className="text-[11px]">
                        Supports WUEF (.enc) & WU1 text
                    </Badge>
                </div>

                <input
                    ref={fileInputRef}
                    id="decrypt-file-upload"
                    type="file"
                    accept=".enc,.wuef,.txt,*/*"
                    className="sr-only"
                    onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handlePickFile(file);
                    }}
                />

                <div
                    onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        const file = e.dataTransfer.files?.[0];
                        if (file) void handlePickFile(file);
                    }}
                    className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-5 text-center transition-colors sm:p-7 ${
                        isDragging
                            ? "border-primary bg-primary/5"
                            : "border-muted-foreground/25 bg-muted/20 hover:border-muted-foreground/40"
                    }`}
                >
                    <div className="flex size-11 items-center justify-center rounded-full bg-background shadow-xs">
                        <LockOpen className="size-5 text-primary" aria-hidden />
                    </div>
                    <div className="space-y-1">
                        <p className="text-sm font-medium">
                            {selectedFile
                                ? selectedFile.name
                                : "Drop an encrypted .enc or WU1 file here, or browse"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {selectedFile
                                ? `${formatBytes(selectedFile.size)} · Authenticated decryption up to 100 MB`
                                : "Supports WUEF (.enc) binary files and Encrypt Text (WU1) exports up to 100 MB"}
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                        <Button
                            type="button"
                            size="sm"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <FileUp className="mr-1.5 size-3.5" aria-hidden />
                            {selectedFile ? "Change File" : "Choose Encrypted File"}
                        </Button>
                        {(selectedFile || result || error) && (
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={handleReset}
                            >
                                <RotateCcw className="mr-1.5 size-3.5" aria-hidden />
                                Reset
                            </Button>
                        )}
                    </div>
                </div>

                {inspection && (
                    <div
                        data-testid="encrypted-header-inspection"
                        className="flex flex-wrap items-center gap-1.5 rounded-lg border bg-muted/20 px-3 py-2.5 text-xs"
                    >
                        <Badge variant="secondary" className="text-xs">
                            {inspection.formatLabel}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                            {inspection.iterations.toLocaleString("en-US")} PBKDF2 rounds
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                            Name: {inspection.storedFileName}
                        </Badge>
                        {inspection.storedOriginalSize !== null && (
                            <Badge variant="outline" className="text-xs">
                                Original: {formatBytes(inspection.storedOriginalSize)}
                            </Badge>
                        )}
                    </div>
                )}

                <form
                    className="space-y-4 rounded-xl border bg-muted/20 p-3.5 sm:p-4"
                    onSubmit={(e) => {
                        e.preventDefault();
                        void handleDecrypt();
                    }}
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="min-w-0 space-y-1.5">
                            <Label htmlFor="decrypt-passphrase-input">
                                Passphrase (min {MIN_PASSPHRASE_LENGTH} characters)
                            </Label>
                            <div className="relative">
                                <Input
                                    id="decrypt-passphrase-input"
                                    type={revealedPass ? "text" : "password"}
                                    value={passphrase}
                                    autoComplete="current-password"
                                    placeholder="Enter decryption passphrase"
                                    onChange={(e) => setPassphrase(e.target.value)}
                                    className="pr-10 font-mono text-sm"
                                />
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="ghost"
                                    className="absolute top-1 right-1 h-7 px-2"
                                    aria-label={revealedPass ? "Hide passphrase" : "Show passphrase"}
                                    onClick={() => setRevealedPass((prev) => !prev)}
                                >
                                    {revealedPass ? (
                                        <EyeOff className="size-3.5" aria-hidden />
                                    ) : (
                                        <Eye className="size-3.5" aria-hidden />
                                    )}
                                </Button>
                            </div>
                        </div>

                        <div className="min-w-0 space-y-1.5">
                            <Label htmlFor="decrypt-output-name">
                                Output Filename Override (optional)
                            </Label>
                            <Input
                                id="decrypt-output-name"
                                type="text"
                                value={outputNameOverride}
                                placeholder={
                                    inspection?.storedFileName ?? "Restored filename from header"
                                }
                                onChange={(e) => setOutputNameOverride(e.target.value)}
                                className="font-mono text-sm"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 border-t pt-3 sm:flex-row sm:items-center sm:justify-between">
                        <label
                            htmlFor="decrypt-auto-download"
                            className="flex cursor-pointer items-center gap-2 text-xs sm:text-sm"
                        >
                            <Switch
                                id="decrypt-auto-download"
                                checked={autoDownload}
                                onCheckedChange={setAutoDownload}
                            />
                            <span className="font-medium">Download automatically after decrypting</span>
                        </label>

                        <Button
                            type="submit"
                            disabled={isDecrypting}
                            className="w-full gap-1.5 sm:w-auto"
                        >
                            <Unlock className="size-3.5" aria-hidden />
                            {isDecrypting
                                ? "Deriving Key & Decrypting…"
                                : autoDownload
                                  ? "Decrypt & Download File"
                                  : "Decrypt & Inspect"}
                        </Button>
                    </div>
                </form>

                {error && (
                    <div
                        role="alert"
                        className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3.5 py-3 text-xs text-destructive sm:text-sm"
                    >
                        <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                        <span>{error}</span>
                    </div>
                )}

                {result && (
                    <div
                        data-testid="decrypt-file-output"
                        aria-live="polite"
                        className="space-y-3 rounded-xl border bg-muted/30 p-3.5 sm:p-4"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <Badge variant="default" className="gap-1 text-xs">
                                    <FileCheck2 className="size-3" aria-hidden />
                                    Authenticated & Decrypted
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                    {formatBytes(result.originalSize)}
                                </Badge>
                                <Badge variant="secondary" className="text-xs">
                                    {result.mimeType}
                                </Badge>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                {(result.textPreview || result.imagePreviewUrl) && (
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={() => setShowPreview((prev) => !prev)}
                                    >
                                        {showPreview ? (
                                            <EyeOff className="mr-1.5 size-3.5" aria-hidden />
                                        ) : (
                                            <Eye className="mr-1.5 size-3.5" aria-hidden />
                                        )}
                                        {showPreview ? "Hide Preview" : "Preview Content"}
                                    </Button>
                                )}
                                <Button
                                    type="button"
                                    size="sm"
                                    onClick={() =>
                                        downloadBytes(
                                            result.plaintextBytes,
                                            finalDownloadName,
                                            result.mimeType,
                                        )
                                    }
                                >
                                    <Download className="mr-1.5 size-3.5" aria-hidden />
                                    Download {finalDownloadName}
                                </Button>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-background px-3 py-2 text-xs">
                            <div className="min-w-0 flex-1">
                                <span className="text-muted-foreground">Verified SHA-256: </span>
                                <code className="break-all font-mono text-foreground">
                                    {result.plaintextSha256}
                                </code>
                            </div>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                className="h-7 shrink-0 px-2 text-xs"
                                aria-label="Copy SHA-256 checksum"
                                onClick={() => void copyText(result.plaintextSha256, "sha256")}
                            >
                                {copiedKey === "sha256" ? (
                                    <Check className="size-3" aria-hidden />
                                ) : (
                                    <Copy className="size-3" aria-hidden />
                                )}
                            </Button>
                        </div>

                        {showPreview && result.textPreview && (
                            <div className="space-y-1.5">
                                <div className="flex items-center justify-between text-xs text-muted-foreground">
                                    <span>
                                        UTF-8 Preview
                                        {result.textPreview.truncated ? " (first 16 KB shown)" : ""}
                                    </span>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        className="h-6 gap-1 px-2 text-xs"
                                        onClick={() =>
                                            void copyText(result.textPreview?.text ?? "", "preview")
                                        }
                                    >
                                        {copiedKey === "preview" ? (
                                            <Check className="size-3" aria-hidden />
                                        ) : (
                                            <Copy className="size-3" aria-hidden />
                                        )}
                                        {copiedKey === "preview" ? "Copied" : "Copy text"}
                                    </Button>
                                </div>
                                <pre className="max-h-64 overflow-auto rounded-lg border bg-background p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words">
                                    {result.textPreview.text}
                                </pre>
                            </div>
                        )}

                        {showPreview && result.imagePreviewUrl && (
                            <div className="flex max-h-64 items-center justify-center overflow-hidden rounded-lg border bg-background p-2">
                                {/* Local decrypted Blob object URL; never uploaded */}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={result.imagePreviewUrl}
                                    alt={`Decrypted ${finalDownloadName} preview`}
                                    className="max-h-60 w-auto max-w-full object-contain"
                                />
                            </div>
                        )}
                    </div>
                )}
            </div>
        </ToolFrame>
    );
}
