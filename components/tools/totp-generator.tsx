"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Check, Copy, RefreshCw, ShieldCheck } from "lucide-react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { generateQrMatrix, qrMatrixToSvg } from "@/lib/qr-code";
import {
    TOTP_ALGORITHMS,
    buildOtpAuthUri,
    generateRandomSecret,
    generateTotp,
    parseOtpAuthUri,
    type TotpAlgorithm,
    type TotpResult,
} from "@/lib/totp";

const SAMPLE_SECRET = "JBSWY3DPEHPK3PXP";

export function TotpGeneratorPage() {
    const [secret, setSecret] = useState(SAMPLE_SECRET);
    const [algorithm, setAlgorithm] = useState<TotpAlgorithm>("SHA-1");
    const [digits, setDigits] = useState(6);
    const [period, setPeriod] = useState(30);
    const [issuer, setIssuer] = useState("Web Utils");
    const [account, setAccount] = useState("demo");

    const [nowMs, setNowMs] = useState(() => Date.now());
    const [result, setResult] = useState<TotpResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copiedCode, setCopiedCode] = useState(false);
    const [copiedUri, setCopiedUri] = useState(false);

    useEffect(() => {
        const id = setInterval(() => setNowMs(Date.now()), 500);
        return () => clearInterval(id);
    }, []);

    useEffect(() => {
        let cancelled = false;
        async function compute() {
            try {
                const next = await generateTotp({
                    secret,
                    algorithm,
                    digits,
                    period,
                    timestampMs: nowMs,
                });
                if (!cancelled) {
                    setResult(next);
                    setError(null);
                }
            } catch (err) {
                if (!cancelled) {
                    setResult(null);
                    setError(err instanceof Error ? err.message : "Invalid TOTP configuration.");
                }
            }
        }
        void compute();
        return () => {
            cancelled = true;
        };
    }, [secret, algorithm, digits, period, nowMs]);

    const handleSecretChange = useCallback((value: string) => {
        if (value.trim().toLowerCase().startsWith("otpauth://")) {
            try {
                const parsed = parseOtpAuthUri(value);
                setSecret(parsed.secret);
                if (parsed.algorithm) setAlgorithm(parsed.algorithm);
                if (parsed.digits) setDigits(parsed.digits);
                if (parsed.period) setPeriod(parsed.period);
                if (parsed.issuer !== undefined) setIssuer(parsed.issuer);
                if (parsed.account !== undefined) setAccount(parsed.account);
                setError(null);
                return;
            } catch (err) {
                setError(err instanceof Error ? err.message : "Invalid otpauth:// URI.");
            }
        }
        setSecret(value);
    }, []);

    const handleRandomSecret = () => {
        setSecret(generateRandomSecret(20));
        setCopiedCode(false);
    };

    const otpAuthUri = useMemo(() => {
        try {
            return buildOtpAuthUri({ secret, issuer, account, algorithm, digits, period });
        } catch {
            return null;
        }
    }, [secret, issuer, account, algorithm, digits, period]);

    const qrResult = useMemo(() => {
        if (!otpAuthUri) return null;
        try {
            return { svg: qrMatrixToSvg(generateQrMatrix(otpAuthUri)), error: null };
        } catch (err) {
            return {
                svg: null,
                error: err instanceof Error ? err.message : "URI too long for QR preview.",
            };
        }
    }, [otpAuthUri]);

    const copyText = async (value: string, which: "code" | "uri") => {
        try {
            await navigator.clipboard.writeText(value);
            if (which === "code") {
                setCopiedCode(true);
                setTimeout(() => setCopiedCode(false), 1500);
            } else {
                setCopiedUri(true);
                setTimeout(() => setCopiedUri(false), 1500);
            }
        } catch {
            setError("Clipboard access was blocked by the browser.");
        }
    };

    const progressPercent = result ? Math.round((result.remainingSeconds / result.period) * 100) : 0;

    return (
        <ToolFrame
            name="TOTP Generator"
            description="Generate RFC 6238 time-based one-time passwords (2FA codes) and otpauth:// QR codes locally using Web Crypto. Secrets never leave your browser."
        >
            <div className="space-y-6">
                <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="totp-secret">Base32 Secret Key (or paste otpauth:// URI)</Label>
                        <Button type="button" variant="outline" size="sm" onClick={handleRandomSecret} className="h-7 gap-1.5 text-xs">
                            <RefreshCw className="size-3.5" aria-hidden />
                            Generate Secret
                        </Button>
                    </div>
                    <Input
                        id="totp-secret"
                        value={secret}
                        onChange={(e) => handleSecretChange(e.target.value)}
                        placeholder="e.g. JBSWY3DPEHPK3PXP or otpauth://totp/..."
                        className="font-mono"
                        spellCheck={false}
                    />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="space-y-1.5">
                        <Label htmlFor="totp-algo">Algorithm</Label>
                        <Select value={algorithm} onValueChange={(v) => setAlgorithm(v as TotpAlgorithm)}>
                            <SelectTrigger id="totp-algo">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {TOTP_ALGORITHMS.map((algo) => (
                                    <SelectItem key={algo} value={algo}>
                                        {algo}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="totp-digits">Digits</Label>
                        <Select value={String(digits)} onValueChange={(v) => setDigits(Number(v))}>
                            <SelectTrigger id="totp-digits">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="6">6 digits</SelectItem>
                                <SelectItem value="8">8 digits</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="totp-period">Period (seconds)</Label>
                        <Input
                            id="totp-period"
                            type="number"
                            min={1}
                            max={3600}
                            value={period}
                            onChange={(e) => setPeriod(Number(e.target.value) || 30)}
                        />
                    </div>
                </div>

                {error && (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                )}

                {result && (
                    <div aria-live="polite" className="space-y-4 rounded-xl border bg-muted/30 p-5">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div className="space-y-1">
                                <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                                    <ShieldCheck className="size-3.5 text-emerald-500" aria-hidden />
                                    Current 2FA Code
                                </div>
                                <p className="font-mono text-4xl font-bold tracking-widest tabular-nums">
                                    {result.code}
                                </p>
                            </div>
                            <Button
                                type="button"
                                onClick={() => void copyText(result.code, "code")}
                                className="gap-1.5"
                            >
                                {copiedCode ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                                {copiedCode ? "Copied" : "Copy Code"}
                            </Button>
                        </div>

                        <div className="space-y-1.5">
                            <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
                                <span>Refreshes in {result.remainingSeconds}s</span>
                                <span>Counter #{result.counter}</span>
                            </div>
                            <Progress value={progressPercent} className="h-2" />
                        </div>

                        <div className="grid grid-cols-2 gap-3 border-t pt-3 text-xs">
                            <div>
                                <span className="text-muted-foreground">Previous window: </span>
                                <span className="font-mono font-semibold tabular-nums">{result.previousCode}</span>
                            </div>
                            <div className="text-right">
                                <span className="text-muted-foreground">Next window: </span>
                                <span className="font-mono font-semibold tabular-nums">{result.nextCode}</span>
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid gap-4 border-t pt-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                        <Label htmlFor="totp-issuer">Issuer (for QR / URI)</Label>
                        <Input
                            id="totp-issuer"
                            value={issuer}
                            onChange={(e) => setIssuer(e.target.value)}
                            placeholder="e.g. GitHub"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="totp-account">Account (for QR / URI)</Label>
                        <Input
                            id="totp-account"
                            value={account}
                            onChange={(e) => setAccount(e.target.value)}
                            placeholder="e.g. user@example.com"
                        />
                    </div>
                </div>

                {otpAuthUri && (
                    <div className="flex flex-col items-center gap-4 rounded-xl border p-4 sm:flex-row">
                        {qrResult?.svg ? (
                            <div
                                className="shrink-0 overflow-hidden rounded-lg border bg-white p-2 [&>svg]:h-36 [&>svg]:w-36"
                                aria-label="TOTP otpauth QR code"
                                dangerouslySetInnerHTML={{ __html: qrResult.svg }}
                            />
                        ) : qrResult?.error ? (
                            <div className="flex size-36 shrink-0 items-center justify-center rounded-lg border border-dashed p-3 text-center text-[11px] text-muted-foreground">
                                Shorten issuer or account to show QR ({otpAuthUri.length}/106 bytes)
                            </div>
                        ) : null}
                        <div className="min-w-0 flex-1 space-y-2">
                            <p className="text-xs font-medium text-muted-foreground">Provisioning URI (otpauth://)</p>
                            <p className="break-all rounded bg-muted/50 p-2 font-mono text-xs">{otpAuthUri}</p>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="gap-1.5 text-xs"
                                onClick={() => void copyText(otpAuthUri, "uri")}
                            >
                                {copiedUri ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                                {copiedUri ? "Copied URI" : "Copy URI"}
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </ToolFrame>
    );
}
