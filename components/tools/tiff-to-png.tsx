"use client";

import { useEffect, useRef, useState } from "react";
import { Download, ImageIcon } from "lucide-react";
import { FileDropZone } from "@/components/shared/file-drop-zone";
import { downloadBytes } from "@/components/offline/download";
import { Button } from "@/components/ui/button";
import { ToolFrame } from "@/components/tools/_frame";
import { decodeTiff, encodePng, pngNameForTiff } from "@/lib/tiff-to-png";

interface Converted {
    fileName: string;
    png: Uint8Array;
    width: number;
    height: number;
    previewUrl: string;
}

export function TiffToPngPage() {
    const [converted, setConverted] = useState<Converted | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const previewUrl = useRef<string | null>(null);

    const clearPreview = () => {
        if (previewUrl.current) URL.revokeObjectURL(previewUrl.current);
        previewUrl.current = null;
    };

    useEffect(
        () => () => {
            if (previewUrl.current) URL.revokeObjectURL(previewUrl.current);
        },
        [],
    );

    const load = async (file: File) => {
        setError(null);
        setConverted(null);
        clearPreview();
        setBusy(true);
        try {
            const bytes = new Uint8Array(await file.arrayBuffer());
            const { width, height, rgba } = decodeTiff(bytes);
            const png = encodePng(rgba, width, height);
            const url = URL.createObjectURL(new Blob([png as BlobPart], { type: "image/png" }));
            previewUrl.current = url;
            setConverted({ fileName: pngNameForTiff(file.name), png, width, height, previewUrl: url });
        } catch (caught) {
            setError(
                caught instanceof Error
                    ? caught.message
                    : "Could not read this TIFF file. Choose a .tif or .tiff file and try again.",
            );
        } finally {
            setBusy(false);
        }
    };

    return (
        <ToolFrame
            name="TIFF To PNG"
            description="Convert a TIFF image to PNG in this tab. The file is decoded locally — nothing is uploaded — and transparency is preserved."
        >
            <div className="space-y-5">
                <FileDropZone
                    accept="image/tiff,.tif,.tiff"
                    multiple={false}
                    className="max-w-none"
                    label="Drop a TIFF image to convert it"
                    description="Uncompressed or PackBits TIFF (.tif/.tiff), 1, 8 or 16-bit, grayscale, RGB or palette. The PNG is created on this device."
                    chooseLabel="Choose a TIFF file"
                    onFile={(file) => void load(file)}
                />

                {busy ? <p className="text-sm text-muted-foreground">Converting TIFF…</p> : null}
                {error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                ) : null}

                {!converted && !busy ? (
                    <div className="rounded-xl border border-dashed p-8 text-center">
                        <ImageIcon className="mx-auto size-8 text-muted-foreground" aria-hidden />
                        <p className="mt-2 font-semibold">No TIFF converted yet</p>
                        <p className="text-sm text-muted-foreground">
                            Drop a TIFF above to preview the PNG here, then download it. If your file uses LZW
                            compression or tiles, save it again as uncompressed or PackBits TIFF first.
                        </p>
                    </div>
                ) : null}

                {converted ? (
                    <div className="space-y-4">
                        {/* eslint-disable-next-line @next/next/no-img-element -- local object URL preview of the converted PNG */}
                        <img
                            src={converted.previewUrl}
                            alt={`PNG preview converted from ${converted.fileName}`}
                            className="mx-auto max-h-[480px] w-auto max-w-full rounded-lg border object-contain"
                        />
                        <div
                            aria-live="polite"
                            className="flex flex-wrap items-center justify-center gap-3 rounded-xl border bg-muted/40 p-4"
                        >
                            <div className="text-center sm:text-left">
                                <p className="break-all font-mono text-sm font-semibold tracking-tight">{converted.fileName}</p>
                                <p className="text-xs text-muted-foreground">
                                    {converted.width} × {converted.height}px · PNG · {converted.png.byteLength.toLocaleString()} bytes
                                </p>
                            </div>
                            <Button
                                type="button"
                                size="sm"
                                onClick={() => downloadBytes(converted.png, converted.fileName, "image/png")}
                            >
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
