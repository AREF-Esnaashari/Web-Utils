"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeftRight, Download, Images, X } from "lucide-react";
import { FileDropZone } from "@/components/shared/file-drop-zone";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { downloadBytes } from "@/components/offline/download";
import { ToolFrame } from "@/components/tools/_frame";
import { formatBytes } from "@/lib/files";
import { COMBINE_MODES, combineOptionsFromFields, planCombine, type CombineImageSize, type CombineMode } from "@/lib/image-combine";
import { imageCombiner } from "@/lib/tools/image";

interface Entry {
    file: File;
    url: string;
    size: CombineImageSize | null;
}

interface Result {
    name: string;
    url: string;
    bytes: Uint8Array;
    mime: string;
    width: number;
    height: number;
}

function loadSize(url: string): Promise<CombineImageSize> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
        img.onerror = () => reject(new Error("Could not read an image. Try PNG, JPEG or WebP files."));
        img.src = url;
    });
}

export function ImageCombinerPage() {
    const [entries, setEntries] = useState<Entry[]>([]);
    const [mode, setMode] = useState<CombineMode>("side-by-side");
    const [gap, setGap] = useState("0");
    const [opacity, setOpacity] = useState("50");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<Result | null>(null);
    const entriesRef = useRef<Entry[]>([]);
    const resultUrlRef = useRef<string | null>(null);

    const clearResult = useCallback(() => {
        if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
        resultUrlRef.current = null;
        setResult(null);
    }, []);

    useEffect(() => {
        entriesRef.current = entries;
    }, [entries]);

    useEffect(
        () => () => {
            for (const entry of entriesRef.current) URL.revokeObjectURL(entry.url);
            if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
        },
        [],
    );

    const addFiles = useCallback(
        (files: File[]) => {
            clearResult();
            setError(null);
            const images = files.filter((file) => file.type.startsWith("image/") || /\.(png|jpe?g|webp|gif|bmp|avif)$/i.test(file.name));
            const room = Math.max(0, 2 - entriesRef.current.length);
            const added = images.slice(0, room).map((file) => ({ file, url: URL.createObjectURL(file), size: null }));
            if (images.length < files.length) setError("Only image files can be combined. Other files were skipped.");
            else if (images.length > room) setError("Image Combiner joins two images. Remove one to add another.");
            const next = [...entriesRef.current, ...added];
            entriesRef.current = next;
            setEntries(next);
        },
        [clearResult],
    );

    useEffect(() => {
        const missing = entries.filter((entry) => !entry.size);
        if (!missing.length) return;
        let cancelled = false;
        void Promise.all(
            missing.map(async (entry) => {
                try {
                    return { url: entry.url, size: await loadSize(entry.url) };
                } catch {
                    return { url: entry.url, size: null };
                }
            }),
        ).then((loaded) => {
            if (cancelled) return;
            if (loaded.some((item) => !item.size)) setError("Could not read an image. Try PNG, JPEG or WebP files.");
            setEntries((current) =>
                current.map((entry) => ({ ...entry, size: entry.size ?? loaded.find((item) => item.url === entry.url)?.size ?? { width: 0, height: 0 } })),
            );
        });
        return () => {
            cancelled = true;
        };
    }, [entries]);

    const removeEntry = (index: number) => {
        clearResult();
        setError(null);
        setEntries((current) => {
            URL.revokeObjectURL(current[index]?.url ?? "");
            return current.filter((_, i) => i !== index);
        });
    };

    const swap = () => {
        clearResult();
        setEntries((current) => (current.length === 2 ? [current[1], current[0]] : current));
    };

    const fields = useMemo(() => ({ mode, gap, opacity }), [mode, gap, opacity]);

    const plan = useMemo(() => {
        if (entries.length !== 2 || entries.some((entry) => !entry.size)) return { layout: null, problem: null };
        try {
            return { layout: planCombine(entries[0].size!, entries[1].size!, combineOptionsFromFields(fields)), problem: null };
        } catch (caught) {
            return { layout: null, problem: caught instanceof Error ? caught.message : "These settings cannot be used." };
        }
    }, [entries, fields]);

    const combine = async () => {
        setError(null);
        setBusy(true);
        try {
            const output = await imageCombiner(entries.map((entry) => entry.file), fields, "");
            const file = output.files?.[0];
            if (!file) throw new Error("No image was created. Try again.");
            clearResult();
            const url = URL.createObjectURL(new Blob([file.bytes.slice().buffer], { type: file.mime }));
            resultUrlRef.current = url;
            setResult({ ...file, url, width: plan.layout?.width ?? 0, height: plan.layout?.height ?? 0 });
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Could not combine the images. Try again.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <ToolFrame
            name="Image Combiner"
            description="Join two images side by side, stacked, or as an overlay, then download one PNG. Images are combined in this tab and never uploaded."
        >
            <div className="space-y-5">
                <FileDropZone
                    accept="image/*"
                    multiple
                    className="max-w-none"
                    label={entries.length ? "Drop another image" : "Drop two images"}
                    description="PNG, JPEG or WebP. The first image goes left (or on top); the second goes right, below, or over it."
                    chooseLabel="Choose images"
                    onFile={() => undefined}
                    onFiles={addFiles}
                />

                {error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                ) : null}

                {!entries.length ? (
                    <div className="rounded-xl border border-dashed p-8 text-center">
                        <Images className="mx-auto size-8 text-muted-foreground" aria-hidden />
                        <p className="mt-2 font-semibold">No images yet</p>
                        <p className="text-sm text-muted-foreground">Add two images to combine them. A preview appears here before you download.</p>
                    </div>
                ) : (
                    <ul className="grid grid-cols-2 gap-3">
                        {entries.map((entry, index) => (
                            <li key={entry.url} className="relative rounded-lg border p-2">
                                {/* eslint-disable-next-line @next/next/no-img-element -- local object URL preview */}
                                <img src={entry.url} alt={`Image ${index + 1}: ${entry.file.name}`} className="h-28 w-full rounded object-contain" />
                                <p className="mt-1 truncate text-xs text-muted-foreground" title={entry.file.name}>
                                    {index + 1}. {entry.file.name} · {formatBytes(entry.file.size)}
                                    {entry.size?.width ? ` · ${entry.size.width}×${entry.size.height}` : ""}
                                </p>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="absolute right-1 top-1 size-7"
                                    aria-label={`Remove ${entry.file.name}`}
                                    onClick={() => removeEntry(index)}
                                >
                                    <X className="size-4" />
                                </Button>
                            </li>
                        ))}
                    </ul>
                )}

                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="space-y-2">
                        <Label htmlFor="combine-mode">Layout</Label>
                        <Select
                            value={mode}
                            onValueChange={(value) => {
                                clearResult();
                                setMode(value as CombineMode);
                            }}
                        >
                            <SelectTrigger id="combine-mode">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {COMBINE_MODES.map((option) => (
                                    <SelectItem key={option.value} value={option.value}>
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    {mode === "overlay" ? (
                        <div className="space-y-2">
                            <Label htmlFor="combine-opacity">Second image opacity (%)</Label>
                            <Input
                                id="combine-opacity"
                                type="number"
                                min={0}
                                max={100}
                                inputMode="numeric"
                                value={opacity}
                                onChange={(event) => {
                                    clearResult();
                                    setOpacity(event.target.value);
                                }}
                            />
                        </div>
                    ) : (
                        <div className="space-y-2">
                            <Label htmlFor="combine-gap">Gap between images (px)</Label>
                            <Input
                                id="combine-gap"
                                type="number"
                                min={0}
                                max={1000}
                                inputMode="numeric"
                                value={gap}
                                onChange={(event) => {
                                    clearResult();
                                    setGap(event.target.value);
                                }}
                            />
                        </div>
                    )}
                    <div className="flex items-end gap-2">
                        <Button type="button" variant="outline" disabled={entries.length !== 2} onClick={swap}>
                            <ArrowLeftRight className="size-4" />
                            Swap order
                        </Button>
                    </div>
                </div>

                {plan.problem ? <p className="text-sm text-destructive">{plan.problem}</p> : null}
                {plan.layout ? (
                    <p className="text-sm text-muted-foreground">
                        Output: {plan.layout.width}×{plan.layout.height} px PNG
                    </p>
                ) : null}

                <Button type="button" disabled={busy || entries.length !== 2 || !plan.layout} onClick={() => void combine()}>
                    <Images className="size-4" />
                    {busy ? "Combining…" : "Combine images"}
                </Button>

                {result ? (
                    <div className="space-y-3 rounded-xl border p-3">
                        {/* eslint-disable-next-line @next/next/no-img-element -- local object URL preview */}
                        <img
                            src={result.url}
                            alt={`Combined image, ${result.width}×${result.height} pixels`}
                            className="max-h-96 w-full rounded bg-[repeating-conic-gradient(#8882_0_25%,transparent_0_50%)] bg-[length:16px_16px] object-contain"
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm text-muted-foreground">
                                {result.name} · {result.width}×{result.height} px · {formatBytes(result.bytes.byteLength)}
                            </p>
                            <Button type="button" onClick={() => downloadBytes(result.bytes, result.name, result.mime)}>
                                <Download className="size-4" />
                                Download PNG
                            </Button>
                        </div>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
