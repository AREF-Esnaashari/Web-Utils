"use client";

import { useMemo, useState } from "react";
import { FileDropZone } from "@/components/tool-kit/file-drop-zone";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
    SOCIAL_PLATFORMS,
    aspectRatioLabel,
    checkImageFit,
    filterSizes,
    parseDimensions,
    sortFits,
    type FitStatus,
    type SocialPlatform,
} from "@/lib/social-image-size-guide";

const STATUS_TEXT: Record<FitStatus, string> = {
    ready: "Ready",
    upscale: "Too small",
    crop: "Crop needed",
};

const STATUS_CLASS: Record<FitStatus, string> = {
    ready: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    upscale: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
    crop: "bg-muted text-muted-foreground",
};

/** Reads an image's pixel size in this tab; the file is never uploaded. */
async function readImageSize(file: File): Promise<{ width: number; height: number }> {
    const bitmap = await createImageBitmap(file);
    try {
        return { width: bitmap.width, height: bitmap.height };
    } finally {
        bitmap.close();
    }
}

export function SocialImageSizeGuidePage() {
    const [platform, setPlatform] = useState<SocialPlatform | "all">("all");
    const [query, setQuery] = useState("");
    const [sizeText, setSizeText] = useState("");
    const [fileName, setFileName] = useState("");
    const [fileError, setFileError] = useState("");

    const sizes = useMemo(() => filterSizes({ platform, query }), [platform, query]);
    const parsed = sizeText.trim() ? parseDimensions(sizeText) : null;
    const fits = parsed?.ok ? sortFits(checkImageFit(parsed.value, sizes)) : [];

    const onFile = async (file: File) => {
        setFileError("");
        setFileName(file.name);
        try {
            const { width, height } = await readImageSize(file);
            setSizeText(`${width}x${height}`);
        } catch {
            setSizeText("");
            setFileError(`Could not read "${file.name}" as an image. Choose a PNG, JPEG, WebP, GIF or AVIF file.`);
        }
    };

    return (
        <ToolFrame
            name="Social Image Size Guide"
            description="Recommended image sizes for Instagram, Facebook, X, LinkedIn, YouTube, Pinterest, TikTok and Threads, and a check of how your image fits each one."
        >
            <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="size-guide-platform">Platform</Label>
                        <select
                            id="size-guide-platform"
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={platform}
                            onChange={(e) => setPlatform(e.target.value as SocialPlatform | "all")}
                        >
                            <option value="all">All platforms</option>
                            {SOCIAL_PLATFORMS.map((p) => (
                                <option key={p} value={p}>
                                    {p}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="size-guide-search">Search placements</Label>
                        <input
                            id="size-guide-search"
                            type="search"
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="story, banner, 1080x1920…"
                        />
                    </div>
                </div>

                <section aria-labelledby="size-guide-check" className="space-y-3 rounded-md border p-4">
                    <h2 id="size-guide-check" className="text-sm font-semibold">
                        Check your image
                    </h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="size-guide-dimensions">Image size (width × height in pixels)</Label>
                            <input
                                id="size-guide-dimensions"
                                inputMode="numeric"
                                className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                                value={sizeText}
                                onChange={(e) => {
                                    setSizeText(e.target.value);
                                    setFileName("");
                                    setFileError("");
                                }}
                                placeholder="1080x1350"
                                aria-invalid={parsed?.ok === false}
                                aria-describedby={parsed?.ok === false ? "size-guide-dimensions-error" : undefined}
                            />
                            {fileName && parsed?.ok ? (
                                <p className="text-xs text-muted-foreground">Read from {fileName}.</p>
                            ) : null}
                        </div>
                        <FileDropZone
                            accept="image/*"
                            className="max-w-none"
                            label="Or drop an image"
                            description="Only its width and height are read, in this tab."
                            onFile={(file) => void onFile(file)}
                        />
                    </div>
                    {parsed?.ok === false ? (
                        <p id="size-guide-dimensions-error" role="alert" className="text-sm text-destructive">
                            {parsed.error}
                        </p>
                    ) : null}
                    {fileError ? (
                        <p role="alert" className="text-sm text-destructive">
                            {fileError}
                        </p>
                    ) : null}
                    {parsed?.ok ? (
                        <div aria-live="polite" className="space-y-2">
                            <p className="text-sm">
                                Your image: {parsed.value.width} × {parsed.value.height} px ({aspectRatioLabel(parsed.value.width, parsed.value.height)})
                            </p>
                            {fits.length === 0 ? (
                                <p className="text-sm text-muted-foreground">No placements match the platform and search above.</p>
                            ) : (
                                <ul className="divide-y rounded-md border text-sm">
                                    {fits.map((fit) => (
                                        <li key={fit.size.id} className="flex flex-wrap items-center justify-between gap-2 p-2">
                                            <span>
                                                {fit.size.platform} — {fit.size.placement}{" "}
                                                <span className="text-muted-foreground">
                                                    ({fit.size.width} × {fit.size.height})
                                                </span>
                                            </span>
                                            <span className="flex items-center gap-2">
                                                {fit.status === "crop" ? (
                                                    <span className="text-muted-foreground">
                                                        crop to {fit.crop.width} × {fit.crop.height}
                                                        {fit.enoughPixels ? "" : ", then too small"}
                                                    </span>
                                                ) : null}
                                                <span className={`rounded px-2 py-0.5 text-xs font-medium ${STATUS_CLASS[fit.status]}`}>
                                                    {STATUS_TEXT[fit.status]}
                                                </span>
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ) : null}
                </section>

                <Table aria-label="Recommended social image sizes">
                    <TableCaption>
                        {sizes.length} placement{sizes.length === 1 ? "" : "s"}. Sizes in pixels; platforms change them from time to time.
                    </TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Platform</TableHead>
                            <TableHead>Placement</TableHead>
                            <TableHead>Size</TableHead>
                            <TableHead>Ratio</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sizes.map((size) => (
                            <TableRow key={size.id}>
                                <TableCell>{size.platform}</TableCell>
                                <TableCell>
                                    {size.placement}
                                    {size.note ? <span className="block text-xs text-muted-foreground">{size.note}</span> : null}
                                </TableCell>
                                <TableCell className="whitespace-nowrap">
                                    {size.width} × {size.height}
                                </TableCell>
                                <TableCell>{aspectRatioLabel(size.width, size.height)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </ToolFrame>
    );
}
