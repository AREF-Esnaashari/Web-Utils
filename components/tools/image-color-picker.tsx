"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, Pipette } from "lucide-react";
import { FileDropZone } from "@/components/tool-kit/file-drop-zone";
import { Button } from "@/components/ui/button";
import { ToolFrame } from "@/components/tool-kit/frame";
import { averageHex, centerPixelHex, dominantHex, pixelHex } from "@/lib/image-color-picker";

interface DecodedImage {
    data: Uint8ClampedArray;
    width: number;
    height: number;
}

export function ImageColorPickerPage() {
    const [fileName, setFileName] = useState<string | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [decoded, setDecoded] = useState<DecodedImage | null>(null);
    const [hex, setHex] = useState<string | null>(null);
    const [source, setSource] = useState<string | null>(null);
    const [hoverHex, setHoverHex] = useState<string | null>(null);
    const [marker, setMarker] = useState<{ x: number; y: number } | null>(null);
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const previewUrl = useRef<string | null>(null);

    useEffect(
        () => () => {
            if (previewUrl.current) URL.revokeObjectURL(previewUrl.current);
        },
        [],
    );

    const applyHex = useCallback((nextHex: string, nextSource: string, nextMarker: { x: number; y: number } | null) => {
        setHex(nextHex);
        setSource(nextSource);
        setMarker(nextMarker);
        setCopied(false);
    }, []);

    const load = useCallback(
        async (file: File) => {
            setError(null);
            setHex(null);
            setSource(null);
            setHoverHex(null);
            setMarker(null);
            setDecoded(null);
            setFileName(file.name);
            if (previewUrl.current) URL.revokeObjectURL(previewUrl.current);
            const url = URL.createObjectURL(file);
            previewUrl.current = url;
            setPreview(url);
            setBusy(true);
            let bitmap: ImageBitmap | undefined;
            try {
                bitmap = await createImageBitmap(file);
                const canvas = document.createElement("canvas");
                canvas.width = bitmap.width;
                canvas.height = bitmap.height;
                const ctx = canvas.getContext("2d");
                if (!ctx) throw new Error("unreadable");
                ctx.drawImage(bitmap, 0, 0, bitmap.width, bitmap.height);
                const imageData = ctx.getImageData(0, 0, bitmap.width, bitmap.height);
                const image: DecodedImage = { data: imageData.data, width: bitmap.width, height: bitmap.height };
                setDecoded(image);
                applyHex(centerPixelHex(image.data, image.width, image.height), "center pixel", {
                    x: 50,
                    y: 50,
                });
            } catch {
                setPreview(null);
                setError("Could not read this image. Try a PNG, JPEG or WebP file.");
            } finally {
                bitmap?.close();
                setBusy(false);
            }
        },
        [applyHex],
    );

    const pickFromEvent = (event: React.MouseEvent<HTMLImageElement>, forHover: boolean) => {
        if (!decoded) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const fracX = (event.clientX - rect.left) / rect.width;
        const fracY = (event.clientY - rect.top) / rect.height;
        const x = Math.min(decoded.width - 1, Math.max(0, Math.floor(fracX * decoded.width)));
        const y = Math.min(decoded.height - 1, Math.max(0, Math.floor(fracY * decoded.height)));
        const picked = pixelHex(decoded.data, decoded.width, decoded.height, x, y);
        if (forHover) {
            setHoverHex(picked);
        } else {
            applyHex(picked, `pixel (${x}, ${y})`, { x: fracX * 100, y: fracY * 100 });
        }
    };

    const copyHex = async () => {
        if (!hex) return;
        try {
            await navigator.clipboard.writeText(hex);
            setCopied(true);
        } catch {
            setError("Could not copy — your browser blocked clipboard access. Select the hex value and copy it manually.");
        }
    };

    return (
        <ToolFrame
            name="Image Color Picker"
            description="Preview an image and click any pixel to get its hex colour. The image is read locally in this tab and never uploaded."
        >
            <div className="space-y-5">
                <FileDropZone
                    accept="image/*"
                    multiple={false}
                    className="max-w-none"
                    label="Drop an image to preview it"
                    description="PNG, JPEG, WebP or GIF — then click a pixel in the preview to pick its colour."
                    chooseLabel="Choose an image"
                    onFile={(file) => void load(file)}
                />

                {busy ? <p className="text-sm text-muted-foreground">Reading image…</p> : null}
                {error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                ) : null}

                {!preview && !busy ? (
                    <div className="rounded-xl border border-dashed p-8 text-center">
                        <Pipette className="mx-auto size-8 text-muted-foreground" aria-hidden />
                        <p className="mt-2 font-semibold">No image yet</p>
                        <p className="text-sm text-muted-foreground">
                            Drop an image above to see a preview here. Click any pixel in the preview to read its hex
                            value, or use the centre, average or dominant colour below.
                        </p>
                    </div>
                ) : null}

                {preview ? (
                    <div className="space-y-4">
                        <div className="relative mx-auto w-fit max-w-full">
                            {/* eslint-disable-next-line @next/next/no-img-element -- local object URL preview */}
                            <img
                                src={preview}
                                alt={fileName ? `Preview of ${fileName} — click a pixel to pick its colour` : "Image preview — click a pixel to pick its colour"}
                                className="max-h-[480px] w-auto max-w-full cursor-crosshair rounded-lg border object-contain"
                                onClick={(event) => pickFromEvent(event, false)}
                                onMouseMove={(event) => pickFromEvent(event, true)}
                                onMouseLeave={() => setHoverHex(null)}
                            />
                            {marker ? (
                                <span
                                    aria-hidden
                                    className="pointer-events-none absolute size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow ring-1 ring-black/40"
                                    style={{ left: `${marker.x}%`, top: `${marker.y}%`, backgroundColor: hex ?? "transparent" }}
                                />
                            ) : null}
                        </div>
                        {fileName ? <p className="break-all text-center text-xs text-muted-foreground">{fileName}</p> : null}
                        <p aria-live="polite" className="text-center text-sm text-muted-foreground">
                            {hoverHex ? (
                                <>
                                    Hover:{" "}
                                    <span className="font-mono font-semibold text-foreground">{hoverHex}</span> — click to
                                    pick it
                                </>
                            ) : (
                                "Click any pixel in the preview to pick its colour."
                            )}
                        </p>
                    </div>
                ) : null}

                {decoded ? (
                    <div className="flex flex-wrap items-center justify-center gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() =>
                                applyHex(
                                    centerPixelHex(decoded.data, decoded.width, decoded.height),
                                    "center pixel",
                                    { x: 50, y: 50 },
                                )
                            }
                        >
                            Centre pixel
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => applyHex(averageHex(decoded.data, decoded.width, decoded.height), "average colour", null)}
                        >
                            Average colour
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() =>
                                applyHex(dominantHex(decoded.data, decoded.width, decoded.height), "dominant colour", null)
                            }
                        >
                            Dominant colour
                        </Button>
                    </div>
                ) : null}

                {hex ? (
                    <div aria-live="polite" className="flex flex-wrap items-center justify-center gap-3 rounded-xl border bg-muted/40 p-4">
                        <span
                            aria-hidden
                            className="size-12 rounded-lg border shadow-sm"
                            style={{ backgroundColor: hex }}
                        />
                        <div className="text-center sm:text-left">
                            <p className="font-mono text-xl font-bold tracking-tight">{hex}</p>
                            <p className="text-xs text-muted-foreground">
                                {source ? `${source} · ` : ""}
                                {decoded ? `${decoded.width} × ${decoded.height}px` : ""}
                            </p>
                        </div>
                        <Button type="button" size="sm" disabled={!hex} onClick={() => void copyHex()}>
                            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                            {copied ? "Copied" : "Copy hex"}
                        </Button>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
