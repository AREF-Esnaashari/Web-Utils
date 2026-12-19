"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, Copy, Download, RotateCcw, Sparkles } from "lucide-react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    YOUTUBE_CHAPTER_SAMPLES,
    formatTimestamp,
    formatYoutubeChapters,
    parseDurationInput,
    type ChapterSeparator,
    type TimestampFormat,
} from "@/lib/youtube-chapters-formatter";

const SELECT_CLASS =
    "block w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function formatLength(seconds: number | null): string {
    if (seconds === null) return "—";
    if (seconds < 60) return `${seconds}s`;
    return formatTimestamp(seconds, "auto", seconds >= 3600);
}

/** Interactive formatter and validator for YouTube video chapters. */
export function YoutubeChaptersFormatterPage() {
    const [input, setInput] = useState(YOUTUBE_CHAPTER_SAMPLES[0].text);
    const [separator, setSeparator] = useState<ChapterSeparator>("space");
    const [timestampFormat, setTimestampFormat] = useState<TimestampFormat>("auto");
    const [offsetInput, setOffsetInput] = useState("0");
    const [durationInput, setDurationInput] = useState(YOUTUBE_CHAPTER_SAMPLES[0].duration ?? "");
    const [sortByTimestamp, setSortByTimestamp] = useState(true);
    const [autoAddZeroChapter, setAutoAddZeroChapter] = useState(false);
    const [deduplicateTimestamps, setDeduplicateTimestamps] = useState(false);
    const [stripNumberPrefix, setStripNumberPrefix] = useState(true);
    const [statusMessage, setStatusMessage] = useState("");

    const evaluation = useMemo(() => {
        if (!input.trim()) {
            return { result: null, error: null as string | null };
        }
        try {
            const trimmedOffset = offsetInput.trim();
            let offsetSeconds = 0;
            if (trimmedOffset && trimmedOffset !== "-") {
                const parsed = Number(trimmedOffset);
                if (!Number.isInteger(parsed)) {
                    return { result: null, error: "Timestamp shift must be a whole number of seconds (for example -5 or 12)." };
                }
                offsetSeconds = parsed;
            }
            const videoDurationSeconds = durationInput.trim() ? parseDurationInput(durationInput) : null;
            const result = formatYoutubeChapters(input, {
                separator,
                timestampFormat,
                offsetSeconds,
                videoDurationSeconds,
                sortByTimestamp,
                autoAddZeroChapter,
                deduplicateTimestamps,
                stripNumberPrefix,
            });
            return { result, error: null as string | null };
        } catch (err) {
            return {
                result: null,
                error: err instanceof Error ? err.message : "Could not format chapters.",
            };
        }
    }, [
        input,
        separator,
        timestampFormat,
        offsetInput,
        durationInput,
        sortByTimestamp,
        autoAddZeroChapter,
        deduplicateTimestamps,
        stripNumberPrefix,
    ]);

    const outputText = evaluation.result?.formatted ?? "";

    const handleCopy = async () => {
        if (!outputText) return;
        try {
            await navigator.clipboard.writeText(outputText);
            setStatusMessage("Formatted chapters copied to clipboard.");
        } catch {
            setStatusMessage("Clipboard access blocked. Select the output and copy manually.");
        }
    };

    const handleDownload = () => {
        if (!outputText) return;
        const blob = new Blob([outputText], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = "youtube-chapters.txt";
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        URL.revokeObjectURL(url);
        setStatusMessage("Downloaded youtube-chapters.txt.");
    };

    const handleReset = () => {
        setInput("");
        setOffsetInput("0");
        setDurationInput("");
        setStatusMessage("");
    };

    const loadSample = (index: number) => {
        const sample = YOUTUBE_CHAPTER_SAMPLES[index];
        if (!sample) return;
        setInput(sample.text);
        setDurationInput(sample.duration ?? "");
        setOffsetInput("0");
        setStatusMessage(`Loaded sample: ${sample.label}.`);
    };

    return (
        <ToolFrame
            name="Youtube Chapters Formatter"
            description="Normalize, shift, sort, and validate YouTube video chapter timestamps against YouTube rules — runs locally in your browser."
        >
            <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-muted-foreground">Samples:</span>
                    {YOUTUBE_CHAPTER_SAMPLES.map((sample, idx) => (
                        <Button key={sample.label} type="button" size="sm" variant="secondary" onClick={() => loadSample(idx)}>
                            <Sparkles className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                            {sample.label}
                        </Button>
                    ))}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="yt-chapters-input">Raw timestamps & titles</Label>
                        <Textarea
                            id="yt-chapters-input"
                            value={input}
                            onChange={(e) => {
                                setInput(e.target.value);
                                setStatusMessage("");
                            }}
                            rows={10}
                            className="font-mono text-sm"
                            placeholder={"0:00 Intro\n01:25 Setup & requirements\n04:10 Main walkthrough"}
                        />
                        <p className="text-xs text-muted-foreground">
                            Accepts <code>0:00 Title</code>, <code>[01:23] - Title</code>, <code>1:05:30 Title</code>, or{" "}
                            <code>Title - 02:45</code>.
                        </p>
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                            <Label htmlFor="yt-chapters-output">YouTube description output</Label>
                            {evaluation.result && (
                                <span
                                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                        evaluation.result.isYoutubeValid
                                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                            : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                                    }`}
                                >
                                    {evaluation.result.isYoutubeValid ? (
                                        <>
                                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                            YouTube ready ({evaluation.result.stats.totalChapters})
                                        </>
                                    ) : (
                                        <>
                                            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                                            Needs fixes ({evaluation.result.issues.length})
                                        </>
                                    )}
                                </span>
                            )}
                        </div>
                        <Textarea
                            id="yt-chapters-output"
                            readOnly
                            value={outputText}
                            rows={10}
                            className="font-mono text-sm"
                            placeholder="Formatted chapters will appear here"
                        />
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-1.5">
                        <Label htmlFor="yt-separator">Separator</Label>
                        <select
                            id="yt-separator"
                            value={separator}
                            onChange={(e) => setSeparator(e.target.value as ChapterSeparator)}
                            className={SELECT_CLASS}
                        >
                            <option value="space">Space (0:00 Intro)</option>
                            <option value="dash">Dash (0:00 - Intro)</option>
                            <option value="pipe">Pipe (0:00 | Intro)</option>
                            <option value="emdash">Em dash (0:00 — Intro)</option>
                        </select>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="yt-ts-format">Timestamp format</Label>
                        <select
                            id="yt-ts-format"
                            value={timestampFormat}
                            onChange={(e) => setTimestampFormat(e.target.value as TimestampFormat)}
                            className={SELECT_CLASS}
                        >
                            <option value="auto">Auto (0:00 / 1:05:00)</option>
                            <option value="mmss">Zero-padded minutes (00:00)</option>
                            <option value="hhmmss">Always include hours (0:00:00)</option>
                        </select>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="yt-offset">Shift offset (seconds)</Label>
                        <Input
                            id="yt-offset"
                            type="text"
                            inputMode="numeric"
                            value={offsetInput}
                            onChange={(e) => setOffsetInput(e.target.value)}
                            placeholder="0 (e.g. -10 or +15)"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="yt-duration">Total video duration (optional)</Label>
                        <Input
                            id="yt-duration"
                            type="text"
                            value={durationInput}
                            onChange={(e) => setDurationInput(e.target.value)}
                            placeholder="e.g. 14:20 or 1:05:00"
                        />
                    </div>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    <label className="inline-flex cursor-pointer items-center gap-2">
                        <input
                            type="checkbox"
                            checked={sortByTimestamp}
                            onChange={(e) => setSortByTimestamp(e.target.checked)}
                            className="h-4 w-4 rounded border-input"
                        />
                        Sort chronologically
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-2">
                        <input
                            type="checkbox"
                            checked={autoAddZeroChapter}
                            onChange={(e) => setAutoAddZeroChapter(e.target.checked)}
                            className="h-4 w-4 rounded border-input"
                        />
                        Auto-insert 0:00 Intro if missing
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-2">
                        <input
                            type="checkbox"
                            checked={deduplicateTimestamps}
                            onChange={(e) => setDeduplicateTimestamps(e.target.checked)}
                            className="h-4 w-4 rounded border-input"
                        />
                        Drop duplicate timestamps
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-2">
                        <input
                            type="checkbox"
                            checked={stripNumberPrefix}
                            onChange={(e) => setStripNumberPrefix(e.target.checked)}
                            className="h-4 w-4 rounded border-input"
                        />
                        Strip leading list numbers (1., 02))
                    </label>
                </div>

                {evaluation.error && (
                    <div role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                        {evaluation.error}
                    </div>
                )}

                {evaluation.result && evaluation.result.issues.length > 0 && (
                    <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm">
                        <p className="font-medium text-amber-800 dark:text-amber-300">YouTube chapter checks</p>
                        <ul className="mt-1 list-disc space-y-1 pl-5 text-amber-900 dark:text-amber-200">
                            {evaluation.result.issues.map((issue, idx) => (
                                <li key={`${issue.lineNumber ?? "global"}-${idx}`}>{issue.message}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {evaluation.result && evaluation.result.chapters.length > 0 && (
                    <div className="rounded-lg border bg-muted/30 p-3">
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-1 font-medium text-foreground">
                                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                Chapter timeline ({evaluation.result.chapters.length} chapters)
                            </span>
                            {evaluation.result.stats.shortestChapterSeconds !== null && (
                                <span>Shortest interval: {formatLength(evaluation.result.stats.shortestChapterSeconds)} (min 10s required)</span>
                            )}
                        </div>
                        <div className="max-h-56 overflow-auto">
                            <table className="w-full text-left text-xs">
                                <thead>
                                    <tr className="border-b text-muted-foreground">
                                        <th className="py-1.5 pr-3 font-medium">#</th>
                                        <th className="py-1.5 pr-3 font-medium">Start</th>
                                        <th className="py-1.5 pr-3 font-medium">Title</th>
                                        <th className="py-1.5 font-medium text-right">Length</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {evaluation.result.chapters.map((ch, idx) => (
                                        <tr key={`${ch.timestamp}-${idx}`} className="border-b border-border/50 last:border-0">
                                            <td className="py-1.5 pr-3 text-muted-foreground">{idx + 1}</td>
                                            <td className="py-1.5 pr-3 font-mono">{ch.timestamp}</td>
                                            <td className="py-1.5 pr-3">{ch.title}</td>
                                            <td
                                                className={`py-1.5 text-right font-mono ${
                                                    ch.durationSeconds !== null && ch.durationSeconds < 10
                                                        ? "font-semibold text-destructive"
                                                        : "text-muted-foreground"
                                                }`}
                                            >
                                                {formatLength(ch.durationSeconds)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                <div className="flex flex-wrap gap-2">
                    <Button type="button" disabled={!outputText} onClick={() => void handleCopy()}>
                        <Copy className="mr-1.5 h-4 w-4" aria-hidden="true" />
                        Copy chapters
                    </Button>
                    <Button type="button" variant="outline" disabled={!outputText} onClick={handleDownload}>
                        <Download className="mr-1.5 h-4 w-4" aria-hidden="true" />
                        Download .txt
                    </Button>
                    <Button type="button" variant="outline" disabled={!input && !durationInput && offsetInput === "0"} onClick={handleReset}>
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
