"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Download, Film, RotateCcw, X } from "lucide-react";
import { FileDropZone } from "@/components/tool-kit/file-drop-zone";
import { OperationStatus } from "@/components/tool-kit/operation-status";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ToolFrame } from "@/components/tool-kit/frame";
import { useVideoConversion } from "@/hooks/use-video-conversion";
import { VIDEO_SIZE_WARN_BYTES, formatBytes } from "@/lib/files";
import {
    FPS_OPTIONS,
    INPUT_ACCEPT,
    OUTPUT_FORMATS,
    QUALITY_OPTIONS,
    RESOLUTION_OPTIONS,
    availableOutputFormats,
    mediaKindOf,
    validateMediaInput,
    type OutputFormatId,
    type Quality,
} from "@/lib/video-converter";

export function VideoConverterPage({
    name = "Video Converter",
    description = "Convert video files between browser-supported formats, or extract the audio track as WAV. Everything runs on this device.",
    defaultFormat = "webm",
}: { name?: string; description?: string; defaultFormat?: OutputFormatId } = {}) {
    const [file, setFile] = useState<File | null>(null);
    const [inputUrl, setInputUrl] = useState<string | null>(null);
    const inputUrlRef = useRef<string | null>(null);
    const [formats, setFormats] = useState(() => [...OUTPUT_FORMATS]);
    const [formatId, setFormatId] = useState<OutputFormatId>(defaultFormat);
    const [resolutionId, setResolutionId] = useState("original");
    const [fps, setFps] = useState(30);
    const [quality, setQuality] = useState<Quality>("balanced");
    const [keepAudio, setKeepAudio] = useState(true);

    const conversion = useVideoConversion();
    const { reset } = conversion;

    const selectedFormat = useMemo(
        () => formats.find((format) => format.id === formatId) ?? formats[0],
        [formatId, formats],
    );
    const isVideoOutput = selectedFormat?.kind === "video";
    const inputKind = file ? mediaKindOf(file) : null;
    const validation = file ? validateMediaInput(file) : null;

    useEffect(() => {
        return () => {
            if (inputUrlRef.current) URL.revokeObjectURL(inputUrlRef.current);
        };
    }, []);

    useEffect(() => {
        reset();
    }, [formatId, resolutionId, fps, quality, keepAudio, reset]);

    const chooseFile = (next: File) => {
        if (inputUrlRef.current) URL.revokeObjectURL(inputUrlRef.current);
        const url = URL.createObjectURL(next);
        inputUrlRef.current = url;
        setInputUrl(url);
        const supported = (mime: string) =>
            typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(mime);
        const nextFormats = availableOutputFormats(supported);
        setFormats(nextFormats);
        setFormatId((current) =>
            nextFormats.some((format) => format.id === current)
                ? current
                : (nextFormats[0]?.id ?? "wav"),
        );
        setFile(next);
    };

    const clearFile = () => {
        if (inputUrlRef.current) URL.revokeObjectURL(inputUrlRef.current);
        inputUrlRef.current = null;
        setInputUrl(null);
        setFile(null);
        reset();
    };

    const convert = () => {
        if (!file) return;
        const resolution = RESOLUTION_OPTIONS.find((option) => option.id === resolutionId);
        void conversion.convert(file, {
            formatId,
            maxDimension: resolution?.maxDimension ?? null,
            fps,
            quality,
            keepAudio,
        });
    };

    const busy = conversion.phase === "running";
    const statusPhase =
        conversion.phase === "running"
            ? "processing"
            : conversion.phase === "done"
              ? "completed"
              : conversion.phase === "error"
                ? "failed"
                : conversion.phase === "cancelled"
                  ? "cancelled"
                  : "idle";
    const resultIsAudio = conversion.result?.blob.type.startsWith("audio/") ?? false;

    return (
        <ToolFrame
            name={name}
            description={description}
        >
            <div className="space-y-5">
                {!file ? (
                    <FileDropZone
                        accept={INPUT_ACCEPT}
                        label="Drop a video or audio file here, or click to choose"
                        description="MP4, WebM, MOV, MP3, WAV and other formats this browser can decode. Nothing is uploaded."
                        icon={<Film className="size-8 text-muted-foreground" />}
                        warnBytes={VIDEO_SIZE_WARN_BYTES}
                        onFile={chooseFile}
                    />
                ) : (
                    <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2 rounded-lg border bg-muted/20 px-3 py-2">
                            <Film className="size-4 shrink-0 text-muted-foreground" />
                            <span className="min-w-0 flex-1 truncate text-sm font-medium">{file.name}</span>
                            <span className="text-xs tabular-nums text-muted-foreground">
                                {file.type || "unknown type"} · {formatBytes(file.size)}
                            </span>
                            <Button
                                variant="ghost"
                                size="icon-sm"
                                onClick={clearFile}
                                disabled={busy}
                                title="Remove file"
                            >
                                <X className="size-3.5" />
                                <span className="sr-only">Remove file</span>
                            </Button>
                        </div>
                        {validation ? (
                            <p className="text-sm text-destructive" role="alert">
                                {validation}
                            </p>
                        ) : null}
                        {inputUrl && inputKind === "video" ? (
                            <video
                                src={inputUrl}
                                controls
                                playsInline
                                className="max-h-64 w-full rounded-lg bg-black"
                                aria-label="Input video preview"
                            />
                        ) : null}
                        {inputUrl && inputKind === "audio" ? (
                            <audio
                                src={inputUrl}
                                controls
                                className="w-full"
                                aria-label="Input audio preview"
                            />
                        ) : null}
                    </div>
                )}

                {file ? (
                    <>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                        <Label htmlFor="vc-format">Output format</Label>
                        <Select value={formatId} onValueChange={(value) => setFormatId(value as OutputFormatId)}>
                            <SelectTrigger id="vc-format" className="w-full" disabled={busy}>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {formats.map((format) => (
                                    <SelectItem key={format.id} value={format.id}>
                                        {format.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {selectedFormat ? (
                            <p className="text-[11px] leading-snug text-muted-foreground">
                                {selectedFormat.description}
                            </p>
                        ) : null}
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="vc-resolution">Resolution</Label>
                        <Select value={resolutionId} onValueChange={setResolutionId}>
                            <SelectTrigger
                                id="vc-resolution"
                                className="w-full"
                                disabled={busy || !isVideoOutput}
                            >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {RESOLUTION_OPTIONS.map((option) => (
                                    <SelectItem key={option.id} value={option.id}>
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <p className="text-[11px] leading-snug text-muted-foreground">
                            {isVideoOutput
                                ? "Frames are scaled to fit while keeping the aspect ratio."
                                : "WAV keeps the original sample rate."}
                        </p>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="vc-fps">Frame rate</Label>
                        <Select value={String(fps)} onValueChange={(value) => setFps(Number(value))}>
                            <SelectTrigger id="vc-fps" className="w-full" disabled={busy || !isVideoOutput}>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {FPS_OPTIONS.map((option) => (
                                    <SelectItem key={option} value={String(option)}>
                                        {option} fps
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="vc-quality">Quality</Label>
                        <Select value={quality} onValueChange={(value) => setQuality(value as Quality)}>
                            <SelectTrigger id="vc-quality" className="w-full" disabled={busy || !isVideoOutput}>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {QUALITY_OPTIONS.map((option) => (
                                    <SelectItem key={option.id} value={option.id}>
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex items-center justify-between gap-4 rounded-lg border px-3 py-2 sm:col-span-2">
                        <div>
                            <Label htmlFor="vc-audio">Keep the audio track</Label>
                            <p className="text-[11px] text-muted-foreground">
                                Turn off for a silent video. WAV output is always audio.
                            </p>
                        </div>
                        <Switch
                            id="vc-audio"
                            checked={keepAudio}
                            onCheckedChange={setKeepAudio}
                            disabled={busy || !isVideoOutput}
                        />
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Button type="button" onClick={convert} disabled={!!validation || busy}>
                        <Download className="size-4" />
                        {busy ? "Converting..." : "Convert"}
                    </Button>
                    <Button type="button" variant="ghost" onClick={clearFile} disabled={busy}>
                        <RotateCcw className="size-4" />
                        Start over
                    </Button>
                </div>

                <OperationStatus
                    phase={statusPhase}
                    progress={conversion.progress ?? undefined}
                    message={conversion.message || undefined}
                    error={conversion.error ?? undefined}
                    onCancel={busy ? conversion.cancel : undefined}
                />
                    </>
                ) : null}

                <div aria-live="polite">
                    {conversion.result ? (
                        <div className="space-y-3 rounded-xl border bg-muted/10 p-4">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                    Result
                                </span>
                                <span className="min-w-0 flex-1 truncate text-sm font-medium">
                                    {conversion.result.fileName}
                                </span>
                                <span className="text-xs tabular-nums text-muted-foreground">
                                    {conversion.result.blob.type} · {formatBytes(conversion.result.blob.size)}
                                </span>
                            </div>
                            {resultIsAudio ? (
                                <audio
                                    src={conversion.result.url}
                                    controls
                                    className="w-full"
                                    aria-label="Converted audio preview"
                                />
                            ) : (
                                <video
                                    src={conversion.result.url}
                                    controls
                                    playsInline
                                    className="max-h-72 w-full rounded-lg bg-black"
                                    aria-label="Converted video preview"
                                />
                            )}
                            <Button asChild>
                                <a href={conversion.result.url} download={conversion.result.fileName}>
                                    <Download className="size-4" />
                                    Download {conversion.result.fileName}
                                </a>
                            </Button>
                        </div>
                    ) : null}
                </div>
            </div>
        </ToolFrame>
    );
}
