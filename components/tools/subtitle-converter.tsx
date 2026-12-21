"use client";

import { useMemo, useRef, useState } from "react";
import { AlertCircle, ArrowRightLeft, Check, Copy, Download, RotateCcw } from "lucide-react";
import { FileDropZone } from "@/components/tool-kit/file-drop-zone";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadBytes } from "@/lib/download";
import {
    buildConvertedSubtitleFilename,
    convertSubtitles,
    detectSubtitleConversionFormat,
    SUBTITLE_FORMAT_LABEL,
    SUBTITLE_OUTPUT_EXTENSION,
    SUBTITLE_OUTPUT_FORMATS,
    SUBTITLE_OUTPUT_MIME,
    SubtitleConvertError,
    type SubtitleConvertResult,
    type SubtitleInputFormat,
    type SubtitleOutputFormat,
} from "@/lib/subtitle-converter";
import { formatClock } from "@/lib/subtitle-sync";

const EXAMPLE_SRT = [
    "1",
    "00:00:01,000 --> 00:00:03,500",
    "<i>Welcome</i> to Subtitle Converter.",
    "",
    "2",
    "00:00:04,250 --> 00:00:06,800",
    "Convert SRT, WebVTT, ASS/SSA and SBV",
    "locally in your browser.",
    "",
    "3",
    "00:00:07,500 --> 00:00:10,000",
    "Nothing leaves this device.",
    "",
].join("\n");

const SOURCE_OPTIONS: Array<{ value: SubtitleInputFormat | "auto"; label: string }> = [
    { value: "auto", label: "Auto-detect" },
    { value: "srt", label: "SRT" },
    { value: "vtt", label: "WebVTT (.vtt)" },
    { value: "ass", label: "ASS / SSA" },
    { value: "sbv", label: "SBV (YouTube)" },
];

export function SubtitleConverterPage() {
    const [fileName, setFileName] = useState("");
    const [content, setContent] = useState("");
    const [sourceFormat, setSourceFormat] = useState<SubtitleInputFormat | "auto">("auto");
    const [targetFormat, setTargetFormat] = useState<SubtitleOutputFormat>("vtt");
    const [stripTags, setStripTags] = useState(false);
    const [includeTxtTimestamps, setIncludeTxtTimestamps] = useState(false);
    const [result, setResult] = useState<SubtitleConvertResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);
    const [dropKey, setDropKey] = useState(0);
    const loadId = useRef(0);

    const detected = useMemo(
        () => (content.trim() ? detectSubtitleConversionFormat(content, fileName || undefined) : null),
        [content, fileName],
    );

    const invalidate = () => {
        loadId.current += 1;
        setResult(null);
        setError(null);
        setCopied(false);
    };

    const loadFile = async (file: File) => {
        invalidate();
        const id = loadId.current;
        try {
            const text = await file.text();
            if (id !== loadId.current) return;
            setFileName(file.name);
            setContent(text);
        } catch {
            if (id === loadId.current) {
                setError("Could not read that subtitle file. Try choosing a UTF-8 .srt, .vtt, .ass, .ssa, or .sbv file.");
            }
        }
    };

    const run = () => {
        setError(null);
        setResult(null);
        setCopied(false);
        try {
            const converted = convertSubtitles(content, {
                sourceFormat,
                targetFormat,
                stripTags,
                includeTxtTimestamps,
            });
            setResult(converted);
        } catch (caught) {
            setError(
                caught instanceof SubtitleConvertError || caught instanceof Error
                    ? caught.message
                    : "Could not convert these subtitles.",
            );
        }
    };

    const copyOutput = async () => {
        if (!result || typeof navigator === "undefined" || !navigator.clipboard) return;
        try {
            await navigator.clipboard.writeText(result.text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            setError("Clipboard access was blocked. Copy from the output box below instead.");
        }
    };

    const downloadOutput = () => {
        if (!result) return;
        const outputName = buildConvertedSubtitleFilename(fileName || "subtitles", result.targetFormat);
        downloadBytes(
            new TextEncoder().encode(result.text),
            outputName,
            SUBTITLE_OUTPUT_MIME[result.targetFormat],
        );
    };

    const loadExample = () => {
        invalidate();
        setFileName("example.srt");
        setContent(EXAMPLE_SRT);
        setSourceFormat("auto");
        setTargetFormat("vtt");
        setDropKey((key) => key + 1);
    };

    const reset = () => {
        invalidate();
        setFileName("");
        setContent("");
        setSourceFormat("auto");
        setStripTags(false);
        setIncludeTxtTimestamps(false);
        setDropKey((key) => key + 1);
    };

    return (
        <div className="h-full min-h-0 overflow-auto bg-background custom-scrollbar">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6 md:p-8">
                <header className="space-y-2">
                    <h1 className="text-3xl font-semibold tracking-tight">Subtitle Converter</h1>
                    <p className="text-sm text-muted-foreground">
                        Convert between SRT, WebVTT, ASS/SSA, YouTube SBV, and plain-text transcripts. Everything runs
                        locally in your browser and files never leave this device.
                    </p>
                </header>

                <div className="space-y-6 rounded-xl border bg-card p-5 shadow-sm md:p-6">
                    <FileDropZone
                        key={dropKey}
                        accept=".srt,.vtt,.ass,.ssa,.sbv,text/plain,text/vtt,application/x-subrip"
                        className="max-w-none"
                        label="Drop a subtitle file"
                        description="SRT, WebVTT (.vtt), ASS/SSA, or SBV. Nothing is uploaded."
                        chooseLabel="Choose subtitle"
                        warnBytes={5 * 1024 * 1024}
                        onFile={(file) => void loadFile(file)}
                    />

                    <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <Label htmlFor="subtitle-input">Subtitle text</Label>
                            <span className="text-xs text-muted-foreground">
                                {detected
                                    ? `${SUBTITLE_FORMAT_LABEL[detected]} detected`
                                    : fileName
                                      ? fileName
                                      : "Paste or drop subtitles"}
                            </span>
                        </div>
                        <Textarea
                            id="subtitle-input"
                            value={content}
                            rows={8}
                            spellCheck={false}
                            placeholder="Paste SRT, WebVTT, ASS/SSA, or SBV subtitle text here, or choose a file above."
                            className="font-mono text-xs"
                            onChange={(event) => {
                                invalidate();
                                setFileName("");
                                setContent(event.target.value);
                            }}
                        />
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        <div className="space-y-2">
                            <span className="text-sm font-medium">Input format</span>
                            <div role="group" aria-label="Input format" className="flex flex-wrap gap-2">
                                {SOURCE_OPTIONS.map((option) => (
                                    <Button
                                        key={option.value}
                                        type="button"
                                        size="sm"
                                        variant={sourceFormat === option.value ? "default" : "outline"}
                                        aria-pressed={sourceFormat === option.value}
                                        onClick={() => {
                                            setSourceFormat(option.value);
                                            invalidate();
                                        }}
                                    >
                                        {option.label}
                                    </Button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <span className="text-sm font-medium">Target format</span>
                            <div role="group" aria-label="Target format" className="flex flex-wrap gap-2">
                                {SUBTITLE_OUTPUT_FORMATS.map((fmt) => (
                                    <Button
                                        key={fmt}
                                        type="button"
                                        size="sm"
                                        variant={targetFormat === fmt ? "default" : "outline"}
                                        aria-pressed={targetFormat === fmt}
                                        onClick={() => {
                                            setTargetFormat(fmt);
                                            invalidate();
                                        }}
                                    >
                                        {SUBTITLE_FORMAT_LABEL[fmt]}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <Checkbox
                                id="subtitle-strip-tags"
                                checked={stripTags}
                                onCheckedChange={(checked) => {
                                    invalidate();
                                    setStripTags(checked === true);
                                }}
                            />
                            <Label htmlFor="subtitle-strip-tags" className="font-normal">
                                Strip styling tags (ASS <code>{"{\\...}"}</code> overrides and inline HTML/VTT tags)
                            </Label>
                        </div>

                        {targetFormat === "txt" ? (
                            <div className="flex items-center gap-2">
                                <Checkbox
                                    id="subtitle-txt-timestamps"
                                    checked={includeTxtTimestamps}
                                    onCheckedChange={(checked) => {
                                        invalidate();
                                        setIncludeTxtTimestamps(checked === true);
                                    }}
                                />
                                <Label htmlFor="subtitle-txt-timestamps" className="font-normal">
                                    Include cue timestamps in Plain Text output
                                </Label>
                            </div>
                        ) : null}
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button type="button" disabled={!content.trim()} onClick={run}>
                            <ArrowRightLeft className="size-4" />
                            Convert to .{SUBTITLE_OUTPUT_EXTENSION[targetFormat]}
                        </Button>
                        <Button type="button" variant="outline" onClick={loadExample}>
                            Load example
                        </Button>
                        <Button type="button" variant="outline" onClick={reset} disabled={!content && !result && !error}>
                            <RotateCcw className="size-4" />
                            Reset
                        </Button>
                    </div>

                    {!content.trim() ? (
                        <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                            Nothing loaded yet. Drop an `.srt`, `.vtt`, `.ass`, `.ssa`, or `.sbv` file, paste subtitle
                            cues, or click Load example to convert formats locally.
                        </p>
                    ) : null}

                    {error ? (
                        <p role="alert" className="flex items-start gap-2 text-sm text-destructive">
                            <AlertCircle className="mt-0.5 size-4 shrink-0" />
                            {error}
                        </p>
                    ) : null}

                    <div aria-live="polite">
                        {result ? (
                            <div className="space-y-3">
                                <p className="text-sm text-muted-foreground">
                                    Converted {result.cueCount} {result.cueCount === 1 ? "cue" : "cues"} from{" "}
                                    {SUBTITLE_FORMAT_LABEL[result.sourceFormat]} to{" "}
                                    {SUBTITLE_FORMAT_LABEL[result.targetFormat]}
                                    {result.firstStart !== null && result.lastEnd !== null
                                        ? ` (${formatClock(result.firstStart)} – ${formatClock(result.lastEnd)})`
                                        : ""}
                                    .{result.strippedTagCount > 0 ? ` Stripped ${result.strippedTagCount} styling tag(s).` : ""}
                                </p>
                                <Textarea
                                    readOnly
                                    value={result.text}
                                    rows={12}
                                    aria-label="Converted subtitle output"
                                    className="font-mono text-xs"
                                />
                                <div className="flex flex-wrap gap-2">
                                    <Button type="button" onClick={downloadOutput}>
                                        <Download className="size-4" />
                                        Download .{SUBTITLE_OUTPUT_EXTENSION[result.targetFormat]}
                                    </Button>
                                    <Button type="button" variant="outline" onClick={() => void copyOutput()}>
                                        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                                        {copied ? "Copied" : "Copy output"}
                                    </Button>
                                </div>
                            </div>
                        ) : null}
                    </div>
                </div>
            </div>
        </div>
    );
}
