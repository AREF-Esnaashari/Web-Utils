"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { JetBrains_Mono } from "next/font/google";
import { useTheme } from "next-themes";
import { Check, Copy, Download, RotateCcw, Trash2, Upload } from "lucide-react";
import { downloadBytes } from "@/components/offline/download";
import { MonacoEditor as Editor } from "@/components/shared/lazy-monaco";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useIsMobile } from "@/lib/hooks/use-mobile";
import { cn } from "@/lib/utils";
import {
    CODE_BACKGROUNDS,
    CODE_EXPORT_FORMATS,
    CODE_EXPORT_SCALES,
    CODE_FONT_FAMILIES,
    CODE_LANGUAGES,
    CODE_THEMES,
    CODE_WIDTH_MODES,
    CODE_WINDOW_STYLES,
    DEFAULT_CODE_SAMPLE,
    DEFAULT_CODE_TO_IMAGE_OPTIONS,
    MAX_BORDER_RADIUS,
    MAX_FILENAME_LENGTH,
    MAX_FONT_SIZE,
    MAX_PADDING,
    MAX_START_LINE,
    MIN_BORDER_RADIUS,
    MIN_FONT_SIZE,
    MIN_PADDING,
    MIN_START_LINE,
    buildCodeImageFilename,
    computeCodeImageLayout,
    getCodeBackground,
    getCodeFont,
    getCodeTheme,
    parseHighlightLines,
    resolveCodeLanguage,
    validateCodeInput,
    validateCodeToImageOptions,
    type CodeExportFormat,
    type CodeExportScale,
    type CodeTheme,
    type CodeToImageOptions,
    type CodeTokenRun,
    type CodeWidthMode,
    type CodeWindowStyle,
} from "@/lib/code-to-image";
import { exportRasterCodeImage, measureCanvasCharWidth, renderCodeToCanvas } from "@/lib/code-to-image-canvas";

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    display: "swap",
});

type PrismModule = typeof import("@/lib/code-to-image-prism");

const MONACO_LANGUAGE_MAP: Record<string, string> = {
    markup: "html",
    bash: "shell",
    jsx: "javascript",
    tsx: "typescript",
};

const FORMAT_LABELS: Record<CodeExportFormat, string> = {
    png: "PNG (lossless)",
    svg: "SVG (vector)",
    webp: "WebP (compact)",
    jpeg: "JPEG (opaque)",
};

const WINDOW_STYLE_LABELS: Record<CodeWindowStyle, string> = {
    mac: "macOS dots + title",
    minimal: "Minimal header",
    none: "Frameless",
};

const WIDTH_MODE_LABELS: Record<CodeWidthMode, string> = {
    auto: "Auto fit",
    "640": "640 px",
    "800": "800 px",
    "1024": "1024 px",
};

const MAX_UPLOAD_BYTES = 256 * 1024;

function SettingField({
    label,
    htmlFor,
    children,
}: {
    label: string;
    htmlFor?: string;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-1.5">
            <label
                htmlFor={htmlFor}
                className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground"
            >
                {label}
            </label>
            {children}
        </div>
    );
}

function ToggleRow({
    label,
    htmlFor,
    children,
}: {
    label: string;
    htmlFor: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex items-center justify-between gap-3">
            <label htmlFor={htmlFor} className="cursor-pointer text-[11px] font-semibold text-foreground">
                {label}
            </label>
            {children}
        </div>
    );
}

export function CodeToImagePage() {
    const { resolvedTheme } = useTheme();
    const isMobile = useIsMobile();

    const [code, setCode] = useState(DEFAULT_CODE_SAMPLE);
    const [options, setOptions] = useState<CodeToImageOptions>(DEFAULT_CODE_TO_IMAGE_OPTIONS);
    const [prismModule, setPrismModule] = useState<PrismModule | null>(null);
    const [fontLoadedTick, setFontLoadedTick] = useState(0);
    // Canvas text metrics only exist in the browser. Measure after mount so the first client render
    // matches the static HTML (otherwise the size label differs and React throws hydration error #418).
    const [hydrated, setHydrated] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [status, setStatus] = useState<string | null>(null);
    const [copiedKind, setCopiedKind] = useState<"image" | "svg" | null>(null);

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const copyTimerRef = useRef<number | null>(null);

    useEffect(() => {
        let active = true;
        setHydrated(true);
        void import("@/lib/code-to-image-prism")
            .then((mod) => {
                if (active) setPrismModule(mod);
            })
            .catch(() => {
                if (active) {
                    setError("Syntax highlighter failed to load cleanly; falling back to monochrome rendering.");
                }
            });

        if (typeof document !== "undefined" && document.fonts) {
            void document.fonts.ready.then(() => {
                if (active) setFontLoadedTick((tick) => tick + 1);
            });
        }

        return () => {
            active = false;
            if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
        };
    }, []);

    const updateOption = useCallback(<K extends keyof CodeToImageOptions>(key: K, value: CodeToImageOptions[K]) => {
        setOptions((prev) => ({ ...prev, [key]: value }));
        setError(null);
        setStatus(null);
        setCopiedKind(null);
    }, []);

    const validationState = useMemo(() => {
        try {
            const normalizedCode = validateCodeInput(code);
            const validOptions = validateCodeToImageOptions(options);
            const resolvedLanguage = resolveCodeLanguage(validOptions.languageId, normalizedCode);
            const theme = getCodeTheme(validOptions.themeId);
            return { ok: true as const, normalizedCode, validOptions, resolvedLanguage, theme };
        } catch (caught) {
            return {
                ok: false as const,
                message: caught instanceof Error ? caught.message : "Invalid code or render settings.",
            };
        }
    }, [code, options]);

    const tokenizedLines: CodeTokenRun[][] | undefined = useMemo(() => {
        if (!validationState.ok || !prismModule) return undefined;
        try {
            return prismModule.tokenizeCodeWithPrism(
                validationState.normalizedCode,
                validationState.resolvedLanguage,
                validationState.theme as CodeTheme,
            );
        } catch {
            return undefined;
        }
    }, [prismModule, validationState]);

    const previewDimensions = useMemo(() => {
        if (!validationState.ok) return null;
        void fontLoadedTick;
        const measured = hydrated
            ? measureCanvasCharWidth(getCodeFont(validationState.validOptions.fontFamilyId).family, validationState.validOptions.fontSize)
            : undefined;
        const layout = computeCodeImageLayout(
            validationState.normalizedCode,
            validationState.validOptions,
            tokenizedLines,
            measured,
        );
        return {
            width: layout.width,
            height: layout.height,
            lines: layout.lines.length,
            language: layout.resolvedLanguage,
        };
    }, [fontLoadedTick, hydrated, tokenizedLines, validationState]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !validationState.ok) return;
        renderCodeToCanvas(
            canvas,
            validationState.normalizedCode,
            validationState.validOptions,
            tokenizedLines,
            { pixelScale: 1 },
        );
    }, [fontLoadedTick, tokenizedLines, validationState]);

    const triggerCopyFeedback = (kind: "image" | "svg") => {
        setCopiedKind(kind);
        if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => setCopiedKind(null), 2000);
    };

    const handleDownload = async () => {
        if (!validationState.ok) {
            setError(validationState.message);
            return;
        }
        setError(null);
        setBusy(true);
        try {
            const { normalizedCode, validOptions } = validationState;
            if (validOptions.format === "svg") {
                const mod = prismModule ?? (await import("@/lib/code-to-image-prism"));
                const { svg, width, height } = mod.renderSyntaxHighlightedSvg(normalizedCode, validOptions);
                const bytes = new TextEncoder().encode(svg);
                const filename = buildCodeImageFilename(validOptions.fileName, "svg");
                downloadBytes(bytes, filename, "image/svg+xml;charset=utf-8");
                setStatus(
                    `Downloaded ${filename} (${width} × ${height} px SVG, ${(bytes.byteLength / 1024).toFixed(1)} KB).`,
                );
            } else {
                const exported = await exportRasterCodeImage(
                    normalizedCode,
                    validOptions,
                    tokenizedLines,
                    validOptions.scale,
                );
                downloadBytes(exported.bytes, exported.fileName, exported.mime);
                const kb = (exported.bytes.byteLength / 1024).toFixed(1);
                setStatus(
                    `Downloaded ${exported.fileName} (${exported.width} × ${exported.height} px @${validOptions.scale}x, ${kb} KB).`,
                );
            }
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Could not export the code image.");
        } finally {
            setBusy(false);
        }
    };

    const handleCopyPng = async () => {
        if (!validationState.ok) {
            setError(validationState.message);
            return;
        }
        if (typeof ClipboardItem === "undefined" || !navigator.clipboard?.write) {
            setError("Clipboard image copy is not supported in this browser. Use Download instead.");
            return;
        }
        setError(null);
        setBusy(true);
        try {
            const exported = await exportRasterCodeImage(
                validationState.normalizedCode,
                { ...validationState.validOptions, format: "png" },
                tokenizedLines,
                validationState.validOptions.scale,
            );
            const blob = new Blob([exported.bytes.slice().buffer], { type: "image/png" });
            await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
            triggerCopyFeedback("image");
            setStatus(`Copied ${exported.width} × ${exported.height} px PNG to clipboard.`);
        } catch {
            setError("Clipboard image copy was blocked by this browser. Use Download instead.");
        } finally {
            setBusy(false);
        }
    };

    const handleCopySvg = async () => {
        if (!validationState.ok) {
            setError(validationState.message);
            return;
        }
        setError(null);
        setBusy(true);
        try {
            const mod = prismModule ?? (await import("@/lib/code-to-image-prism"));
            const { svg } = mod.renderSyntaxHighlightedSvg(
                validationState.normalizedCode,
                validationState.validOptions,
            );
            await navigator.clipboard.writeText(svg);
            triggerCopyFeedback("svg");
            setStatus("Copied standalone SVG markup to clipboard.");
        } catch {
            setError("Clipboard access was blocked by this browser. Download SVG instead.");
        } finally {
            setBusy(false);
        }
    };

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;
        setError(null);
        if (file.size === 0) {
            setError(`Could not read "${file.name}": file is empty.`);
            return;
        }
        if (file.size > MAX_UPLOAD_BYTES) {
            setError(
                `"${file.name}" is too large (${Math.round(file.size / 1024)} KB). Choose a source file under 256 KB.`,
            );
            return;
        }
        try {
            const text = await file.text();
            const normalized = validateCodeInput(text);
            setCode(normalized);
            updateOption("fileName", file.name.slice(0, MAX_FILENAME_LENGTH));
            updateOption("languageId", "auto");
            setStatus(`Loaded ${file.name} locally.`);
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : `Could not read "${file.name}".`);
        }
    };

    const handleClear = () => {
        setCode("");
        setError(null);
        setStatus("Cleared source editor.");
        setCopiedKind(null);
    };

    const handleReset = () => {
        setCode(DEFAULT_CODE_SAMPLE);
        setOptions(DEFAULT_CODE_TO_IMAGE_OPTIONS);
        setError(null);
        setStatus("Reset source code and styling settings.");
        setCopiedKind(null);
    };

    const resolvedLang = validationState.ok
        ? validationState.resolvedLanguage
        : options.languageId === "auto"
          ? resolveCodeLanguage("auto", code)
          : options.languageId;
    const monacoLanguage = MONACO_LANGUAGE_MAP[resolvedLang] ?? resolvedLang;

    const activeBg = getCodeBackground(options.backgroundId);
    const highlightError = (() => {
        try {
            parseHighlightLines(options.highlightLines, 1);
            return null;
        } catch (caught) {
            return caught instanceof Error ? caught.message : "Invalid highlight line specification.";
        }
    })();

    const displayedError =
        error ?? (!validationState.ok && code.trim().length > 0 ? validationState.message : highlightError);
    const exportButtonLabel = `Download ${options.format.toUpperCase()}`;

    const settingsPanel = (
        <div className="h-full overflow-y-auto custom-scrollbar border-r bg-background">
            <div className="flex h-11 shrink-0 items-center border-b bg-muted/10 px-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    Style &amp; export settings
                </span>
            </div>

            <div className="space-y-4 p-4">
                <div className="grid grid-cols-2 gap-3">
                    <SettingField label="Language" htmlFor="code-to-image-language">
                        <Select value={options.languageId} onValueChange={(value) => updateOption("languageId", value)}>
                            <SelectTrigger id="code-to-image-language" aria-label="Language" size="sm" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {CODE_LANGUAGES.map((lang) => (
                                    <SelectItem key={lang.id} value={lang.id}>
                                        {lang.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </SettingField>

                    <SettingField label="File name" htmlFor="code-to-image-filename">
                        <Input
                            id="code-to-image-filename"
                            aria-label="Window title"
                            value={options.fileName}
                            maxLength={MAX_FILENAME_LENGTH}
                            placeholder="snippet.ts"
                            className="h-8 text-xs"
                            spellCheck={false}
                            onChange={(event) => updateOption("fileName", event.target.value)}
                        />
                    </SettingField>
                </div>

                <SettingField label="Syntax theme" htmlFor="code-to-image-theme">
                    <Select value={options.themeId} onValueChange={(value) => updateOption("themeId", value)}>
                        <SelectTrigger id="code-to-image-theme" aria-label="Syntax theme" size="sm" className="w-full">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {CODE_THEMES.map((theme) => (
                                <SelectItem key={theme.id} value={theme.id}>
                                    <span
                                        className="mr-2 inline-block size-2.5 rounded-full align-middle"
                                        style={{
                                            backgroundColor: theme.windowBg,
                                            border: `1px solid ${theme.borderColor}`,
                                        }}
                                    />
                                    {theme.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </SettingField>

                <SettingField label="Background">
                    <div className="grid grid-cols-9 gap-2" role="group" aria-label="Canvas backdrop presets">
                        {CODE_BACKGROUNDS.map((bg) => (
                            <button
                                key={bg.id}
                                type="button"
                                title={bg.name}
                                aria-label={`Backdrop ${bg.name}`}
                                aria-pressed={options.backgroundId === bg.id}
                                onClick={() => updateOption("backgroundId", bg.id)}
                                className={cn(
                                    "aspect-square rounded-md ring-offset-2 ring-offset-background transition-all",
                                    options.backgroundId === bg.id
                                        ? "ring-2 ring-primary"
                                        : "ring-1 ring-border hover:ring-foreground/30",
                                )}
                                style={{ background: bg.swatch }}
                            />
                        ))}
                    </div>
                </SettingField>

                <div className="grid grid-cols-2 gap-3">
                    <SettingField label="Window style" htmlFor="code-to-image-window">
                        <Select
                            value={options.windowStyle}
                            onValueChange={(value) => updateOption("windowStyle", value as CodeWindowStyle)}
                        >
                            <SelectTrigger id="code-to-image-window" aria-label="Window style" size="sm" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {CODE_WINDOW_STYLES.map((style) => (
                                    <SelectItem key={style} value={style}>
                                        {WINDOW_STYLE_LABELS[style]}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </SettingField>

                    <SettingField label="Font family" htmlFor="code-to-image-font">
                        <Select value={options.fontFamilyId} onValueChange={(value) => updateOption("fontFamilyId", value)}>
                            <SelectTrigger id="code-to-image-font" aria-label="Font family" size="sm" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {CODE_FONT_FAMILIES.map((font) => (
                                    <SelectItem key={font.id} value={font.id}>
                                        {font.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </SettingField>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <SettingField label="Width mode" htmlFor="code-to-image-width">
                        <Select
                            value={options.widthMode}
                            onValueChange={(value) => updateOption("widthMode", value as CodeWidthMode)}
                        >
                            <SelectTrigger id="code-to-image-width" aria-label="Width mode" size="sm" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {CODE_WIDTH_MODES.map((mode) => (
                                    <SelectItem key={mode} value={mode}>
                                        {WIDTH_MODE_LABELS[mode]}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </SettingField>

                    <SettingField label="Highlight lines" htmlFor="code-to-image-highlight-lines">
                        <Input
                            id="code-to-image-highlight-lines"
                            aria-label="Highlight lines"
                            value={options.highlightLines}
                            placeholder="e.g. 2, 5-7"
                            className="h-8 text-xs"
                            spellCheck={false}
                            onChange={(event) => updateOption("highlightLines", event.target.value)}
                        />
                    </SettingField>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <SettingField label="Start line" htmlFor="code-to-image-start-line">
                        <Input
                            id="code-to-image-start-line"
                            aria-label="Start line"
                            type="number"
                            min={MIN_START_LINE}
                            max={MAX_START_LINE}
                            value={options.startLine}
                            className="h-8 text-xs"
                            onChange={(event) => {
                                const parsed = Number(event.target.value);
                                updateOption("startLine", Number.isFinite(parsed) ? parsed : 1);
                            }}
                        />
                    </SettingField>

                    <SettingField label="Watermark" htmlFor="code-to-image-watermark">
                        <Input
                            id="code-to-image-watermark"
                            aria-label="Footer watermark"
                            value={options.watermark}
                            maxLength={MAX_FILENAME_LENGTH}
                            placeholder="Optional label"
                            className="h-8 text-xs"
                            spellCheck={false}
                            onChange={(event) => updateOption("watermark", event.target.value)}
                        />
                    </SettingField>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <SettingField label="Export format" htmlFor="code-to-image-format">
                        <Select
                            value={options.format}
                            onValueChange={(value) => updateOption("format", value as CodeExportFormat)}
                        >
                            <SelectTrigger id="code-to-image-format" aria-label="Export format" size="sm" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {CODE_EXPORT_FORMATS.map((fmt) => (
                                    <SelectItem key={fmt} value={fmt}>
                                        {FORMAT_LABELS[fmt]}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </SettingField>

                    <SettingField label="Export scale" htmlFor="code-to-image-scale">
                        <Select
                            value={String(options.scale)}
                            disabled={options.format === "svg"}
                            onValueChange={(value) => updateOption("scale", Number(value) as CodeExportScale)}
                        >
                            <SelectTrigger id="code-to-image-scale" aria-label="Export scale" size="sm" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {CODE_EXPORT_SCALES.map((scale) => (
                                    <SelectItem key={scale} value={String(scale)}>
                                        {scale}x ({scale === 1 ? "Standard" : scale === 2 ? "Retina" : "Ultra crisp"})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </SettingField>
                </div>

                <SettingField label={`Font size — ${options.fontSize}px`} htmlFor="code-to-image-font-size">
                    <Slider
                        id="code-to-image-font-size"
                        aria-label="Font size"
                        min={MIN_FONT_SIZE}
                        max={MAX_FONT_SIZE}
                        step={1}
                        value={[options.fontSize]}
                        onValueChange={([value]) => updateOption("fontSize", value)}
                    />
                </SettingField>

                <SettingField label={`Padding — ${options.padding}px`} htmlFor="code-to-image-padding">
                    <Slider
                        id="code-to-image-padding"
                        aria-label="Padding"
                        min={MIN_PADDING}
                        max={MAX_PADDING}
                        step={4}
                        value={[options.padding]}
                        onValueChange={([value]) => updateOption("padding", value)}
                    />
                </SettingField>

                <SettingField label={`Border radius — ${options.borderRadius}px`} htmlFor="code-to-image-radius">
                    <Slider
                        id="code-to-image-radius"
                        aria-label="Border radius"
                        min={MIN_BORDER_RADIUS}
                        max={MAX_BORDER_RADIUS}
                        step={2}
                        value={[options.borderRadius]}
                        onValueChange={([value]) => updateOption("borderRadius", value)}
                    />
                </SettingField>

                <div className="space-y-3 pt-1">
                    <ToggleRow label="Line numbers" htmlFor="code-to-image-line-numbers">
                        <Switch
                            id="code-to-image-line-numbers"
                            checked={options.showLineNumbers}
                            onCheckedChange={(checked) => updateOption("showLineNumbers", checked)}
                        />
                    </ToggleRow>
                    <ToggleRow label="Drop shadow" htmlFor="code-to-image-shadow">
                        <Switch
                            id="code-to-image-shadow"
                            checked={options.dropShadow}
                            onCheckedChange={(checked) => updateOption("dropShadow", checked)}
                        />
                    </ToggleRow>
                </div>
            </div>
        </div>
    );

    const sourceEditorPanel = (
        <div className="flex h-full flex-col border-r bg-muted/5">
            <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b bg-muted/10 px-4">
                <div className="flex items-center gap-2.5">
                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        Source
                    </span>
                    <span className="text-[10px] font-medium tabular-nums text-muted-foreground">
                        {code.length.toLocaleString("en-US")} chars
                    </span>
                </div>
                <div className="flex items-center gap-1">
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".js,.jsx,.ts,.tsx,.py,.rs,.go,.java,.c,.cpp,.cs,.rb,.php,.swift,.kt,.sql,.json,.yaml,.yml,.sh,.html,.css,.md,.txt,text/*"
                        className="hidden"
                        onChange={handleFileUpload}
                    />
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 gap-1 px-2 text-[11px]"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <Upload className="size-3" />
                        Load
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 gap-1 px-2 text-[11px]"
                        onClick={handleReset}
                    >
                        <RotateCcw className="size-3" />
                        Reset
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 gap-1 px-2 text-[11px]"
                        onClick={handleClear}
                    >
                        <Trash2 className="size-3" />
                        Clear
                    </Button>
                </div>
            </div>

            <div className="relative min-h-0 flex-1">
                <Editor
                    height="100%"
                    language={monacoLanguage}
                    value={code}
                    onChange={(value) => {
                        setCode(value ?? "");
                        setError(null);
                        setStatus(null);
                        setCopiedKind(null);
                    }}
                    theme={resolvedTheme === "dark" ? "vs-dark" : "light"}
                    options={{
                        minimap: { enabled: false },
                        fontSize: 13,
                        lineHeight: 20,
                        automaticLayout: true,
                        padding: { top: 12 },
                        scrollBeyondLastLine: false,
                        wordWrap: "on",
                        lineNumbersMinChars: 3,
                        renderLineHighlight: "all",
                        guides: { indentation: true },
                    }}
                />
            </div>
        </div>
    );

    const previewPanel = (
        <div className="flex h-full flex-col bg-background">
            <div className="flex h-11 shrink-0 items-center justify-between border-b bg-muted/10 px-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    Preview
                </span>
                <span className="text-[10px] font-medium tabular-nums text-muted-foreground">
                    {previewDimensions
                        ? `${previewDimensions.width}×${previewDimensions.height} · ${previewDimensions.language}`
                        : "Waiting for source"}
                </span>
            </div>

            <div
                className="flex min-h-0 flex-1 items-center justify-center overflow-auto p-6"
                style={
                    activeBg.id === "transparent"
                        ? {
                              background:
                                  "repeating-conic-gradient(rgba(148,163,184,0.2) 0% 25%, transparent 0% 50%) 50% / 16px 16px",
                          }
                        : undefined
                }
            >
                {validationState.ok ? (
                    <canvas
                        ref={canvasRef}
                        aria-label="Rendered code image preview"
                        className="max-h-full max-w-full rounded-lg"
                    />
                ) : (
                    <div className="max-w-md text-center text-sm text-muted-foreground">
                        {code.trim().length === 0
                            ? "Enter or paste source code in the Source editor on the left to render a live preview."
                            : "Fix the source code or settings to update the live preview."}
                    </div>
                )}
            </div>

            <div className="shrink-0 space-y-2.5 border-t bg-muted/10 px-4 py-3">
                {displayedError ? (
                    <p
                        role="alert"
                        className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-1.5 text-xs text-destructive"
                    >
                        {displayedError}
                    </p>
                ) : null}

                {status ? (
                    <p aria-live="polite" className="text-[11px] text-muted-foreground">
                        {status}
                    </p>
                ) : null}

                <div className="flex flex-wrap items-center gap-2">
                    <Button
                        type="button"
                        size="sm"
                        className="h-8 gap-1.5 text-xs font-semibold"
                        onClick={handleDownload}
                        disabled={busy}
                    >
                        <Download className="size-3.5" />
                        {exportButtonLabel}
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-8 gap-1.5 text-xs font-semibold"
                        onClick={handleCopyPng}
                        disabled={busy}
                    >
                        {copiedKind === "image" ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                        Copy PNG
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-8 gap-1.5 text-xs font-semibold"
                        onClick={handleCopySvg}
                        disabled={busy}
                    >
                        {copiedKind === "svg" ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                        Copy SVG
                    </Button>
                    <span className="text-[10px] text-muted-foreground">
                        Runs in your browser — files never leave this device.
                    </span>
                </div>
            </div>
        </div>
    );

    return (
        <div className="flex h-full w-full flex-col bg-background font-sans">
            <span
                aria-hidden="true"
                className={cn("pointer-events-none absolute -z-10 opacity-0", jetbrainsMono.className)}
            >
                0
            </span>
            <div className={cn("min-h-0 min-w-0 flex-1", isMobile && "overflow-y-auto custom-scrollbar")}>
                {isMobile ? (
                    <ResizablePanelGroup key="mobile" direction="vertical" className="min-h-[760px] min-w-0">
                        <ResizablePanel defaultSize={42} minSize={24} className="min-h-0 min-w-0">
                            {previewPanel}
                        </ResizablePanel>
                        <ResizableHandle withHandle />
                        <ResizablePanel defaultSize={30} minSize={20} className="min-h-0 min-w-0">
                            {sourceEditorPanel}
                        </ResizablePanel>
                        <ResizableHandle withHandle />
                        <ResizablePanel defaultSize={28} minSize={18} className="min-h-0 min-w-0">
                            {settingsPanel}
                        </ResizablePanel>
                    </ResizablePanelGroup>
                ) : (
                    <ResizablePanelGroup key="desktop" direction="horizontal" className="min-h-0 min-w-0">
                        <ResizablePanel defaultSize={42} minSize={28} className="min-h-0 min-w-0">
                            <ResizablePanelGroup direction="vertical" className="min-h-0 min-w-0">
                                <ResizablePanel defaultSize={52} minSize={20} className="min-h-0 min-w-0">
                                    {sourceEditorPanel}
                                </ResizablePanel>
                                <ResizableHandle withHandle />
                                <ResizablePanel defaultSize={48} minSize={25} className="min-h-0 min-w-0">
                                    {settingsPanel}
                                </ResizablePanel>
                            </ResizablePanelGroup>
                        </ResizablePanel>

                        <ResizableHandle withHandle />

                        <ResizablePanel defaultSize={58} minSize={30} className="min-h-0 min-w-0">
                            {previewPanel}
                        </ResizablePanel>
                    </ResizablePanelGroup>
                )}
            </div>
        </div>
    );
}
