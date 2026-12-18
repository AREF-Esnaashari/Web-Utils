"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Copy, Download, RotateCcw, Sparkles } from "lucide-react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    SOCIAL_COUNTER_SAMPLES,
    analyzeSocialText,
    socialCharacterSummaryToText,
} from "@/lib/social-character-counter";

/** Live multi-platform social character, grapheme, hashtag, and preview-fold analyzer. */
export function SocialCharacterCounterPage() {
    const [input, setInput] = useState(SOCIAL_COUNTER_SAMPLES[0].text);
    const [statusMessage, setStatusMessage] = useState("");

    const evaluation = useMemo(() => {
        try {
            return {
                analysis: analyzeSocialText(input, { allowEmpty: true }),
                error: null as string | null,
            };
        } catch (err) {
            return {
                analysis: null,
                error: err instanceof Error ? err.message : "Unable to analyze input.",
            };
        }
    }, [input]);

    const copyText = async (content: string, feedback: string) => {
        try {
            await navigator.clipboard.writeText(content);
            setStatusMessage(feedback);
        } catch {
            setStatusMessage("Clipboard access blocked. Select text and copy manually.");
        }
    };

    const handleDownloadReport = () => {
        if (!input.trim()) return;
        const report = socialCharacterSummaryToText(input);
        const blob = new Blob([`${report}\n\n---\n\n${input}`], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = "social-character-report.txt";
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        URL.revokeObjectURL(url);
        setStatusMessage("Downloaded social-character-report.txt.");
    };

    const metrics = evaluation.analysis?.metrics;

    return (
        <ToolFrame
            name="Social Character Counter"
            description="Check exact character, grapheme, and URL-weighted limits for X/Twitter, Bluesky, Threads, Mastodon, Instagram, LinkedIn, TikTok, and YouTube in your browser."
        >
            <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-muted-foreground">Samples:</span>
                    {SOCIAL_COUNTER_SAMPLES.map((sample) => (
                        <Button
                            key={sample.label}
                            type="button"
                            size="sm"
                            variant="secondary"
                            onClick={() => {
                                setInput(sample.text);
                                setStatusMessage(`Loaded sample: ${sample.label}.`);
                            }}
                        >
                            <Sparkles className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                            {sample.label}
                        </Button>
                    ))}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="social-counter-input">Post or caption draft</Label>
                    <Textarea
                        id="social-counter-input"
                        value={input}
                        onChange={(e) => {
                            setInput(e.target.value);
                            setStatusMessage("");
                        }}
                        rows={7}
                        placeholder="Type or paste a post to inspect character limits across every social platform..."
                    />
                </div>

                {metrics && (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                        <div className="rounded-lg border bg-muted/30 p-3">
                            <p className="text-xs text-muted-foreground">Characters</p>
                            <p className="text-xl font-semibold tabular-nums">{metrics.rawChars.toLocaleString()}</p>
                        </div>
                        <div className="rounded-lg border bg-muted/30 p-3">
                            <p className="text-xs text-muted-foreground">No spaces</p>
                            <p className="text-xl font-semibold tabular-nums">{metrics.charsWithoutSpaces.toLocaleString()}</p>
                        </div>
                        <div className="rounded-lg border bg-muted/30 p-3">
                            <p className="text-xs text-muted-foreground">Graphemes</p>
                            <p className="text-xl font-semibold tabular-nums">{metrics.graphemes.toLocaleString()}</p>
                        </div>
                        <div className="rounded-lg border bg-muted/30 p-3">
                            <p className="text-xs text-muted-foreground">Words</p>
                            <p className="text-xl font-semibold tabular-nums">{metrics.words.toLocaleString()}</p>
                        </div>
                        <div className="rounded-lg border bg-muted/30 p-3">
                            <p className="text-xs text-muted-foreground">Hashtags / @</p>
                            <p className="text-xl font-semibold tabular-nums">
                                {metrics.hashtags.length} / {metrics.mentions.length}
                            </p>
                        </div>
                        <div className="rounded-lg border bg-muted/30 p-3">
                            <p className="text-xs text-muted-foreground">Links / UTF-8</p>
                            <p className="text-xl font-semibold tabular-nums">
                                {metrics.urls.length} / {metrics.utf8Bytes.toLocaleString()}B
                            </p>
                        </div>
                    </div>
                )}

                {evaluation.error && (
                    <div role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                        {evaluation.error}
                    </div>
                )}

                {evaluation.analysis && evaluation.analysis.warnings.length > 0 && (
                    <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-900 dark:text-amber-200">
                        {evaluation.analysis.warnings.map((warn) => (
                            <p key={warn} className="flex items-center gap-2">
                                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                                <span>{warn}</span>
                            </p>
                        ))}
                    </div>
                )}

                {evaluation.analysis && (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {evaluation.analysis.platforms.map((platform) => (
                            <div
                                key={platform.id}
                                className={`rounded-lg border p-3.5 ${
                                    platform.exceedsLimit ? "border-destructive/60 bg-destructive/5" : "bg-background"
                                }`}
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-sm font-semibold">{platform.name}</span>
                                    <span
                                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                                            platform.exceedsLimit
                                                ? "bg-destructive/15 text-destructive"
                                                : platform.crossesFold
                                                  ? "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                                                  : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                        }`}
                                    >
                                        {platform.exceedsLimit ? (
                                            <>
                                                <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                                                Over by {Math.abs(platform.remaining).toLocaleString()}
                                            </>
                                        ) : platform.crossesFold ? (
                                            <>Past {platform.previewFold} fold</>
                                        ) : (
                                            <>
                                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                                {platform.remaining.toLocaleString()} left
                                            </>
                                        )}
                                    </span>
                                </div>

                                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
                                    <div
                                        className={`h-full transition-all ${
                                            platform.exceedsLimit
                                                ? "bg-destructive"
                                                : platform.percentUsed >= 85
                                                  ? "bg-amber-500"
                                                  : "bg-primary"
                                        }`}
                                        style={{ width: `${platform.percentUsed}%` }}
                                    />
                                </div>

                                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                                    <span className="font-mono">
                                        {platform.count.toLocaleString()} / {platform.limit.toLocaleString()} {platform.unit}
                                    </span>
                                    <span>{platform.percentUsed}%</span>
                                </div>
                                <p className="mt-1 text-xs text-muted-foreground">{platform.note}</p>
                            </div>
                        ))}
                    </div>
                )}

                <div className="flex flex-wrap gap-2">
                    <Button type="button" disabled={!input} onClick={() => void copyText(input, "Copied post text.")}>
                        <Copy className="mr-1.5 h-4 w-4" aria-hidden="true" />
                        Copy text
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        disabled={!input.trim()}
                        onClick={() => void copyText(socialCharacterSummaryToText(input), "Copied multi-platform count report.")}
                    >
                        <Copy className="mr-1.5 h-4 w-4" aria-hidden="true" />
                        Copy summary
                    </Button>
                    <Button type="button" variant="outline" disabled={!input.trim()} onClick={handleDownloadReport}>
                        <Download className="mr-1.5 h-4 w-4" aria-hidden="true" />
                        Download report
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        disabled={!input}
                        onClick={() => {
                            setInput("");
                            setStatusMessage("");
                        }}
                    >
                        <RotateCcw className="mr-1.5 h-4 w-4" aria-hidden="true" />
                        Clear
                    </Button>
                </div>

                <p aria-live="polite" className="text-sm text-muted-foreground">
                    {statusMessage}
                </p>
            </div>
        </ToolFrame>
    );
}
