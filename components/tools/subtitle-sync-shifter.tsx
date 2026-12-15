"use client";

import { useMemo, useRef, useState } from "react";
import { AlertCircle, Download, RotateCcw, Wand2 } from "lucide-react";
import { FileDropZone } from "@/components/shared/file-drop-zone";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadBytes } from "@/components/offline/download";
import {
    alignSubtitlesToFirstCue,
    detectSubtitleFormat,
    formatOffset,
    parseClockInput,
    shiftSubtitles,
    SubtitleSyncError,
    type ShiftResult,
    type SubtitleFormat,
} from "@/lib/subtitle-sync";

const EXAMPLE = [
    "1",
    "00:00:01,000 --> 00:00:03,500",
    "Welcome to Subtitle Sync Shifter.",
    "",
    "2",
    "00:00:04,000 --> 00:00:06,250",
    "Shift every cue by a fixed offset,",
    "or line the first cue up with a target time.",
    "",
    "3",
    "00:00:07,500 --> 00:00:10,000",
    "Nothing leaves this tab.",
    "",
].join("\n");

const FORMAT_LABEL: Record<SubtitleFormat, string> = {
    srt: "SRT",
    vtt: "VTT",
    ass: "ASS/SSA",
};

const FORMAT_MIME: Record<SubtitleFormat, string> = {
    srt: "application/x-subrip",
    vtt: "text/vtt",
    ass: "text/plain",
};

export function SubtitleSyncShifterPage() {
    const [fileName, setFileName] = useState("");
    const [content, setContent] = useState("");
    const [mode, setMode] = useState<"offset" | "align">("offset");
    const [offset, setOffset] = useState("1.5");
    const [target, setTarget] = useState("00:00:00.000");
    const [clamp, setClamp] = useState(true);
    const [result, setResult] = useState<ShiftResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [dropKey, setDropKey] = useState(0);
    const loadId = useRef(0);

    const detected = useMemo(() => (content.trim() ? detectSubtitleFormat(content) : null), [content]);

    const invalidate = () => {
        loadId.current += 1;
        setResult(null);
        setError(null);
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
            if (id === loadId.current) setError("Could not read that file. Try another subtitle file.");
        }
    };

    const run = () => {
        setError(null);
        setResult(null);
        try {
            const shifted =
                mode === "offset"
                    ? shiftSubtitles(content, { offsetMs: parseClockInput(offset), clamp })
                    : alignSubtitlesToFirstCue(content, parseClockInput(target), { clamp });
            setResult(shifted);
        } catch (caught) {
            setError(
                caught instanceof SubtitleSyncError || caught instanceof Error
                    ? caught.message
                    : "Could not shift these subtitles.",
            );
        }
    };

    const download = () => {
        if (!result) return;
        const extension = result.format === "ass" && /\.ssa$/i.test(fileName) ? "ssa" : result.format;
        const base = fileName ? fileName.replace(/\.[^.]+$/, "") : "shifted-subtitles";
        downloadBytes(new TextEncoder().encode(result.text), `${base}-shifted.${extension}`, FORMAT_MIME[result.format]);
    };

    const loadExample = () => {
        invalidate();
        setFileName("example.srt");
        setContent(EXAMPLE);
        setDropKey((key) => key + 1);
    };

    const reset = () => {
        invalidate();
        setFileName("");
        setContent("");
        setDropKey((key) => key + 1);
    };

    return (
        <div className="h-full min-h-0 overflow-auto bg-background custom-scrollbar">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6 md:p-8">
                <header className="space-y-2">
                    <h1 className="text-3xl font-semibold tracking-tight">Subtitle Sync Shifter</h1>
                    <p className="text-sm text-muted-foreground">
                        Shift SRT, VTT, ASS or SSA subtitle timings to line up with your video. Everything runs in
                        this tab and files stay on your device.
                    </p>
                </header>

                <div className="space-y-6 rounded-xl border bg-card p-5 shadow-sm md:p-6">
                    <FileDropZone
                        key={dropKey}
                        accept=".srt,.vtt,.ass,.ssa,text/plain,text/vtt,application/x-subrip"
                        className="max-w-none"
                        label="Drop a subtitle file"
                        description="SRT, VTT, ASS or SSA. Nothing is uploaded."
                        chooseLabel="Choose subtitle"
                        warnBytes={5 * 1024 * 1024}
                        onFile={(file) => void loadFile(file)}
                    />

                    <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <Label htmlFor="subtitle-content">Subtitle text</Label>
                            {detected ? (
                                <span className="text-xs text-muted-foreground">{FORMAT_LABEL[detected]} detected</span>
                            ) : null}
                        </div>
                        <Textarea
                            id="subtitle-content"
                            value={content}
                            rows={8}
                            spellCheck={false}
                            placeholder="Paste SRT, VTT, ASS or SSA subtitles here, or drop a file above."
                            className="font-mono text-xs"
                            onChange={(event) => {
                                invalidate();
                                setFileName("");
                                setContent(event.target.value);
                            }}
                        />
                    </div>

                    <div className="space-y-3">
                        <div role="group" aria-label="Shift mode" className="flex flex-wrap gap-2">
                            <Button
                                type="button"
                                variant={mode === "offset" ? "default" : "outline"}
                                aria-pressed={mode === "offset"}
                                onClick={() => {
                                    setMode("offset");
                                    invalidate();
                                }}
                            >
                                Shift by offset
                            </Button>
                            <Button
                                type="button"
                                variant={mode === "align" ? "default" : "outline"}
                                aria-pressed={mode === "align"}
                                onClick={() => {
                                    setMode("align");
                                    invalidate();
                                }}
                            >
                                Align first cue
                            </Button>
                        </div>

                        {mode === "offset" ? (
                            <div className="space-y-2">
                                <Label htmlFor="subtitle-offset">Offset (seconds or timecode)</Label>
                                <Input
                                    id="subtitle-offset"
                                    value={offset}
                                    inputMode="decimal"
                                    placeholder="1.5 or 00:00:01.500"
                                    onChange={(event) => {
                                        invalidate();
                                        setOffset(event.target.value);
                                    }}
                                />
                                <p className="text-xs text-muted-foreground">
                                    Positive values delay the subtitles, negative values show them earlier.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <Label htmlFor="subtitle-target">First cue starts at</Label>
                                <Input
                                    id="subtitle-target"
                                    value={target}
                                    inputMode="decimal"
                                    placeholder="00:00:10.000"
                                    onChange={(event) => {
                                        invalidate();
                                        setTarget(event.target.value);
                                    }}
                                />
                                <p className="text-xs text-muted-foreground">
                                    Every cue moves by the same amount, so the rest of the file keeps its timing.
                                </p>
                            </div>
                        )}

                        <div className="flex items-center gap-2">
                            <Checkbox
                                id="subtitle-clamp"
                                checked={clamp}
                                onCheckedChange={(checked) => {
                                    invalidate();
                                    setClamp(checked === true);
                                }}
                            />
                            <Label htmlFor="subtitle-clamp" className="font-normal">
                                Clamp at 0:00 instead of failing on negative timestamps
                            </Label>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button type="button" disabled={!content.trim()} onClick={run}>
                            <Wand2 className="size-4" />
                            {mode === "offset" ? "Shift subtitles" : "Align subtitles"}
                        </Button>
                        <Button type="button" variant="outline" onClick={loadExample}>
                            Load example
                        </Button>
                        <Button type="button" variant="outline" onClick={reset} disabled={!content && !result}>
                            <RotateCcw className="size-4" />
                            Reset
                        </Button>
                    </div>

                    {!content.trim() ? (
                        <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                            Nothing loaded yet. Drop a subtitle file, paste subtitle text, or load the example to try
                            the shifter.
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
                                    Shifted {result.cueCount} {result.cueCount === 1 ? "cue" : "cues"} by{" "}
                                    {formatOffset(result.offsetMs)} ({FORMAT_LABEL[result.format]}).
                                    {result.clamped
                                        ? ` ${result.clamped} clamped at 0:00.`
                                        : ""}
                                    {result.dropped
                                        ? ` ${result.dropped} removed because they ended before 0:00.`
                                        : ""}
                                </p>
                                <Textarea
                                    readOnly
                                    value={result.text}
                                    rows={12}
                                    aria-label="Shifted subtitle output"
                                    className="font-mono text-xs"
                                />
                                <Button type="button" onClick={download}>
                                    <Download className="size-4" />
                                    Download {FORMAT_LABEL[result.format]}
                                </Button>
                            </div>
                        ) : null}
                    </div>
                </div>
            </div>
        </div>
    );
}
