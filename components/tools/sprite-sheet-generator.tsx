"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Download, LayoutGrid, X } from "lucide-react";
import { FileDropZone } from "@/components/shared/file-drop-zone";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { downloadBytes } from "@/components/offline/download";
import { ToolFrame } from "@/components/tools/_frame";
import { formatBytes } from "@/lib/files";
import { computeSpriteSheetLayout, spriteSheetOptionsFromFields, type SpriteImageSize } from "@/lib/sprite-sheet";
import { spriteSheetGenerator } from "@/lib/tools/image";

interface SpriteEntry {
    file: File;
    url: string;
    size: SpriteImageSize | null;
}

interface SpriteResult {
    name: string;
    url: string;
    width: number;
    height: number;
}

function loadSize(url: string): Promise<SpriteImageSize> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
        img.onerror = () => reject(new Error("Could not read an image. Try PNG, JPEG or WebP files."));
        img.src = url;
    });
}

export function SpriteSheetGeneratorPage() {
    const [entries, setEntries] = useState<SpriteEntry[]>([]);
    const [columns, setColumns] = useState("");
    const [padding, setPadding] = useState("");
    const [margin, setMargin] = useState("");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<SpriteResult | null>(null);
    const selectionRef = useRef(0);
    const resultUrlRef = useRef<string | null>(null);

    const revokeResult = useCallback(() => {
        if (resultUrlRef.current) {
            URL.revokeObjectURL(resultUrlRef.current);
            resultUrlRef.current = null;
        }
    }, []);

    useEffect(
        () => () => {
            selectionRef.current += 1;
            revokeResult();
        },
        [revokeResult],
    );

    const clearResult = useCallback(() => {
        revokeResult();
        setResult(null);
    }, [revokeResult]);

    const selectFiles = useCallback(
        (files: File[]) => {
            const selection = ++selectionRef.current;
            setEntries((current) => {
                for (const entry of current) URL.revokeObjectURL(entry.url);
                return files.map((file) => ({ file, url: URL.createObjectURL(file), size: null }));
            });
            clearResult();
            setError(null);
            void (async () => {
                const sizes: SpriteImageSize[] = [];
                try {
                    for (const file of files) {
                        const url = URL.createObjectURL(file);
                        try {
                            sizes.push(await loadSize(url));
                        } finally {
                            URL.revokeObjectURL(url);
                        }
                    }
                } catch {
                    if (selectionRef.current === selection) {
                        setError("Could not read an image. Try PNG, JPEG or WebP files.");
                    }
                    return;
                }
                if (selectionRef.current !== selection) return;
                setEntries((current) =>
                    current.map((entry, index) => ({ ...entry, size: sizes[index] ?? entry.size })),
                );
            })();
        },
        [clearResult],
    );

    const removeEntry = useCallback(
        (index: number) => {
            selectionRef.current += 1;
            clearResult();
            setError(null);
            setEntries((current) => {
                URL.revokeObjectURL(current[index]?.url ?? "");
                return current.filter((_, entryIndex) => entryIndex !== index);
            });
        },
        [clearResult],
    );

    const fields = useMemo(() => ({ columns, padding, margin }), [columns, padding, margin]);

    const layout = useMemo(() => {
        if (!entries.length || entries.some((entry) => !entry.size)) return null;
        try {
            return computeSpriteSheetLayout(
                entries.map((entry) => entry.size as SpriteImageSize),
                spriteSheetOptionsFromFields(fields),
            );
        } catch {
            return null;
        }
    }, [entries, fields]);

    const generate = async () => {
        setError(null);
        setBusy(true);
        try {
            const output = await spriteSheetGenerator(
                entries.map((entry) => entry.file),
                fields,
                "",
            );
            const file = output.files?.[0];
            if (!file) throw new Error("No sprite sheet was created. Add an image first.");
            clearResult();
            const url = URL.createObjectURL(new Blob([file.bytes.slice().buffer], { type: file.mime }));
            resultUrlRef.current = url;
            setResult({ name: file.name, url, width: layout?.width ?? 0, height: layout?.height ?? 0 });
            downloadBytes(file.bytes, file.name, file.mime);
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Could not create the sprite sheet. Try again.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <ToolFrame
            name="Sprite Sheet Generator"
            description="Combine several images into one sprite sheet in this tab. Nothing is uploaded — the sheet is built locally and downloads as a PNG."
        >
            <div className="space-y-5">
                <FileDropZone
                    accept="image/*"
                    multiple
                    className="max-w-none"
                    label="Drop images to add to the sprite sheet"
                    description="PNG, JPEG or WebP files. They are arranged left-to-right, top-to-bottom in reading order."
                    chooseLabel="Choose images"
                    onFile={(file) => selectFiles([file])}
                    onFiles={selectFiles}
                />

                {error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                ) : null}

                {!entries.length ? (
                    <div className="rounded-xl border border-dashed p-8 text-center">
                        <LayoutGrid className="mx-auto size-8 text-muted-foreground" aria-hidden />
                        <p className="mt-2 font-semibold">No sprites yet</p>
                        <p className="text-sm text-muted-foreground">
                            Drop one or more images above to see a preview here. The sheet size, grid spacing and
                            download are generated in your browser.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                            {entries.map((entry, index) => (
                                <li key={`${entry.file.name}-${entry.file.size}-${entry.file.lastModified}-${index}`} className="relative rounded-lg border p-2">
                                    {/* eslint-disable-next-line @next/next/no-img-element -- local object URL preview */}
                                    <img
                                        src={entry.url}
                                        alt={`Sprite ${index + 1}: ${entry.file.name}`}
                                        className="h-24 w-full rounded object-contain"
                                    />
                                    <p className="mt-1 truncate text-xs text-muted-foreground" title={entry.file.name}>
                                        {entry.file.name} · {formatBytes(entry.file.size)}
                                        {entry.size ? ` · ${entry.size.width}×${entry.size.height}` : ""}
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

                        <div className="grid gap-3 sm:grid-cols-3">
                            <div className="space-y-1.5">
                                <Label htmlFor="sprite-columns">Columns (0 = automatic)</Label>
                                <Input
                                    id="sprite-columns"
                                    type="number"
                                    min={0}
                                    step={1}
                                    placeholder="Auto"
                                    value={columns}
                                    onChange={(event) => setColumns(event.target.value)}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="sprite-padding">Padding per sprite (px)</Label>
                                <Input
                                    id="sprite-padding"
                                    type="number"
                                    min={0}
                                    step={1}
                                    placeholder="4"
                                    value={padding}
                                    onChange={(event) => setPadding(event.target.value)}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="sprite-margin">Margin around sheet (px)</Label>
                                <Input
                                    id="sprite-margin"
                                    type="number"
                                    min={0}
                                    step={1}
                                    placeholder="4"
                                    value={margin}
                                    onChange={(event) => setMargin(event.target.value)}
                                />
                            </div>
                        </div>

                        <p aria-live="polite" className="text-sm text-muted-foreground">
                            {layout
                                ? `${entries.length} sprite${entries.length === 1 ? "" : "s"} in a ${layout.columns}×${layout.rows} grid — sheet ${layout.width}×${layout.height}px.`
                                : "Reading image sizes…"}
                        </p>

                        <Button type="button" disabled={busy || !layout} onClick={() => void generate()}>
                            <Download className="size-4" />
                            {busy ? "Creating sprite sheet…" : "Create sprite sheet"}
                        </Button>
                    </div>
                )}

                {result ? (
                    <div aria-live="polite" className="space-y-3 rounded-xl border bg-muted/40 p-4">
                        <p className="text-sm font-medium">
                            {result.name}
                            {result.width > 0 ? ` · ${result.width}×${result.height}px` : ""}
                        </p>
                        {/* eslint-disable-next-line @next/next/no-img-element -- local object URL preview */}
                        <img src={result.url} alt="Generated sprite sheet preview" className="max-h-[480px] w-auto max-w-full rounded-lg border object-contain" />
                        <p className="text-xs text-muted-foreground">The PNG download should have started automatically.</p>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
