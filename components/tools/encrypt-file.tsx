"use client";

import { useEffect, useRef, useState } from "react";
import {
    AlertCircle,
    Check,
    Copy,
    Download,
    Eye,
    EyeOff,
    FileLock2,
    FileUp,
    KeyRound,
    Lock,
    RotateCcw,
    ShieldCheck,
    Unlock,
    Wand2,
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
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { downloadBytes } from "@/lib/download";
import {
    DEFAULT_PBKDF2_ITERATIONS,
    FAST_PBKDF2_ITERATIONS,
    MAX_ENCRYPT_FILE_BYTES,
    MIN_PASSPHRASE_LENGTH,
    buildEncryptedOutputName,
    decryptFileBytes,
    encryptFileBytes,
    isEncryptedEnvelope,
    parseEncryptedFileHeader,
    type DecryptFileResult,
    type EncryptFileResult,
    type ParsedEncryptedHeader,
} from "@/lib/file-encryption";
import { formatBytes } from "@/lib/files";
import { generatePassphrases } from "@/lib/passphrase-generator";
import { analyzePasswordStrength, type StrengthRating } from "@/lib/password-strength";

const TOOL_NAME = "Encrypt File";
const TOOL_DESCRIPTION =
    "Encrypt any file locally in your browser with AES-256-GCM and a PBKDF2-HMAC-SHA-256 key derived from your passphrase. Files and passphrases stay strictly on your device.";

type EncryptionTab = "encrypt" | "decrypt";

function strengthColor(rating: StrengthRating): string {
    switch (rating) {
        case "Very Weak":
        case "Weak":
            return "bg-destructive";
        case "Fair":
            return "bg-amber-500";
        case "Strong":
            return "bg-emerald-500";
        case "Very Strong":
            return "bg-emerald-600 dark:bg-emerald-400";
    }
}

export function EncryptFilePage() {
    const [activeTab, setActiveTab] = useState<EncryptionTab>("encrypt");

    // Encrypt state
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [alreadyEncryptedNotice, setAlreadyEncryptedNotice] = useState(false);
    const [isDraggingEncrypt, setIsDraggingEncrypt] = useState(false);
    const [passphrase, setPassphrase] = useState("");
    const [confirmPassphrase, setConfirmPassphrase] = useState("");
    const [revealedPassphrase, setRevealedPassphrase] = useState(false);
    const [iterations, setIterations] = useState<number>(DEFAULT_PBKDF2_ITERATIONS);
    const [preserveFilename, setPreserveFilename] = useState(true);
    const [isEncrypting, setIsEncrypting] = useState(false);
    const [encryptError, setEncryptError] = useState<string | null>(null);
    const [encryptResult, setEncryptResult] = useState<EncryptFileResult | null>(null);
    const [copiedKey, setCopiedKey] = useState<string | null>(null);

    // Decrypt / verify state
    const [decryptFile, setDecryptFile] = useState<File | null>(null);
    const [isDraggingDecrypt, setIsDraggingDecrypt] = useState(false);
    const [parsedHeader, setParsedHeader] = useState<ParsedEncryptedHeader | null>(null);
    const [decryptPassphrase, setDecryptPassphrase] = useState("");
    const [revealedDecryptPass, setRevealedDecryptPass] = useState(false);
    const [isDecrypting, setIsDecrypting] = useState(false);
    const [decryptError, setDecryptError] = useState<string | null>(null);
    const [decryptResult, setDecryptResult] = useState<DecryptFileResult | null>(null);

    const encryptFileInputRef = useRef<HTMLInputElement | null>(null);
    const decryptFileInputRef = useRef<HTMLInputElement | null>(null);
    const encryptReqIdRef = useRef(0);
    const decryptReqIdRef = useRef(0);

    useEffect(() => {
        return () => {
            encryptReqIdRef.current += 1;
            decryptReqIdRef.current += 1;
        };
    }, []);

    const strength = passphrase ? analyzePasswordStrength(passphrase) : null;
    const passphraseMismatch =
        confirmPassphrase.length > 0 && passphrase !== confirmPassphrase;

    const handlePickPlainFile = async (file: File) => {
        setEncryptError(null);
        setEncryptResult(null);
        setAlreadyEncryptedNotice(false);

        if (file.size === 0) {
            setSelectedFile(null);
            setEncryptError("The selected file is empty (0 bytes). Choose a non-empty file to encrypt.");
            return;
        }
        if (file.size > MAX_ENCRYPT_FILE_BYTES) {
            setSelectedFile(null);
            setEncryptError(`File is too large (${formatBytes(file.size)}). Maximum supported size is 100 MB.`);
            return;
        }

        setSelectedFile(file);
        try {
            const head = new Uint8Array(await file.slice(0, 64).arrayBuffer());
            setAlreadyEncryptedNotice(isEncryptedEnvelope(head));
        } catch {
            setAlreadyEncryptedNotice(false);
        }
    };

    const handlePickEncryptedFile = async (file: File) => {
        setDecryptError(null);
        setDecryptResult(null);
        setParsedHeader(null);

        if (file.size === 0) {
            setDecryptFile(null);
            setDecryptError("The selected file is empty (0 bytes).");
            return;
        }
        if (file.size > MAX_ENCRYPT_FILE_BYTES) {
            setDecryptFile(null);
            setDecryptError(`File is too large (${formatBytes(file.size)}). Maximum supported size is 100 MB.`);
            return;
        }

        setDecryptFile(file);
        try {
            const previewBytes = new Uint8Array(await file.slice(0, 4200).arrayBuffer());
            const header = parseEncryptedFileHeader(previewBytes);
            setParsedHeader(header);
        } catch (err) {
            setDecryptError(
                err instanceof Error
                    ? err.message
                    : "Unrecognized encrypted file header.",
            );
        }
    };

    const handleGeneratePassphrase = () => {
        const generated = generatePassphrases({
            wordCount: 5,
            separator: "-",
            caseMode: "title",
            uniqueWords: true,
            includeNumber: true,
        });
        const value = generated.passphrases[0]?.value ?? "";
        setPassphrase(value);
        setConfirmPassphrase(value);
        setRevealedPassphrase(true);
        setEncryptError(null);
    };

    const copyText = async (value: string, key: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopiedKey(key);
            window.setTimeout(() => {
                setCopiedKey((cur) => (cur === key ? null : cur));
            }, 1500);
        } catch {
            setEncryptError("Clipboard access was blocked. Copy the value manually.");
        }
    };

    const handleEncrypt = async () => {
        setEncryptError(null);
        if (!selectedFile) {
            setEncryptError("Select or drop a file to encrypt first.");
            return;
        }
        if (passphrase.length < MIN_PASSPHRASE_LENGTH) {
            setEncryptError(`Enter a passphrase of at least ${MIN_PASSPHRASE_LENGTH} characters.`);
            return;
        }
        if (passphrase !== confirmPassphrase) {
            setEncryptError("Passphrases do not match. Confirm the exact passphrase before encrypting.");
            return;
        }

        const reqId = encryptReqIdRef.current + 1;
        encryptReqIdRef.current = reqId;
        setIsEncrypting(true);
        setEncryptResult(null);

        try {
            const bytes = new Uint8Array(await selectedFile.arrayBuffer());
            const res = await encryptFileBytes(bytes, {
                fileName: selectedFile.name,
                mimeType: selectedFile.type,
                passphrase,
                iterations,
                preserveFilename,
            });
            if (encryptReqIdRef.current !== reqId) return;

            setEncryptResult(res);
            downloadBytes(res.encryptedBytes, res.outputFileName, "application/octet-stream");
        } catch (err) {
            if (encryptReqIdRef.current !== reqId) return;
            setEncryptError(
                err instanceof Error ? err.message : "Failed to encrypt the selected file.",
            );
        } finally {
            if (encryptReqIdRef.current === reqId) {
                setIsEncrypting(false);
            }
        }
    };

    const handleDecrypt = async () => {
        setDecryptError(null);
        if (!decryptFile) {
            setDecryptError("Select or drop a .enc file encrypted by Web Utils first.");
            return;
        }
        if (decryptPassphrase.length < MIN_PASSPHRASE_LENGTH) {
            setDecryptError(`Enter the passphrase (at least ${MIN_PASSPHRASE_LENGTH} characters).`);
            return;
        }

        const reqId = decryptReqIdRef.current + 1;
        decryptReqIdRef.current = reqId;
        setIsDecrypting(true);
        setDecryptResult(null);

        try {
            const bytes = new Uint8Array(await decryptFile.arrayBuffer());
            const res = await decryptFileBytes(bytes, decryptPassphrase);
            if (decryptReqIdRef.current !== reqId) return;

            setDecryptResult(res);
            downloadBytes(res.plaintextBytes, res.fileName, res.mimeType);
        } catch (err) {
            if (decryptReqIdRef.current !== reqId) return;
            setDecryptError(
                err instanceof Error ? err.message : "Failed to decrypt the selected file.",
            );
        } finally {
            if (decryptReqIdRef.current === reqId) {
                setIsDecrypting(false);
            }
        }
    };

    const resetEncryptTab = () => {
        encryptReqIdRef.current += 1;
        setSelectedFile(null);
        setAlreadyEncryptedNotice(false);
        setPassphrase("");
        setConfirmPassphrase("");
        setEncryptError(null);
        setEncryptResult(null);
        setIsEncrypting(false);
        if (encryptFileInputRef.current) {
            encryptFileInputRef.current.value = "";
        }
    };

    const resetDecryptTab = () => {
        decryptReqIdRef.current += 1;
        setDecryptFile(null);
        setParsedHeader(null);
        setDecryptPassphrase("");
        setDecryptError(null);
        setDecryptResult(null);
        setIsDecrypting(false);
        if (decryptFileInputRef.current) {
            decryptFileInputRef.current.value = "";
        }
    };

    const outputPreviewName = selectedFile
        ? buildEncryptedOutputName(selectedFile.name, preserveFilename)
        : "filename.enc";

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
                        WUEF v1 Authenticated Binary
                    </Badge>
                </div>

                <Tabs
                    value={activeTab}
                    onValueChange={(val) => setActiveTab(val as EncryptionTab)}
                >
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="encrypt" className="gap-1.5 text-xs sm:text-sm">
                            <Lock className="size-3.5" aria-hidden />
                            Encrypt File
                        </TabsTrigger>
                        <TabsTrigger value="decrypt" className="gap-1.5 text-xs sm:text-sm">
                            <Unlock className="size-3.5" aria-hidden />
                            Verify / Decrypt .enc
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="encrypt" className="mt-4 space-y-5">
                        <input
                            ref={encryptFileInputRef}
                            id="encrypt-file-input"
                            type="file"
                            className="sr-only"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) void handlePickPlainFile(file);
                            }}
                        />

                        <div
                            onDragOver={(e) => {
                                e.preventDefault();
                                setIsDraggingEncrypt(true);
                            }}
                            onDragLeave={() => setIsDraggingEncrypt(false)}
                            onDrop={(e) => {
                                e.preventDefault();
                                setIsDraggingEncrypt(false);
                                const file = e.dataTransfer.files?.[0];
                                if (file) void handlePickPlainFile(file);
                            }}
                            className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-5 text-center transition-colors sm:p-7 ${
                                isDraggingEncrypt
                                    ? "border-primary bg-primary/5"
                                    : "border-muted-foreground/25 bg-muted/20 hover:border-muted-foreground/40"
                            }`}
                        >
                            <div className="flex size-11 items-center justify-center rounded-full bg-background shadow-xs">
                                <FileLock2 className="size-5 text-primary" aria-hidden />
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm font-medium">
                                    {selectedFile
                                        ? selectedFile.name
                                        : "Drop any file here or browse from your device"}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {selectedFile
                                        ? `${formatBytes(selectedFile.size)} · ${selectedFile.type || "application/octet-stream"}`
                                        : "Supports documents, archives, images, keys, and any binary file up to 100 MB"}
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center justify-center gap-2">
                                <Button
                                    type="button"
                                    size="sm"
                                    onClick={() => encryptFileInputRef.current?.click()}
                                >
                                    <FileUp className="mr-1.5 size-3.5" aria-hidden />
                                    {selectedFile ? "Change File" : "Choose File"}
                                </Button>
                                {(selectedFile || encryptResult || encryptError) && (
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={resetEncryptTab}
                                    >
                                        <RotateCcw className="mr-1.5 size-3.5" aria-hidden />
                                        Reset
                                    </Button>
                                )}
                            </div>
                        </div>

                        {alreadyEncryptedNotice && (
                            <div
                                role="status"
                                className="flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-800 dark:text-amber-300"
                            >
                                <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                                <span>
                                    This file already carries a Web Utils encrypted header (`WUEF`). Switch to the Verify / Decrypt tab to decrypt it, or continue to apply another encryption layer.
                                </span>
                            </div>
                        )}

                        <div className="space-y-4 rounded-xl border bg-muted/20 p-3.5 sm:p-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <Label htmlFor="encrypt-passphrase">
                                    Passphrase (min {MIN_PASSPHRASE_LENGTH} characters)
                                </Label>
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    className="h-7 gap-1.5 px-2.5 text-xs"
                                    onClick={handleGeneratePassphrase}
                                >
                                    <Wand2 className="size-3" aria-hidden />
                                    Generate Passphrase
                                </Button>
                            </div>

                            <div className="flex flex-col gap-2 min-[400px]:flex-row">
                                <div className="relative flex-1">
                                    <Input
                                        id="encrypt-passphrase"
                                        type={revealedPassphrase ? "text" : "password"}
                                        value={passphrase}
                                        autoComplete="new-password"
                                        placeholder="Enter a strong passphrase to protect your file"
                                        onChange={(e) => setPassphrase(e.target.value)}
                                        className="pr-10 font-mono text-sm"
                                    />
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        className="absolute top-1 right-1 h-7 px-2"
                                        aria-label={revealedPassphrase ? "Hide passphrase" : "Show passphrase"}
                                        onClick={() => setRevealedPassphrase((prev) => !prev)}
                                    >
                                        {revealedPassphrase ? (
                                            <EyeOff className="size-3.5" aria-hidden />
                                        ) : (
                                            <Eye className="size-3.5" aria-hidden />
                                        )}
                                    </Button>
                                </div>
                                {passphrase && (
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        className="h-9 shrink-0 gap-1.5"
                                        onClick={() => void copyText(passphrase, "pass")}
                                    >
                                        {copiedKey === "pass" ? (
                                            <Check className="size-3.5" aria-hidden />
                                        ) : (
                                            <Copy className="size-3.5" aria-hidden />
                                        )}
                                        {copiedKey === "pass" ? "Copied" : "Copy Key"}
                                    </Button>
                                )}
                            </div>

                            {strength && (
                                <div className="space-y-1.5">
                                    <div
                                        className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
                                        role="progressbar"
                                        aria-label="Passphrase strength"
                                        aria-valuemin={0}
                                        aria-valuemax={100}
                                        aria-valuenow={strength.score}
                                    >
                                        <div
                                            className={`h-full transition-all ${strengthColor(strength.rating)}`}
                                            style={{ width: `${strength.score}%` }}
                                        />
                                    </div>
                                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                                        <span>
                                            Strength: <strong className="text-foreground">{strength.rating}</strong> ({strength.effectiveEntropyBits} effective bits)
                                        </span>
                                        {strength.suggestions[0] && (
                                            <span className="truncate">{strength.suggestions[0]}</span>
                                        )}
                                    </div>
                                </div>
                            )}

                            <div className="space-y-1.5">
                                <Label htmlFor="encrypt-passphrase-confirm">Confirm Passphrase</Label>
                                <Input
                                    id="encrypt-passphrase-confirm"
                                    type={revealedPassphrase ? "text" : "password"}
                                    value={confirmPassphrase}
                                    autoComplete="new-password"
                                    placeholder="Re-enter passphrase"
                                    onChange={(e) => setConfirmPassphrase(e.target.value)}
                                    className="font-mono text-sm"
                                />
                                {passphraseMismatch && (
                                    <p className="text-xs text-destructive">
                                        Passphrases do not match.
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="min-w-0 space-y-1.5">
                                <Label htmlFor="encrypt-iterations">Key Derivation (PBKDF2-SHA-256)</Label>
                                <Select
                                    value={String(iterations)}
                                    onValueChange={(val) => setIterations(Number(val))}
                                >
                                    <SelectTrigger id="encrypt-iterations" className="w-full">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value={String(DEFAULT_PBKDF2_ITERATIONS)}>
                                            600,000 iterations (OWASP Recommended)
                                        </SelectItem>
                                        <SelectItem value={String(FAST_PBKDF2_ITERATIONS)}>
                                            300,000 iterations (Faster for large files)
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex min-w-0 flex-col justify-end">
                                <label
                                    htmlFor="encrypt-preserve-name"
                                    className="flex h-9 cursor-pointer items-center justify-between gap-2 rounded-md border px-3 text-xs sm:text-sm"
                                >
                                    <span className="truncate font-medium">Preserve filename in header</span>
                                    <Switch
                                        id="encrypt-preserve-name"
                                        checked={preserveFilename}
                                        onCheckedChange={setPreserveFilename}
                                    />
                                </label>
                            </div>
                        </div>

                        {encryptError && (
                            <div
                                role="alert"
                                className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3.5 py-3 text-xs text-destructive sm:text-sm"
                            >
                                <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                                <span>{encryptError}</span>
                            </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                            <span className="truncate text-xs text-muted-foreground">
                                Output: <code className="font-mono text-foreground">{outputPreviewName}</code>
                            </span>
                            <Button
                                type="button"
                                disabled={isEncrypting}
                                onClick={() => void handleEncrypt()}
                                className="w-full gap-1.5 sm:w-auto"
                            >
                                <Lock className="size-3.5" aria-hidden />
                                {isEncrypting
                                    ? "Deriving Key & Encrypting…"
                                    : "Encrypt & Download (.enc)"}
                            </Button>
                        </div>

                        {encryptResult && (
                            <div
                                data-testid="encrypt-file-result"
                                aria-live="polite"
                                className="space-y-3 rounded-xl border bg-muted/30 p-3.5 sm:p-4"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <Badge variant="default" className="gap-1 text-xs">
                                            <KeyRound className="size-3" aria-hidden />
                                            Encrypted Locally
                                        </Badge>
                                        <Badge variant="outline" className="text-xs">
                                            {formatBytes(encryptResult.originalSize)} →{" "}
                                            {formatBytes(encryptResult.encryptedSize)}
                                        </Badge>
                                        <Badge variant="secondary" className="text-xs">
                                            {encryptResult.iterations.toLocaleString("en-US")} PBKDF2 rounds
                                        </Badge>
                                    </div>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={() =>
                                            downloadBytes(
                                                encryptResult.encryptedBytes,
                                                encryptResult.outputFileName,
                                                "application/octet-stream",
                                            )
                                        }
                                    >
                                        <Download className="mr-1.5 size-3.5" aria-hidden />
                                        Download {encryptResult.outputFileName}
                                    </Button>
                                </div>
                                <div className="space-y-1 text-xs text-muted-foreground">
                                    <p>
                                        Plaintext SHA-256:{" "}
                                        <code className="break-all font-mono text-foreground">
                                            {encryptResult.plaintextSha256}
                                        </code>
                                    </p>
                                    <p>
                                        Keep your passphrase safe — there is no recovery key or server backup.
                                    </p>
                                </div>
                            </div>
                        )}
                    </TabsContent>

                    <TabsContent value="decrypt" className="mt-4 space-y-5">
                        <input
                            ref={decryptFileInputRef}
                            id="decrypt-file-input"
                            type="file"
                            accept=".enc,.wuef,*/*"
                            className="sr-only"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) void handlePickEncryptedFile(file);
                            }}
                        />

                        <div
                            onDragOver={(e) => {
                                e.preventDefault();
                                setIsDraggingDecrypt(true);
                            }}
                            onDragLeave={() => setIsDraggingDecrypt(false)}
                            onDrop={(e) => {
                                e.preventDefault();
                                setIsDraggingDecrypt(false);
                                const file = e.dataTransfer.files?.[0];
                                if (file) void handlePickEncryptedFile(file);
                            }}
                            className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-5 text-center transition-colors sm:p-7 ${
                                isDraggingDecrypt
                                    ? "border-primary bg-primary/5"
                                    : "border-muted-foreground/25 bg-muted/20 hover:border-muted-foreground/40"
                            }`}
                        >
                            <div className="flex size-11 items-center justify-center rounded-full bg-background shadow-xs">
                                <Unlock className="size-5 text-primary" aria-hidden />
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm font-medium">
                                    {decryptFile
                                        ? decryptFile.name
                                        : "Drop a Web Utils .enc file to verify or decrypt"}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {parsedHeader
                                        ? `Stored filename: ${parsedHeader.metadata.name} · ${parsedHeader.iterations.toLocaleString("en-US")} PBKDF2 rounds`
                                        : "Reads WUEF v1 authenticated binary files up to 100 MB"}
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center justify-center gap-2">
                                <Button
                                    type="button"
                                    size="sm"
                                    onClick={() => decryptFileInputRef.current?.click()}
                                >
                                    <FileUp className="mr-1.5 size-3.5" aria-hidden />
                                    {decryptFile ? "Change .enc File" : "Choose .enc File"}
                                </Button>
                                {(decryptFile || decryptResult || decryptError) && (
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={resetDecryptTab}
                                    >
                                        <RotateCcw className="mr-1.5 size-3.5" aria-hidden />
                                        Reset
                                    </Button>
                                )}
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="decrypt-passphrase">Passphrase</Label>
                            <div className="relative">
                                <Input
                                    id="decrypt-passphrase"
                                    type={revealedDecryptPass ? "text" : "password"}
                                    value={decryptPassphrase}
                                    autoComplete="current-password"
                                    placeholder="Enter the passphrase used during encryption"
                                    onChange={(e) => setDecryptPassphrase(e.target.value)}
                                    className="pr-10 font-mono text-sm"
                                />
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="ghost"
                                    className="absolute top-1 right-1 h-7 px-2"
                                    aria-label={revealedDecryptPass ? "Hide passphrase" : "Show passphrase"}
                                    onClick={() => setRevealedDecryptPass((prev) => !prev)}
                                >
                                    {revealedDecryptPass ? (
                                        <EyeOff className="size-3.5" aria-hidden />
                                    ) : (
                                        <Eye className="size-3.5" aria-hidden />
                                    )}
                                </Button>
                            </div>
                        </div>

                        {decryptError && (
                            <div
                                role="alert"
                                className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3.5 py-3 text-xs text-destructive sm:text-sm"
                            >
                                <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                                <span>{decryptError}</span>
                            </div>
                        )}

                        <div className="flex justify-end border-t pt-4">
                            <Button
                                type="button"
                                disabled={isDecrypting}
                                onClick={() => void handleDecrypt()}
                                className="w-full gap-1.5 sm:w-auto"
                            >
                                <Unlock className="size-3.5" aria-hidden />
                                {isDecrypting
                                    ? "Deriving Key & Decrypting…"
                                    : "Decrypt & Download File"}
                            </Button>
                        </div>

                        {decryptResult && (
                            <div
                                data-testid="decrypt-file-result"
                                aria-live="polite"
                                className="space-y-2 rounded-xl border bg-muted/30 p-3.5 sm:p-4"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <Badge variant="default" className="text-xs">
                                        Verified & Decrypted ({decryptResult.fileName})
                                    </Badge>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={() =>
                                            downloadBytes(
                                                decryptResult.plaintextBytes,
                                                decryptResult.fileName,
                                                decryptResult.mimeType,
                                            )
                                        }
                                    >
                                        <Download className="mr-1.5 size-3.5" aria-hidden />
                                        Download {decryptResult.fileName}
                                    </Button>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Recovered SHA-256:{" "}
                                    <code className="break-all font-mono text-foreground">
                                        {decryptResult.plaintextSha256}
                                    </code>
                                </p>
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            </div>
        </ToolFrame>
    );
}
