import {
    buildCoverFilename,
    computeCoverLayout,
    computeGradientLine,
    mimeForCoverFormat,
    resolveCoverDimensions,
    validateFacebookCoverImageFile,
    validateFacebookCoverOptions,
    wrapCoverTextLines,
    type FacebookCoverOptions,
} from "@/lib/facebook-cover-image";

export interface CoverImageSource {
    width: number;
    height: number;
    drawable: CanvasImageSource;
}

function wrapTextByCanvasWidth(
    ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
    text: string,
    maxWidth: number,
    fallbackChars: number,
): string[] {
    const trimmed = text.trim();
    if (!trimmed) return [];
    if (typeof ctx.measureText !== "function") {
        return wrapCoverTextLines(trimmed, fallbackChars);
    }

    const lines: string[] = [];
    for (const paragraph of trimmed.split(/\r?\n/)) {
        const words = paragraph.trim().split(/\s+/).filter(Boolean);
        if (words.length === 0) continue;
        let current = "";
        for (const word of words) {
            const candidate = current ? `${current} ${word}` : word;
            if (!current || ctx.measureText(candidate).width <= maxWidth) {
                current = candidate;
            } else {
                lines.push(current);
                current = word;
            }
        }
        if (current) lines.push(current);
    }
    return lines;
}

function paintBackground(
    ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
    width: number,
    height: number,
    options: FacebookCoverOptions,
): void {
    if (options.backgroundType === "gradient" && typeof ctx.createLinearGradient === "function") {
        const line = computeGradientLine(width, height, options.gradientAngle);
        const grad = ctx.createLinearGradient(line.x0, line.y0, line.x1, line.y1);
        grad.addColorStop(0, options.backgroundColor);
        grad.addColorStop(1, options.gradientEndColor);
        ctx.fillStyle = grad;
    } else {
        ctx.fillStyle = options.backgroundColor;
    }
    ctx.fillRect(0, 0, width, height);
}

function paintTextOverlay(
    ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
    width: number,
    height: number,
    options: FacebookCoverOptions,
): void {
    const hasTitle = options.title.trim().length > 0;
    const hasSubtitle = options.subtitle.trim().length > 0;
    if (!hasTitle && !hasSubtitle) return;

    const unitScale = width / 851;
    const padX = Math.round(56 * unitScale);
    const maxTextWidth = Math.max(160, width - padX * 2);
    const titleFontPx = Math.round(options.titleSize * unitScale);
    const subtitleFontPx = Math.max(12, Math.round(titleFontPx * 0.44));
    const titleLineHeight = Math.round(titleFontPx * 1.18);
    const subtitleLineHeight = Math.round(subtitleFontPx * 1.35);

    const fontStack = 'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
    ctx.textBaseline = "top";
    ctx.textAlign = options.textAlign;
    ctx.fillStyle = options.textColor;

    ctx.font = `700 ${titleFontPx}px ${fontStack}`;
    const titleLines = hasTitle ? wrapTextByCanvasWidth(ctx, options.title, maxTextWidth, 34) : [];

    ctx.font = `500 ${subtitleFontPx}px ${fontStack}`;
    const subtitleLines = hasSubtitle ? wrapTextByCanvasWidth(ctx, options.subtitle, maxTextWidth, 56) : [];

    const gap = titleLines.length > 0 && subtitleLines.length > 0 ? Math.round(12 * unitScale) : 0;
    const totalHeight =
        titleLines.length * titleLineHeight + gap + subtitleLines.length * subtitleLineHeight;

    let y = Math.round((height - totalHeight) / 2);
    const anchorX =
        options.textAlign === "left"
            ? padX
            : options.textAlign === "right"
              ? width - padX
              : Math.round(width / 2);

    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
    ctx.shadowBlur = Math.round(12 * unitScale);
    ctx.shadowOffsetY = Math.round(2 * unitScale);

    if (titleLines.length > 0) {
        ctx.font = `700 ${titleFontPx}px ${fontStack}`;
        for (const line of titleLines) {
            ctx.fillText(line, anchorX, y);
            y += titleLineHeight;
        }
        y += gap;
    }

    if (subtitleLines.length > 0) {
        ctx.globalAlpha = 0.92;
        ctx.font = `500 ${subtitleFontPx}px ${fontStack}`;
        for (const line of subtitleLines) {
            ctx.fillText(line, anchorX, y);
            y += subtitleLineHeight;
        }
    }
    ctx.restore();
}

export function renderFacebookCoverToContext(
    ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
    width: number,
    height: number,
    rawOptions: Partial<FacebookCoverOptions>,
    source?: CoverImageSource | null,
): void {
    const options = validateFacebookCoverOptions(rawOptions);
    ctx.clearRect(0, 0, width, height);
    paintBackground(ctx, width, height, options);

    if (source) {
        const layout = computeCoverLayout(source.width, source.height, width, height, options);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        if (layout.backdrop) {
            ctx.save();
            ctx.filter = "blur(24px)";
            ctx.drawImage(
                source.drawable,
                layout.backdrop.x,
                layout.backdrop.y,
                layout.backdrop.width,
                layout.backdrop.height,
            );
            ctx.restore();
            ctx.save();
            ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
            ctx.fillRect(0, 0, width, height);
            ctx.restore();
        }

        ctx.drawImage(
            source.drawable,
            layout.foreground.x,
            layout.foreground.y,
            layout.foreground.width,
            layout.foreground.height,
        );

        if (options.overlayOpacity > 0) {
            ctx.save();
            ctx.globalAlpha = options.overlayOpacity;
            ctx.fillStyle = options.overlayColor;
            ctx.fillRect(0, 0, width, height);
            ctx.restore();
        }
    }

    paintTextOverlay(ctx, width, height, options);
}

export function canvasToCoverBytes(
    canvas: HTMLCanvasElement,
    options: Pick<FacebookCoverOptions, "format" | "quality">,
): Promise<{ bytes: Uint8Array; mime: string }> {
    const mime = mimeForCoverFormat(options.format);
    const quality = options.format === "png" ? undefined : options.quality;
    return new Promise((resolve, reject) => {
        canvas.toBlob(
            (blob) => {
                if (!blob) {
                    reject(new Error(`Could not encode this cover as ${options.format.toUpperCase()}.`));
                    return;
                }
                blob.arrayBuffer().then((buffer) => resolve({ bytes: new Uint8Array(buffer), mime }), reject);
            },
            mime,
            quality,
        );
    });
}

export async function renderFacebookCoverExport(
    rawOptions: Partial<FacebookCoverOptions>,
    file?: File | null,
): Promise<{ name: string; bytes: Uint8Array; mime: string; width: number; height: number }> {
    const options = validateFacebookCoverOptions(rawOptions);
    const { width, height } = resolveCoverDimensions(options.preset, options.scale);

    if (typeof document === "undefined") {
        throw new Error("Canvas rendering is only available in the browser.");
    }

    let bitmap: ImageBitmap | undefined;
    try {
        let source: CoverImageSource | null = null;
        if (file) {
            validateFacebookCoverImageFile(file);
            if (typeof createImageBitmap !== "function") {
                throw new Error("Could not read this image. Try a PNG, JPEG or WebP file.");
            }
            try {
                bitmap = await createImageBitmap(file);
            } catch {
                throw new Error("Could not read this image. Try a PNG, JPEG or WebP file.");
            }
            source = {
                width: bitmap.width,
                height: bitmap.height,
                drawable: bitmap,
            };
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
            throw new Error("Canvas is not available in this browser.");
        }
        renderFacebookCoverToContext(ctx, width, height, options, source);
        const { bytes, mime } = await canvasToCoverBytes(canvas, options);
        const name = buildCoverFilename(file?.name ?? "facebook-cover", options.preset, width, height, options.format);
        return { name, bytes, mime, width, height };
    } finally {
        bitmap?.close();
    }
}
