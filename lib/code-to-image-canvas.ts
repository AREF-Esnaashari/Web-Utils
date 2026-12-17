import {
    buildCodeImageFilename,
    computeCodeImageLayout,
    getCodeFont,
    validateCodeToImageOptions,
    type CodeExportFormat,
    type CodeExportScale,
    type CodeImageLayout,
    type CodeTokenRun,
    type CodeToImageOptions,
} from "@/lib/code-to-image";

function roundRectPath(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
): void {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
}

function paintCanvasBackground(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    layout: CodeImageLayout,
    flattenOpaque: boolean,
): void {
    const { background, theme } = layout;
    if (background.stops.length === 0) {
        if (flattenOpaque) {
            ctx.fillStyle = theme.windowBg;
            ctx.fillRect(0, 0, width, height);
        }
        return;
    }
    if (background.stops.length === 1) {
        ctx.fillStyle = background.stops[0];
        ctx.fillRect(0, 0, width, height);
        return;
    }

    const rad = ((background.angle - 90) * Math.PI) / 180;
    const dx = Math.cos(rad) * width * 0.5;
    const dy = Math.sin(rad) * height * 0.5;
    const cx = width * 0.5;
    const cy = height * 0.5;
    const gradient = ctx.createLinearGradient(cx - dx, cy - dy, cx + dx, cy + dy);
    background.stops.forEach((stop, i) => {
        gradient.addColorStop(i / (background.stops.length - 1), stop);
    });
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
}

/** Measure exact single-character advance in browser Canvas 2D so columns never drift. */
export function measureCanvasCharWidth(fontFamily: string, fontSize: number): number | undefined {
    if (typeof document === "undefined") return undefined;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;
    ctx.font = `${fontSize}px ${fontFamily}`;
    const sample = "0000000000";
    const width = ctx.measureText(sample).width;
    return width > 0 ? width / sample.length : undefined;
}

export function renderCodeToCanvas(
    canvas: HTMLCanvasElement,
    code: string,
    rawOptions: Partial<CodeToImageOptions>,
    tokenizedLines?: CodeTokenRun[][],
    opts: { pixelScale?: number; flattenTransparent?: boolean } = {},
): CodeImageLayout {
    const options = validateCodeToImageOptions(rawOptions);
    const scale = opts.pixelScale ?? 1;
    const measured = measureCanvasCharWidth(
        getCodeFont(options.fontFamilyId).family,
        options.fontSize,
    );
    const layout = computeCodeImageLayout(code, options, tokenizedLines, measured);

    canvas.width = Math.round(layout.width * scale);
    canvas.height = Math.round(layout.height * scale);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
        throw new Error("Could not initialize the browser 2D canvas context.");
    }

    ctx.save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(scale, scale);

    paintCanvasBackground(ctx, layout.width, layout.height, layout, Boolean(opts.flattenTransparent));

    const {
        windowX,
        windowY,
        windowW,
        windowH,
        chromeH,
        innerPadX,
        innerPadY,
        gutterW,
        fontSize,
        lineHeight,
        charWidth,
        borderRadius,
        theme,
        background,
        font,
        lines,
        footerH,
        width,
        height,
    } = layout;

    // Outer window shadow
    ctx.save();
    if (options.dropShadow) {
        ctx.shadowColor = "rgba(0, 0, 0, 0.38)";
        ctx.shadowBlur = 40;
        ctx.shadowOffsetY = 18;
    }
    ctx.fillStyle = theme.windowBg;
    roundRectPath(ctx, windowX, windowY, windowW, windowH, borderRadius);
    ctx.fill();
    ctx.restore();

    // Crisp border
    ctx.save();
    ctx.lineWidth = 1;
    ctx.strokeStyle = theme.borderColor;
    roundRectPath(ctx, windowX, windowY, windowW, windowH, borderRadius);
    ctx.stroke();
    ctx.restore();

    // Clipped window contents
    ctx.save();
    roundRectPath(ctx, windowX, windowY, windowW, windowH, borderRadius);
    ctx.clip();

    ctx.fillStyle = theme.windowBg;
    ctx.fillRect(windowX, windowY, windowW, windowH);

    if (chromeH > 0) {
        ctx.fillStyle = theme.chromeBg;
        ctx.fillRect(windowX, windowY, windowW, chromeH);

        if (options.windowStyle === "mac") {
            const cy = windowY + chromeH / 2;
            const dots = ["#ff5f57", "#febc2e", "#28c840"];
            dots.forEach((color, i) => {
                ctx.beginPath();
                ctx.fillStyle = color;
                ctx.arc(windowX + 20 + i * 18, cy, 6, 0, Math.PI * 2);
                ctx.fill();
            });
        }

        if (options.fileName) {
            ctx.font = `12px ${font.family}`;
            ctx.fillStyle = theme.lineNumber;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(options.fileName, windowX + windowW / 2, windowY + chromeH / 2);
        }
    }

    const codeStartY = windowY + chromeH + innerPadY;
    const codeX = windowX + innerPadX + gutterW;
    const gutterRightX = windowX + innerPadX + gutterW - Math.round(charWidth * 1.4);
    const baselineY = Math.round(fontSize * 1.05);

    ctx.font = `${fontSize}px ${font.family}`;
    ctx.textBaseline = "alphabetic";

    lines.forEach((line, idx) => {
        const y = codeStartY + idx * lineHeight;
        if (line.highlighted) {
            ctx.fillStyle = theme.highlightLineBg;
            ctx.fillRect(windowX, y, windowW, lineHeight);
        }
        if (options.showLineNumbers && line.displayedLineNumber !== null) {
            ctx.textAlign = "right";
            ctx.fillStyle = theme.lineNumber;
            ctx.fillText(String(line.displayedLineNumber), gutterRightX, y + baselineY);
        }
        ctx.textAlign = "left";
        let cursorX = codeX;
        for (const run of line.runs) {
            ctx.fillStyle = run.color;
            ctx.fillText(run.text, cursorX, y + baselineY);
            cursorX += typeof ctx.measureText === "function"
                ? ctx.measureText(run.text).width
                : run.text.length * charWidth;
        }
    });

    ctx.restore();

    if (footerH > 0 && options.watermark) {
        ctx.font = `11px ${font.family}`;
        ctx.fillStyle =
            background.id === "paper" ? "#475569" : theme.isDark ? "rgba(255,255,255,0.75)" : "#334155";
        ctx.textAlign = "right";
        ctx.textBaseline = "alphabetic";
        ctx.fillText(
            options.watermark,
            width - options.padding,
            height - Math.max(8, Math.round(options.padding * 0.3)),
        );
    }

    ctx.restore();
    return layout;
}

export interface ExportedCodeImage {
    bytes: Uint8Array;
    mime: string;
    fileName: string;
    width: number;
    height: number;
}

const MIME_FOR_FORMAT: Record<CodeExportFormat, string> = {
    png: "image/png",
    webp: "image/webp",
    jpeg: "image/jpeg",
    svg: "image/svg+xml",
};

export async function exportRasterCodeImage(
    code: string,
    options: CodeToImageOptions,
    tokenizedLines: CodeTokenRun[][] | undefined,
    scale: CodeExportScale,
): Promise<ExportedCodeImage> {
    const format = options.format === "svg" ? "png" : options.format;
    const canvas = document.createElement("canvas");
    try {
        renderCodeToCanvas(canvas, code, options, tokenizedLines, {
            pixelScale: scale,
            flattenTransparent: format === "jpeg",
        });

        const mime = MIME_FOR_FORMAT[format];
        const quality = format === "png" ? undefined : 0.94;
        const blob = await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob(
                (out) => {
                    if (out) resolve(out);
                    else reject(new Error(`Could not encode ${format.toUpperCase()} image in this browser.`));
                },
                mime,
                quality,
            );
        });

        const bytes = new Uint8Array(await blob.arrayBuffer());
        return {
            bytes,
            mime,
            fileName: buildCodeImageFilename(options.fileName, format),
            width: canvas.width,
            height: canvas.height,
        };
    } finally {
        canvas.width = 0;
        canvas.height = 0;
    }
}
