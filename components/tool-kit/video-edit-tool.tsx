"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { FileDropZone } from "@/components/tool-kit/file-drop-zone";
import { ToolFrame } from "@/components/tool-kit/frame";
import { OperationStatus, type OperationPhase } from "@/components/tool-kit/operation-status";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { VideoParams } from "@/lib/video/edit";

export interface VideoControl {
    id: string;
    label: string;
    defaultValue: string;
    kind: "range" | "select" | "color" | "checkbox" | "text";
    min?: number;
    max?: number;
    step?: number;
    options?: { value: string; label: string }[];
    hint?: string;
}

export type VideoEditMode = "edit" | "merge" | "slideshow" | "audiogram";

const ACCEPT: Record<VideoEditMode, string> = {
    edit: "video/*,.mp4,.webm,.mov,.mkv,.m4v",
    merge: "video/*,.mp4,.webm,.mov,.mkv,.m4v",
    slideshow: "image/*,audio/*",
    audiogram: "audio/*,image/*,.mp3,.wav,.m4a,.ogg,.flac",
};

const DROP_TEXT: Record<VideoEditMode, string> = {
    edit: "MP4, WebM or MOV. The video never leaves this device.",
    merge: "Choose two or more videos; they play in the order chosen.",
    slideshow: "Choose images in order, plus an optional audio file for music.",
    audiogram: "Choose an audio file, plus an optional background image.",
};

const INPUT_CLASS =
    "block w-full rounded-md border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function toParams(values: Record<string, string>): VideoParams {
    return Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v === "true" ? true : v === "false" ? false : /^-?\d+(\.\d+)?$/.test(v) ? Number(v) : v]));
}

export function VideoEditTool({
    name,
    description,
    mode = "edit",
    controls = [],
    fixed = {},
    suffix = "edited",
}: {
    name: string;
    description: string;
    mode?: VideoEditMode;
    controls?: VideoControl[];
    /** Parameters every run uses (for example mute: true). */
    fixed?: VideoParams;
    suffix?: string;
}) {
    const baseId = useId();
    const defaults = useMemo(() => Object.fromEntries([...controls.map((c) => [c.id, c.defaultValue]), ["format", "mp4"]]), [controls]);
    const [values, setValues] = useState<Record<string, string>>(defaults);
    const [files, setFiles] = useState<File[]>([]);
    const [phase, setPhase] = useState<OperationPhase>("idle");
    const [progress, setProgress] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<{ url: string; name: string; size: number } | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const abortRef = useRef<AbortController | null>(null);

    useEffect(() => {
        const first = files.find((f) => f.type.startsWith("video/"));
        if (!first) return;
        const url = URL.createObjectURL(first);
        setPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [files]);

    useEffect(() => () => abortRef.current?.abort(), []);
    useEffect(() => () => void (result && URL.revokeObjectURL(result.url)), [result]);

    const run = async () => {
        if (!files.length) return;
        abortRef.current?.abort();
        const ctrl = new AbortController();
        abortRef.current = ctrl;
        setError(null);
        setResult(null);
        setPhase("processing");
        setProgress(0);
        try {
            const rec = await import("@/lib/video/record");
            const params = { ...toParams(values), ...fixed };
            const opts = { signal: ctrl.signal, onProgress: (p: number) => setProgress(p) };
            const out =
                mode === "merge" ? await rec.renderMerge(files, params, opts) : mode === "slideshow" ? await rec.renderSlideshow(files, params, opts) : mode === "audiogram" ? await rec.renderAudiogram(files, params, opts) : await rec.renderEdit(files[0], params, opts);
            const base = (files[0]?.name ?? "video").replace(/\.[^.]+$/, "");
            setResult({ url: URL.createObjectURL(out.blob), name: `${base}-${suffix}.${out.extension}`, size: out.blob.size });
            setPhase("completed");
        } catch (e) {
            if ((e as Error).name === "AbortError") setPhase("cancelled");
            else {
                setError((e as Error).message);
                setPhase("failed");
            }
        }
    };

    const reset = () => {
        abortRef.current?.abort();
        setFiles([]);
        setPreview(null);
        setResult(null);
        setPhase("idle");
        setError(null);
    };

    const multiple = mode !== "edit";

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-5">
                {!files.length ? (
                    <FileDropZone
                        accept={ACCEPT[mode]}
                        multiple={multiple}
                        label={multiple ? "Drop files here, or click to choose" : "Drop a video here, or click to choose"}
                        description={DROP_TEXT[mode]}
                        onFile={(f) => setFiles([f])}
                        onFiles={(list) => setFiles(list)}
                    />
                ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border p-3 text-sm">
                        <span className="min-w-0 break-words">
                            {files.map((f) => f.name).join(", ")} · {(files.reduce((s, f) => s + f.size, 0) / 1048576).toFixed(1)} MB
                        </span>
                        <Button type="button" variant="outline" size="sm" onClick={reset}>
                            Choose other files
                        </Button>
                    </div>
                )}

                {preview && mode === "edit" ? <video src={preview} controls className="max-h-72 w-full rounded-md border bg-black" aria-label="Original video" /> : null}

                <div className="grid gap-4 sm:grid-cols-2">
                    {controls.map((c) => {
                        const id = `${baseId}-${c.id}`;
                        const v = values[c.id] ?? c.defaultValue;
                        const set = (next: string) => setValues((cur) => ({ ...cur, [c.id]: next }));
                        if (c.kind === "checkbox")
                            return (
                                <label key={c.id} htmlFor={id} className="flex items-center gap-2 text-sm">
                                    <input id={id} type="checkbox" checked={v === "true"} onChange={(e) => set(String(e.target.checked))} />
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
                                        {(c.options ?? []).map((o) => (
                                            <option key={o.value} value={o.value}>
                                                {o.label}
                                            </option>
                                        ))}
                                    </select>
                                ) : c.kind === "color" ? (
                                    <input id={id} type="color" className="h-9 w-16 rounded border bg-background" value={v} onChange={(e) => set(e.target.value)} />
                                ) : c.kind === "range" ? (
                                    <input id={id} type="range" className="w-full" min={c.min} max={c.max} step={c.step ?? 1} value={v} onChange={(e) => set(e.target.value)} />
                                ) : (
                                    <input id={id} className={INPUT_CLASS} value={v} onChange={(e) => set(e.target.value)} />
                                )}
                                {c.hint ? <p className="text-xs text-muted-foreground">{c.hint}</p> : null}
                            </div>
                        );
                    })}
                    <div className="space-y-1">
                        <Label htmlFor={`${baseId}-format`}>Output</Label>
                        <select id={`${baseId}-format`} className={INPUT_CLASS} value={values.format} onChange={(e) => setValues((cur) => ({ ...cur, format: e.target.value }))}>
                            <option value="mp4">MP4 (falls back to WebM)</option>
                            <option value="webm">WebM</option>
                        </select>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2">
                    <Button type="button" onClick={() => void run()} disabled={!files.length || phase === "processing"}>
                        {phase === "processing" ? "Rendering…" : "Render video"}
                    </Button>
                    {phase === "processing" ? (
                        <Button type="button" variant="outline" onClick={() => abortRef.current?.abort()}>
                            Cancel
                        </Button>
                    ) : null}
                </div>
                <p className="text-xs text-muted-foreground">Rendering plays the video in real time inside this tab, so keep the tab visible until it finishes.</p>

                <OperationStatus phase={phase} progress={progress ?? undefined} message={phase === "processing" ? "Rendering in real time" : ""} error={error ?? undefined} onCancel={() => abortRef.current?.abort()} onRetry={() => void run()} />

                {result ? (
                    <div className="space-y-2">
                        <video src={result.url} controls className="max-h-80 w-full rounded-md border bg-black" aria-label="Result video" />
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                            <a href={result.url} download={result.name} className="rounded-md border px-3 py-1.5 font-medium hover:bg-muted">
                                Download {result.name}
                            </a>
                            <span className="text-muted-foreground">{(result.size / 1048576).toFixed(2)} MB</span>
                        </div>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
