"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Check, CheckCircle2, Copy, Download, RotateCcw, Sparkles } from "lucide-react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    PLATFORM_LIMITS,
    THREAD_SPLITTER_SAMPLES,
    splitIntoThread,
    type NumberingPosition,
    type SplitStrategy,
    type ThreadPlatform,
} from "@/lib/thread-splitter";

const SELECT_CLASS =
    "block w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Interactive browser-local social thread splitter and character checker. */
export function ThreadSplitterPage() {
    const [input, setInput] = useState(THREAD_SPLITTER_SAMPLES[0].text);
    const [platform, setPlatform] = useState<ThreadPlatform>("x");
    const [customLimitInput, setCustomLimitInput] = useState("280");
    const [numbering, setNumbering] = useState<NumberingPosition>("end");
    const [strategy, setStrategy] = useState<SplitStrategy>("smart");
    const [preserveLineBreaks, setPreserveLineBreaks] = useState(true);
    const [countXUrlsAs23, setCountXUrlsAs23] = useState(true);
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
    const [statusMessage, setStatusMessage] = useState("");

    const evaluation = useMemo(() => {
        if (!input.trim()) {
            return { result: null, error: null as string | null };
        }
        try {
            let maxChars: number | undefined;
            if (platform === "custom") {
                const parsed = Number(customLimitInput.trim());
                if (!Number.isInteger(parsed)) {
                    return { result: null, error: "Custom character limit must be a whole number (40–10,000)." };
                }
                maxChars = parsed;
            }
            const result = splitIntoThread(input, {
                platform,
                maxChars,
                numbering,
                strategy,
                preserveLineBreaks,
                countXUrlsAs23: platform === "x" ? countXUrlsAs23 : false,
            });
            return { result, error: null as string | null };
        } catch (err) {
            return {
                result: null,
                error: err instanceof Error ? err.message : "Could not split text into thread posts.",
            };
        }
    }, [input, platform, customLimitInput, numbering, strategy, preserveLineBreaks, countXUrlsAs23]);

    const copyText = async (text: string, message: string, index: number | null = null) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedIndex(index);
            setStatusMessage(message);
        } catch {
            setStatusMessage("Clipboard access blocked. Select the text and copy manually.");
        }
    };

    const handleDownload = () => {
        if (!evaluation.result?.joined) return;
        const blob = new Blob([evaluation.result.joined], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = "thread-posts.txt";
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        URL.revokeObjectURL(url);
        setStatusMessage("Downloaded thread-posts.txt.");
    };

    const handleClear = () => {
        setInput("");
        setCopiedIndex(null);
        setStatusMessage("");
    };

    return (
        <ToolFrame
            name="Thread Splitter"
            description="Split long posts into numbered thread chunks sized for X/Twitter, Bluesky, Threads, Mastodon, or any custom limit — stays on your device."
        >
            <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-muted-foreground">Samples:</span>
                    {THREAD_SPLITTER_SAMPLES.map((sample) => (
                        <Button
                            key={sample.label}
                            type="button"
                            size="sm"
                            variant="secondary"
                            onClick={() => {
                                setInput(sample.text);
                                setCopiedIndex(null);
                                setStatusMessage(`Loaded sample: ${sample.label}.`);
                            }}
                        >
                            <Sparkles className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                            {sample.label}
                        </Button>
                    ))}
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="thread-source-input">Long-form draft</Label>
                        <span className="text-xs text-muted-foreground">{input.length.toLocaleString()} raw chars</span>
                    </div>
                    <Textarea
                        id="thread-source-input"
                        value={input}
                        onChange={(e) => {
                            setInput(e.target.value);
                            setCopiedIndex(null);
                            setStatusMessage("");
                        }}
                        rows={7}
                        placeholder="Paste an article, notes, or draft thread (use --- on its own line for forced splits)..."
                    />
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-1.5">
                        <Label htmlFor="thread-platform">Platform limit</Label>
                        <select
                            id="thread-platform"
                            value={platform}
                            onChange={(e) => setPlatform(e.target.value as ThreadPlatform)}
                            className={SELECT_CLASS}
                        >
                            {(Object.keys(PLATFORM_LIMITS) as Array<keyof typeof PLATFORM_LIMITS>).map((key) => (
                                <option key={key} value={key}>
                                    {PLATFORM_LIMITS[key].label}
                                </option>
                            ))}
                            <option value="custom">Custom limit</option>
                        </select>
                    </div>

                    {platform === "custom" && (
                        <div className="space-y-1.5">
                            <Label htmlFor="thread-custom-limit">Max characters per post</Label>
                            <Input
                                id="thread-custom-limit"
                                type="number"
                                min={40}
                                max={10000}
                                value={customLimitInput}
                                onChange={(e) => setCustomLimitInput(e.target.value)}
                            />
                        </div>
                    )}

                    <div className="space-y-1.5">
                        <Label htmlFor="thread-numbering">Post numbering</Label>
                        <select
                            id="thread-numbering"
                            value={numbering}
                            onChange={(e) => setNumbering(e.target.value as NumberingPosition)}
                            className={SELECT_CLASS}
                        >
                            <option value="end">At end (1/N)</option>
                            <option value="start">At start (1/N)</option>
                            <option value="none">No numbering</option>
                        </select>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="thread-strategy">Split mode</Label>
                        <select
                            id="thread-strategy"
                            value={strategy}
                            onChange={(e) => setStrategy(e.target.value as SplitStrategy)}
                            className={SELECT_CLASS}
                        >
                            <option value="smart">Smart (sentences + ---)</option>
                            <option value="paragraph">New post per paragraph</option>
                            <option value="manual">Manual --- markers only</option>
                        </select>
                    </div>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    <label className="inline-flex cursor-pointer items-center gap-2">
                        <input
                            type="checkbox"
                            checked={preserveLineBreaks}
                            onChange={(e) => setPreserveLineBreaks(e.target.checked)}
                            className="h-4 w-4 rounded border-input"
                        />
                        Preserve paragraph &amp; list breaks
                    </label>
                    {platform === "x" && (
                        <label className="inline-flex cursor-pointer items-center gap-2">
                            <input
                                type="checkbox"
                                checked={countXUrlsAs23}
                                onChange={(e) => setCountXUrlsAs23(e.target.checked)}
                                className="h-4 w-4 rounded border-input"
                            />
                            Count URLs as 23 chars (t.co)
                        </label>
                    )}
                </div>

                {evaluation.error && (
                    <div role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                        {evaluation.error}
                    </div>
                )}

                {evaluation.result && (
                    <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted/30 px-3 py-2 text-xs">
                            <span className="font-medium text-foreground">
                                {evaluation.result.posts.length} {evaluation.result.posts.length === 1 ? "post" : "posts"} ·{" "}
                                {evaluation.result.totalChars.toLocaleString()} total chars · limit {evaluation.result.limit}
                            </span>
                            {evaluation.result.overLimitCount === 0 ? (
                                <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-300">
                                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    All posts within limit
                                </span>
                            ) : (
                                <span className="inline-flex items-center gap-1 font-medium text-destructive">
                                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                                    {evaluation.result.overLimitCount} manual post exceeds {evaluation.result.limit} chars
                                </span>
                            )}
                        </div>

                        <div className="space-y-3">
                            {evaluation.result.posts.map((post) => (
                                <article
                                    key={post.index}
                                    className={`rounded-lg border p-3.5 ${
                                        post.exceedsLimit ? "border-destructive/60 bg-destructive/5" : "bg-background"
                                    }`}
                                >
                                    <div className="mb-2 flex items-center justify-between gap-2">
                                        <span className="text-xs font-semibold text-muted-foreground">
                                            Post {post.index} of {post.total}
                                        </span>
                                        <div className="flex items-center gap-2">
                                            <span
                                                className={`font-mono text-xs ${
                                                    post.exceedsLimit ? "font-semibold text-destructive" : "text-muted-foreground"
                                                }`}
                                            >
                                                {post.length}/{evaluation.result?.limit}
                                            </span>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                onClick={() =>
                                                    void copyText(
                                                        post.text,
                                                        `Copied post ${post.index} of ${post.total}.`,
                                                        post.index,
                                                    )
                                                }
                                            >
                                                {copiedIndex === post.index ? (
                                                    <Check className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                                                ) : (
                                                    <Copy className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                                                )}
                                                {copiedIndex === post.index ? "Copied" : "Copy"}
                                            </Button>
                                        </div>
                                    </div>
                                    <p className="whitespace-pre-wrap text-sm leading-relaxed">{post.text}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                )}

                <div className="flex flex-wrap gap-2">
                    <Button
                        type="button"
                        disabled={!evaluation.result?.joined}
                        onClick={() =>
                            evaluation.result &&
                            void copyText(evaluation.result.joined, "Copied full thread (separated by ---).", -1)
                        }
                    >
                        <Copy className="mr-1.5 h-4 w-4" aria-hidden="true" />
                        Copy all posts
                    </Button>
                    <Button type="button" variant="outline" disabled={!evaluation.result?.joined} onClick={handleDownload}>
                        <Download className="mr-1.5 h-4 w-4" aria-hidden="true" />
                        Download .txt
                    </Button>
                    <Button type="button" variant="outline" disabled={!input} onClick={handleClear}>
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
