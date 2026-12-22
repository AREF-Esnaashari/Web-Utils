"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { FileDropZone } from "@/components/tool-kit/file-drop-zone";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import { processAudio, synthesize, type AudioData, type AudioParams } from "@/lib/audio/dsp";
import { encodeWav } from "@/lib/video-converter";
import { preparePcmForMp3, type Mp3BitrateKbps } from "@/lib/video-to-mp3";
import { encodePcmToMp3 } from "@/lib/video-to-mp3/process";

export interface AudioControl {
    id: string;
    label: string;
    defaultValue: string;
    kind: "range" | "select" | "checkbox" | "text";
    min?: number;
    max?: number;
    step?: number;
    options?: { value: string; label: string }[];
    hint?: string;
}

const MAX_BYTES = 300 * 1024 * 1024;
const INPUT_CLASS =
    "block w-full rounded-md border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const BUTTON_CLASS =
    "rounded-md border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";

async function decodeFile(file: File): Promise<AudioData> {
    if (file.size > MAX_BYTES) throw new Error("Use a file under 300 MB.");
    const ctx = new AudioContext();
    try {
        const buffer = await ctx.decodeAudioData(await file.arrayBuffer());
        return { sampleRate: buffer.sampleRate, channels: Array.from({ length: buffer.numberOfChannels }, (_, c) => buffer.getChannelData(c).slice()) };
    } catch {
        throw new Error(`This browser cannot decode ${file.name}. Try MP3, WAV, M4A, OGG or FLAC.`);
    } finally {
        void ctx.close();
    }
}

function toParams(values: Record<string, string>): AudioParams {
    return Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v === "true" ? true : v === "false" ? false : /^-?\d+(\.\d+)?$/.test(v) ? Number(v) : v]));
}

function useObjectUrl(blob: Blob | null): string | null {
    const url = useMemo(() => (blob ? URL.createObjectURL(blob) : null), [blob]);
    useEffect(() => () => {
        if (url) URL.revokeObjectURL(url);
    }, [url]);
    return url;
}

function save(blob: Blob, name: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
}

const duration = (a: AudioData) => `${((a.channels[0]?.length ?? 0) / a.sampleRate).toFixed(2)} s`;

/**
 * Audio tool. "process" edits an uploaded file, "report" describes it and
 * "synth" generates a sound; DSP lives in lib/audio/dsp.ts.
 */
export function AudioTool({
    name,
    description,
    mode,
    op = "none",
    controls = [],
    report,
    defaultFormat = "wav",
    filename = "audio",
}: {
    name: string;
    description: string;
    mode: "process" | "report" | "synth";
    /** processAudio op (process mode) or synthesize kind (synth mode). */
    op?: string;
    controls?: AudioControl[];
    report?: (audio: AudioData) => string;
    defaultFormat?: "wav" | "mp3";
    filename?: string;
}) {
    const baseId = useId();
    const defaults = useMemo(() => Object.fromEntries(controls.map((c) => [c.id, c.defaultValue])), [controls]);
    const [values, setValues] = useState<Record<string, string>>(defaults);
    const [file, setFile] = useState<File | null>(null);
    const [source, setSource] = useState<AudioData | null>(null);
    const [result, setResult] = useState<AudioData | null>(null);
    const [text, setText] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [format, setFormat] = useState<"wav" | "mp3">(defaultFormat);
    const [bitrate, setBitrate] = useState(192);
    const runId = useRef(0);

    const sourceBlob = useMemo(() => (file ? file : null), [file]);
    const sourceUrl = useObjectUrl(sourceBlob);
    const resultBlob = useMemo(() => (result ? new Blob([encodeWav(result.channels, result.sampleRate) as BlobPart], { type: "audio/wav" }) : null), [result]);
    const resultUrl = useObjectUrl(resultBlob);

    const onFile = useCallback(async (f: File) => {
        setError(null);
        setResult(null);
        setText("");
        setBusy(true);
        try {
            setSource(await decodeFile(f));
            setFile(f);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setBusy(false);
        }
    }, []);

    const run = useCallback(() => {
        const id = ++runId.current;
        setBusy(true);
        setError(null);
        window.setTimeout(() => {
            try {
                if (mode === "synth") setResult(synthesize(op, toParams(values)));
                else if (source && mode === "report" && report) setText(report(source));
                else if (source) setResult(processAudio(source, op, toParams(values)));
            } catch (e) {
                if (id === runId.current) setError((e as Error).message);
            } finally {
                if (id === runId.current) setBusy(false);
            }
        }, 20);
    }, [mode, op, values, source, report]);

    useEffect(() => {
        if (mode === "report" && source) run();
    }, [mode, source, run]);

    const download = async () => {
        if (!result) return;
        const base = file ? file.name.replace(/\.[^.]+$/, "") : filename;
        const stem = mode === "synth" ? filename : `${base}-${op}`;
        if (format === "wav") return save(resultBlob!, `${stem}.wav`);
        setBusy(true);
        try {
            const pcm = preparePcmForMp3(result.channels, result.sampleRate, { bitrateKbps: bitrate as Mp3BitrateKbps, channelsMode: "auto" });
            const mp3 = await encodePcmToMp3({ channels: pcm.channels, sampleRate: pcm.sampleRate, bitrateKbps: bitrate as Mp3BitrateKbps, frameCount: pcm.frameCount, leftBuffer: pcm.leftBuffer, rightBuffer: pcm.rightBuffer });
            save(new Blob([mp3.mp3Buffer], { type: "audio/mpeg" }), `${stem}.mp3`);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setBusy(false);
        }
    };

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-5">
                {mode !== "synth" ? (
                    !file ? (
                        <FileDropZone accept="audio/*,video/*,.mp3,.wav,.m4a,.aac,.ogg,.oga,.opus,.flac,.weba,.webm" label="Drop an audio file here, or click to choose" description="MP3, WAV, M4A, OGG, FLAC and more. The file never leaves this device." onFile={(f) => void onFile(f)} />
                    ) : (
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                            <span className="truncate font-medium">{file.name}</span>
                            {source ? <span className="text-muted-foreground">{duration(source)} · {source.sampleRate} Hz · {source.channels.length === 1 ? "mono" : "stereo"}</span> : null}
                            <button type="button" className={BUTTON_CLASS} onClick={() => { setFile(null); setSource(null); setResult(null); setText(""); }}>
                                Choose another file
                            </button>
                        </div>
                    )
                ) : null}
                {sourceUrl && mode === "process" ? (
                    <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Original</p>
                        <audio controls src={sourceUrl} className="w-full" />
                    </div>
                ) : null}
                {controls.length ? (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {controls.map((c) => {
                            const id = `${baseId}-${c.id}`;
                            const v = values[c.id] ?? "";
                            const set = (nv: string) => setValues((prev) => ({ ...prev, [c.id]: nv }));
                            if (c.kind === "checkbox")
                                return (
                                    <label key={c.id} htmlFor={id} className="flex items-center gap-2 text-sm">
                                        <input id={id} type="checkbox" checked={v === "true"} onChange={(e) => set(e.target.checked ? "true" : "false")} />
                                        {c.label}
                                    </label>
                                );
                            return (
                                <div key={c.id} className="space-y-1">
                                    <Label htmlFor={id}>
                                        {c.label}
                                        {c.kind === "range" ? <span className="ml-2 font-normal text-muted-foreground">{v}</span> : null}
                                    </Label>
                                    {c.kind === "select" ? (
                                        <select id={id} className={INPUT_CLASS} value={v} onChange={(e) => set(e.target.value)}>
                                            {c.options?.map((o) => (
                                                <option key={o.value} value={o.value}>
                                                    {o.label}
                                                </option>
                                            ))}
                                        </select>
                                    ) : c.kind === "text" ? (
                                        <input id={id} className={INPUT_CLASS} value={v} onChange={(e) => set(e.target.value)} />
                                    ) : (
                                        <input id={id} type="range" className="w-full" min={c.min ?? 0} max={c.max ?? 100} step={c.step ?? 1} value={v} onChange={(e) => set(e.target.value)} />
                                    )}
                                    {c.hint ? <p className="text-xs text-muted-foreground">{c.hint}</p> : null}
                                </div>
                            );
                        })}
                    </div>
                ) : null}
                {mode !== "report" ? (
                    <button type="button" className={`${BUTTON_CLASS} font-medium`} disabled={busy || (mode === "process" && !source)} onClick={run}>
                        {busy ? "Working…" : mode === "synth" ? "Generate" : "Apply"}
                    </button>
                ) : null}
                <div aria-live="polite">
                    {error ? (
                        <p role="alert" className="text-sm text-destructive">
                            {error}
                        </p>
                    ) : null}
                </div>
                {mode === "report" && text ? (
                    <div className="space-y-2">
                        <button type="button" className={BUTTON_CLASS} onClick={() => void navigator.clipboard?.writeText(text)}>
                            Copy
                        </button>
                        <pre className="overflow-auto rounded-md border bg-muted/30 p-3 text-xs">{text}</pre>
                    </div>
                ) : null}
                {resultUrl && result ? (
                    <div className="space-y-3">
                        <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">Result · {duration(result)}</p>
                            <audio controls src={resultUrl} className="w-full" loop={mode === "synth" && op !== "speaker"} />
                        </div>
                        <div className="flex flex-wrap items-end gap-3">
                            <div className="space-y-1">
                                <Label htmlFor={`${baseId}-fmt`}>Format</Label>
                                <select id={`${baseId}-fmt`} className={INPUT_CLASS} value={format} onChange={(e) => setFormat(e.target.value as "wav" | "mp3")}>
                                    <option value="wav">WAV (lossless)</option>
                                    <option value="mp3">MP3</option>
                                </select>
                            </div>
                            {format === "mp3" ? (
                                <div className="space-y-1">
                                    <Label htmlFor={`${baseId}-br`}>Bitrate</Label>
                                    <select id={`${baseId}-br`} className={INPUT_CLASS} value={bitrate} onChange={(e) => setBitrate(Number(e.target.value))}>
                                        {[128, 192, 256, 320].map((b) => (
                                            <option key={b} value={b}>
                                                {b} kbps
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            ) : null}
                            <button type="button" className={`${BUTTON_CLASS} font-medium`} disabled={busy} onClick={() => void download()}>
                                Download {format.toUpperCase()}
                            </button>
                        </div>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
