"use client";

import { useMemo, useState } from "react";
import {
    AlertTriangle,
    Check,
    CheckCircle2,
    Copy,
    Eraser,
    Eye,
    EyeOff,
    ShieldAlert,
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
import {
    ATTACK_PROFILES,
    MAX_CHECKED_PASSWORD_LENGTH,
    analyzePasswordStrength,
    formatPasswordStrengthReport,
    type AttackProfileId,
    type PasswordStrengthAnalysis,
    type StrengthRating,
} from "@/lib/password-strength";

const SAMPLES = [
    { label: "Weak", value: "qwerty1234" },
    { label: "Leetspeak", value: "P@ssw0rd2026!" },
    { label: "Strong passphrase", value: "coral-atlas-breeze-meadow-74" },
] as const;

function ratingBarClass(rating: StrengthRating): string {
    switch (rating) {
        case "Very Weak":
            return "bg-destructive";
        case "Weak":
            return "bg-orange-500";
        case "Fair":
            return "bg-amber-500";
        case "Strong":
            return "bg-emerald-500";
        case "Very Strong":
            return "bg-emerald-600 dark:bg-emerald-400";
    }
}

function ratingBadgeVariant(rating: StrengthRating): "destructive" | "secondary" | "default" {
    if (rating === "Very Weak" || rating === "Weak") return "destructive";
    if (rating === "Fair") return "secondary";
    return "default";
}

function severityStyle(severity: "high" | "medium" | "low"): string {
    if (severity === "high") return "border-destructive/40 bg-destructive/10 text-destructive";
    if (severity === "medium") return "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300";
    return "border-border bg-muted/40 text-muted-foreground";
}

export function PasswordStrengthCheckerPage() {
    const [password, setPassword] = useState("");
    const [contextInput, setContextInput] = useState("");
    const [attackProfile, setAttackProfile] = useState<AttackProfileId>("offline-fast");
    const [revealed, setRevealed] = useState(false);
    const [copied, setCopied] = useState(false);

    const computed = useMemo<{ analysis: PasswordStrengthAnalysis | null; error: string | null }>(() => {
        if (!password) {
            return { analysis: null, error: null };
        }
        try {
            const contextHints = contextInput
                .split(/[,\s]+/)
                .map((s) => s.trim())
                .filter(Boolean);
            return {
                analysis: analyzePasswordStrength(password, {
                    contextHints,
                    attackProfile,
                }),
                error: null,
            };
        } catch (err) {
            return {
                analysis: null,
                error: err instanceof Error ? err.message : "Could not analyze password.",
            };
        }
    }, [password, contextInput, attackProfile]);

    const copyReport = async () => {
        if (!computed.analysis) return;
        try {
            await navigator.clipboard.writeText(formatPasswordStrengthReport(computed.analysis));
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
        } catch {
            // Clipboard may be blocked; ignore silently cleanly without faking copy state.
        }
    };

    const analysis = computed.analysis;

    return (
        <ToolFrame
            name="Password Strength Checker"
            description="Inspect password entropy, brute-force crack times, dictionary/leetspeak mutations, keyboard walks, and personal context leaks completely offline in your browser."
        >
            <div className="w-full min-w-0 space-y-5 sm:space-y-6">
                <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <Label htmlFor="strength-password">Password to Inspect</Label>
                        <span className="text-xs text-muted-foreground">
                            {password.length}/{MAX_CHECKED_PASSWORD_LENGTH} chars
                        </span>
                    </div>

                    <div className="flex flex-col gap-2 min-[380px]:flex-row">
                        <div className="relative min-w-0 flex-1">
                            <Input
                                id="strength-password"
                                type={revealed ? "text" : "password"}
                                value={password}
                                placeholder="Type or paste a password to evaluate..."
                                autoComplete="off"
                                spellCheck={false}
                                onChange={(e) => setPassword(e.target.value)}
                                className="pr-10 font-mono text-sm"
                            />
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                aria-label={revealed ? "Hide password" : "Show password"}
                                onClick={() => setRevealed((prev) => !prev)}
                                className="absolute top-1/2 right-1 h-7 w-7 -translate-y-1/2 p-0"
                            >
                                {revealed ? (
                                    <EyeOff className="size-4" aria-hidden />
                                ) : (
                                    <Eye className="size-4" aria-hidden />
                                )}
                            </Button>
                        </div>

                        {password && (
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="h-9 shrink-0 gap-1.5"
                                onClick={() => setPassword("")}
                            >
                                <Eraser className="size-3.5" aria-hidden />
                                Clear
                            </Button>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="text-xs text-muted-foreground">Try sample:</span>
                        {SAMPLES.map((sample) => (
                            <Button
                                key={sample.label}
                                type="button"
                                size="sm"
                                variant="outline"
                                className="h-7 px-2.5 text-xs"
                                onClick={() => setPassword(sample.value)}
                            >
                                {sample.label}
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="min-w-0 space-y-1.5">
                        <Label htmlFor="strength-context">Personal Context Hints (optional)</Label>
                        <Input
                            id="strength-context"
                            value={contextInput}
                            placeholder="e.g. username, company, email"
                            onChange={(e) => setContextInput(e.target.value)}
                            className="text-sm"
                        />
                    </div>

                    <div className="min-w-0 space-y-1.5">
                        <Label htmlFor="strength-profile">Primary Attack Scenario</Label>
                        <Select
                            value={attackProfile}
                            onValueChange={(value) => setAttackProfile(value as AttackProfileId)}
                        >
                            <SelectTrigger id="strength-profile" aria-label="Primary attack scenario" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {ATTACK_PROFILES.map((profile) => (
                                    <SelectItem key={profile.id} value={profile.id}>
                                        {profile.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {computed.error && (
                    <div
                        role="alert"
                        className="rounded-lg border border-destructive/40 bg-destructive/10 px-3.5 py-3 text-xs text-destructive sm:text-sm"
                    >
                        {computed.error}
                    </div>
                )}

                {!password && !computed.error && (
                    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-muted/20 px-4 py-8 text-center">
                        <ShieldCheck className="size-8 text-emerald-600 dark:text-emerald-400" aria-hidden />
                        <p className="text-sm font-medium">100% Local Password Audit</p>
                        <p className="max-w-md text-xs text-muted-foreground">
                            Enter a password above or pick a sample to inspect pattern weaknesses, realistic effective entropy, and brute-force crack times across online and offline GPU scenarios. Nothing leaves your browser.
                        </p>
                    </div>
                )}

                {analysis && (
                    <div className="w-full min-w-0 space-y-5 border-t pt-5">
                        <div className="space-y-3 rounded-xl border bg-muted/30 p-3.5 sm:p-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    <Badge variant={ratingBadgeVariant(analysis.rating)}>
                                        {analysis.rating}
                                    </Badge>
                                    <span className="text-xs font-medium text-muted-foreground sm:text-sm">
                                        Score: {analysis.score}/100
                                    </span>
                                </div>

                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    className="h-8 gap-1.5 text-xs"
                                    onClick={() => void copyReport()}
                                >
                                    {copied ? (
                                        <Check className="size-3.5" aria-hidden />
                                    ) : (
                                        <Copy className="size-3.5" aria-hidden />
                                    )}
                                    {copied ? "Copied report" : "Copy report"}
                                </Button>
                            </div>

                            <div
                                className="h-2.5 w-full overflow-hidden rounded-full bg-muted"
                                role="progressbar"
                                aria-label="Password strength score"
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-valuenow={analysis.score}
                            >
                                <div
                                    className={`h-full transition-all ${ratingBarClass(analysis.rating)}`}
                                    style={{ width: `${analysis.score}%` }}
                                />
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                                <Badge variant="outline" className="text-xs">
                                    Effective entropy: {analysis.effectiveEntropyBits} bits
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                    Raw pool entropy: {analysis.naiveEntropyBits} bits
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                    Pool size: {analysis.stats.poolSize}
                                </Badge>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                Character Breakdown
                            </h2>
                            <div className="grid grid-cols-2 gap-2 min-[420px]:grid-cols-3 sm:grid-cols-6">
                                {[
                                    ["Length", analysis.stats.length],
                                    ["Unique", analysis.stats.uniqueCount],
                                    ["Uppercase", analysis.stats.uppercaseCount],
                                    ["Lowercase", analysis.stats.lowercaseCount],
                                    ["Digits", analysis.stats.digitCount],
                                    ["Symbols", analysis.stats.symbolCount + analysis.stats.otherCount],
                                ].map(([label, val]) => (
                                    <div
                                        key={String(label)}
                                        className="rounded-lg border bg-muted/20 px-2.5 py-2 text-center"
                                    >
                                        <p className="text-[11px] text-muted-foreground">{label}</p>
                                        <p className="font-mono text-sm font-semibold">{val}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                Estimated Time to Crack
                            </h2>
                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                {analysis.crackTimes.map((item) => {
                                    const active = item.profileId === attackProfile;
                                    return (
                                        <div
                                            key={item.profileId}
                                            className={`rounded-lg border p-3 ${
                                                active
                                                    ? "border-primary/50 bg-primary/5"
                                                    : "bg-muted/20"
                                            }`}
                                        >
                                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                                <span className="text-xs font-medium">{item.label}</span>
                                                <span className="font-mono text-sm font-semibold">
                                                    {item.display}
                                                </span>
                                            </div>
                                            <p className="mt-0.5 text-[11px] text-muted-foreground">
                                                {item.rateDescription}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {analysis.findings.length > 0 && (
                            <div className="space-y-2">
                                <h2 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                    <ShieldAlert className="size-3.5" aria-hidden />
                                    Detected Weaknesses ({analysis.findings.length})
                                </h2>
                                <div className="space-y-2">
                                    {analysis.findings.map((finding, idx) => (
                                        <div
                                            key={`${finding.code}-${idx}`}
                                            className={`rounded-lg border px-3 py-2.5 ${severityStyle(finding.severity)}`}
                                        >
                                            <div className="flex flex-wrap items-center gap-1.5">
                                                <AlertTriangle className="size-3.5 shrink-0" aria-hidden />
                                                <span className="text-xs font-semibold sm:text-sm">
                                                    {finding.title}
                                                </span>
                                            </div>
                                            <p className="mt-1 text-xs opacity-90">{finding.detail}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {analysis.suggestions.length > 0 && (
                            <div className="space-y-2">
                                <h2 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                    <CheckCircle2 className="size-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden />
                                    Recommendations
                                </h2>
                                <ul className="space-y-1.5 rounded-xl border bg-muted/20 p-3.5 text-xs sm:text-sm">
                                    {analysis.suggestions.map((tip) => (
                                        <li key={tip} className="flex items-start gap-2">
                                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                                            <span>{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </ToolFrame>
    );
}
