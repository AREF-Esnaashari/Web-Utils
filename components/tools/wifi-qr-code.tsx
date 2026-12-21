"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import {
    Check,
    Copy,
    Download,
    Eye,
    EyeOff,
    Printer,
    QrCode,
    ShieldCheck,
    Wifi,
} from "lucide-react";
import { ToolAdRail } from "@/components/ads/tool-ad-rail";
import { ToolColumnAd } from "@/components/ads/tool-column-ad";
import { useI18n } from "@/components/layout/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { downloadBytes } from "@/lib/download";
import {
    DEFAULT_WIFI_BACKGROUND,
    DEFAULT_WIFI_FOREGROUND,
    MAX_SSID_UTF8_BYTES,
    WIFI_ENCRYPTION_LABELS,
    WIFI_ENCRYPTION_TYPES,
    generateWifiQrCode,
    type GeneratedWifiQr,
    type WifiEncryptionType,
} from "@/lib/wifi-qr";

const EXPORT_SIZES = [256, 512, 1024] as const;

async function renderQrPngBytes(qr: GeneratedWifiQr, pixelSize: number): Promise<Uint8Array> {
    const modules = qr.moduleCount + 8;
    const scale = Math.max(1, Math.floor(pixelSize / modules));
    const exactSize = modules * scale;

    const canvas = document.createElement("canvas");
    canvas.width = exactSize;
    canvas.height = exactSize;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("2D canvas context is unavailable.");

    ctx.fillStyle = qr.options.backgroundColor;
    ctx.fillRect(0, 0, exactSize, exactSize);

    ctx.fillStyle = qr.options.foregroundColor;
    for (let y = 0; y < qr.moduleCount; y++) {
        for (let x = 0; x < qr.moduleCount; x++) {
            if (qr.matrix[y][x]) {
                ctx.fillRect((x + 4) * scale, (y + 4) * scale, scale, scale);
            }
        }
    }

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("Failed to encode PNG image.");
    return new Uint8Array(await blob.arrayBuffer());
}

async function renderWifiCardPngBytes(params: {
    qr: GeneratedWifiQr;
    cardTitle: string;
    showPasswordOnCard: boolean;
}): Promise<Uint8Array> {
    const { qr, cardTitle, showPasswordOnCard } = params;
    const width = 720;
    const height = 900;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("2D canvas context is unavailable.");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, width - 48, height - 48);

    ctx.fillStyle = "#0f172a";
    ctx.textAlign = "center";
    ctx.font = "bold 36px system-ui, -apple-system, sans-serif";
    ctx.fillText((cardTitle.trim() || "Guest Wi-Fi").slice(0, 36), width / 2, 98);

    ctx.fillStyle = "#475569";
    ctx.font = "20px system-ui, -apple-system, sans-serif";
    ctx.fillText("Scan the QR code with your phone camera to connect", width / 2, 138);

    const qrModules = qr.moduleCount + 8;
    const qrCell = Math.floor(460 / qrModules);
    const qrSize = qrModules * qrCell;
    const qrLeft = Math.round((width - qrSize) / 2);
    const qrTop = 180;

    ctx.fillStyle = qr.options.backgroundColor;
    ctx.fillRect(qrLeft, qrTop, qrSize, qrSize);

    ctx.fillStyle = qr.options.foregroundColor;
    for (let y = 0; y < qr.moduleCount; y++) {
        for (let x = 0; x < qr.moduleCount; x++) {
            if (qr.matrix[y][x]) {
                ctx.fillRect(qrLeft + (x + 4) * qrCell, qrTop + (y + 4) * qrCell, qrCell, qrCell);
            }
        }
    }

    const detailsTop = qrTop + qrSize + 56;
    ctx.fillStyle = "#64748b";
    ctx.font = "600 16px system-ui, -apple-system, sans-serif";
    ctx.fillText("NETWORK NAME (SSID)", width / 2, detailsTop);

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 28px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(qr.options.ssid, width / 2, detailsTop + 38);

    if (qr.options.encryption === "nopass") {
        ctx.fillStyle = "#475569";
        ctx.font = "20px system-ui, -apple-system, sans-serif";
        ctx.fillText("Open network (no password required)", width / 2, detailsTop + 98);
    } else if (showPasswordOnCard) {
        ctx.fillStyle = "#64748b";
        ctx.font = "600 16px system-ui, -apple-system, sans-serif";
        ctx.fillText(`PASSWORD (${qr.options.encryption})`, width / 2, detailsTop + 96);

        ctx.fillStyle = "#0f172a";
        ctx.font = "bold 24px ui-monospace, SFMono-Regular, Menlo, monospace";
        const displayPass =
            qr.options.password.length > 36
                ? `${qr.options.password.slice(0, 33)}...`
                : qr.options.password;
        ctx.fillText(displayPass, width / 2, detailsTop + 132);
    } else {
        ctx.fillStyle = "#64748b";
        ctx.font = "18px system-ui, -apple-system, sans-serif";
        ctx.fillText(`Security: ${WIFI_ENCRYPTION_LABELS[qr.options.encryption]}`, width / 2, detailsTop + 98);
    }

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("Failed to encode printable card PNG.");
    return new Uint8Array(await blob.arrayBuffer());
}

const TOOL_NAME = "WIFI QR Code";
const TOOL_DESCRIPTION =
    "Create a scannable Wi-Fi QR code and printable guest sign card in your browser. Network credentials never leave this device.";

export function WifiQrCodePage({ help }: { help?: ReactNode }) {
    const { toolName, toolDescription } = useI18n();
    const [ssid, setSsid] = useState("Studio-Guest");
    const [password, setPassword] = useState("coffee-time-2026");
    const [encryption, setEncryption] = useState<WifiEncryptionType>("WPA");
    const [hidden, setHidden] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [foregroundColor, setForegroundColor] = useState(DEFAULT_WIFI_FOREGROUND);
    const [backgroundColor, setBackgroundColor] = useState(DEFAULT_WIFI_BACKGROUND);
    const [exportSize, setExportSize] = useState<number>(512);

    const [cardTitle, setCardTitle] = useState("Guest Wi-Fi");
    const [showPasswordOnCard, setShowPasswordOnCard] = useState(true);

    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [exportError, setExportError] = useState<string | null>(null);

    const computed = useMemo<{ result: GeneratedWifiQr | null; error: string | null }>(() => {
        try {
            const res = generateWifiQrCode({
                ssid,
                password: encryption === "nopass" ? "" : password,
                encryption,
                hidden,
                foregroundColor,
                backgroundColor,
            });
            return { result: res, error: null };
        } catch (err) {
            return {
                result: null,
                error: err instanceof Error ? err.message : "Could not generate Wi-Fi QR code.",
            };
        }
    }, [ssid, password, encryption, hidden, foregroundColor, backgroundColor]);

    const ssidUtf8Bytes = useMemo(() => new TextEncoder().encode(ssid).length, [ssid]);

    const copyText = async (value: string, id: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopiedId(id);
            setExportError(null);
            window.setTimeout(() => {
                setCopiedId((current) => (current === id ? null : current));
            }, 1500);
        } catch {
            setExportError("Clipboard access was blocked. Select the text and copy it manually.");
        }
    };

    const handleDownloadSvg = () => {
        if (!computed.result) return;
        const safeSsid = computed.result.options.ssid.replace(/[^A-Za-z0-9_-]+/g, "-") || "wifi";
        downloadBytes(
            new TextEncoder().encode(computed.result.svg + "\n"),
            `wifi-qr-${safeSsid}.svg`,
            "image/svg+xml;charset=utf-8",
        );
    };

    const handleDownloadPng = async () => {
        if (!computed.result) return;
        try {
            setExportError(null);
            const bytes = await renderQrPngBytes(computed.result, exportSize);
            const safeSsid = computed.result.options.ssid.replace(/[^A-Za-z0-9_-]+/g, "-") || "wifi";
            downloadBytes(bytes, `wifi-qr-${safeSsid}.png`, "image/png");
        } catch (err) {
            setExportError(err instanceof Error ? err.message : "Failed to export PNG.");
        }
    };

    const handleDownloadCard = async () => {
        if (!computed.result) return;
        try {
            setExportError(null);
            const bytes = await renderWifiCardPngBytes({
                qr: computed.result,
                cardTitle,
                showPasswordOnCard,
            });
            const safeSsid = computed.result.options.ssid.replace(/[^A-Za-z0-9_-]+/g, "-") || "wifi";
            downloadBytes(bytes, `wifi-sign-${safeSsid}.png`, "image/png");
        } catch (err) {
            setExportError(err instanceof Error ? err.message : "Failed to export printable Wi-Fi sign.");
        }
    };

    const previewResult = computed.result;

    return (
        <div className="h-full w-full overflow-y-auto bg-background custom-scrollbar">
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,56rem)_minmax(0,1fr)]">
                <div className="col-start-2 row-start-1 flex min-w-0 w-full flex-col gap-6 p-4 sm:p-6 md:p-8">
                    <header className="space-y-2">
                        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                            {toolName({ name: TOOL_NAME })}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {toolDescription({ name: TOOL_NAME, description: TOOL_DESCRIPTION })}
                        </p>
                    </header>

                    <div className="rounded-xl border bg-card p-4 shadow-sm sm:p-5 md:p-6">
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
                                <div className="min-w-0 space-y-5">
                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                                <Label htmlFor="wifi-ssid">Network Name (SSID)</Label>
                                <span className="text-xs text-muted-foreground">
                                    {ssidUtf8Bytes}/{MAX_SSID_UTF8_BYTES} bytes
                                </span>
                            </div>
                            <Input
                                id="wifi-ssid"
                                value={ssid}
                                placeholder="e.g. CafeGuest-5G"
                                onChange={(e) => {
                                    setSsid(e.target.value);
                                    setExportError(null);
                                }}
                            />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="wifi-encryption">Security / Encryption</Label>
                                <Select
                                    value={encryption}
                                    onValueChange={(value) => {
                                        setEncryption(value as WifiEncryptionType);
                                        setExportError(null);
                                    }}
                                >
                                    <SelectTrigger id="wifi-encryption" aria-label="Security encryption">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {WIFI_ENCRYPTION_TYPES.map((enc) => (
                                            <SelectItem key={enc} value={enc}>
                                                {WIFI_ENCRYPTION_LABELS[enc]}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="wifi-password">
                                    {encryption === "WEP" ? "WEP Key" : "Password"}
                                </Label>
                                <div className="relative flex items-center">
                                    <Input
                                        id="wifi-password"
                                        type={showPassword ? "text" : "password"}
                                        disabled={encryption === "nopass"}
                                        value={encryption === "nopass" ? "" : password}
                                        placeholder={
                                            encryption === "nopass"
                                                ? "No password for open network"
                                                : encryption === "WEP"
                                                ? "5/13 chars or 10/26 hex"
                                                : "8–63 characters"
                                        }
                                        onChange={(e) => {
                                            setPassword(e.target.value);
                                            setExportError(null);
                                        }}
                                        className="pr-10 font-mono"
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        disabled={encryption === "nopass"}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        className="absolute right-1 h-7 w-7 p-0"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="size-4" aria-hidden />
                                        ) : (
                                            <Eye className="size-4" aria-hidden />
                                        )}
                                    </Button>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border bg-muted/30 px-3.5 py-2.5">
                            <div className="flex items-center gap-2">
                                <Switch
                                    id="wifi-hidden"
                                    checked={hidden}
                                    onCheckedChange={setHidden}
                                />
                                <Label htmlFor="wifi-hidden" className="cursor-pointer text-sm">
                                    Hidden SSID network (does not broadcast name)
                                </Label>
                            </div>
                            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
                                Offline QR encoding
                            </span>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div className="min-w-0 space-y-1.5">
                                <Label htmlFor="wifi-fg">Foreground Color</Label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        aria-label="Pick foreground color"
                                        value={/^#[0-9a-fA-F]{6}$/.test(foregroundColor) ? foregroundColor : "#000000"}
                                        onChange={(e) => setForegroundColor(e.target.value)}
                                        className="h-9 w-10 shrink-0 cursor-pointer rounded-md border bg-transparent p-1"
                                    />
                                    <Input
                                        id="wifi-fg"
                                        value={foregroundColor}
                                        maxLength={7}
                                        onChange={(e) => setForegroundColor(e.target.value)}
                                        className="min-w-0 font-mono"
                                    />
                                </div>
                            </div>

                            <div className="min-w-0 space-y-1.5">
                                <Label htmlFor="wifi-bg">Background Color</Label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        aria-label="Pick background color"
                                        value={/^#[0-9a-fA-F]{6}$/.test(backgroundColor) ? backgroundColor : "#ffffff"}
                                        onChange={(e) => setBackgroundColor(e.target.value)}
                                        className="h-9 w-10 shrink-0 cursor-pointer rounded-md border bg-transparent p-1"
                                    />
                                    <Input
                                        id="wifi-bg"
                                        value={backgroundColor}
                                        maxLength={7}
                                        onChange={(e) => setBackgroundColor(e.target.value)}
                                        className="min-w-0 font-mono"
                                    />
                                </div>
                            </div>

                            <div className="min-w-0 space-y-1.5">
                                <Label htmlFor="wifi-size">PNG Size</Label>
                                <Select
                                    value={String(exportSize)}
                                    onValueChange={(value) => setExportSize(Number(value))}
                                >
                                    <SelectTrigger id="wifi-size" aria-label="PNG size" className="w-full">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {EXPORT_SIZES.map((px) => (
                                            <SelectItem key={px} value={String(px)}>
                                                {px} × {px} px
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-3 rounded-xl border p-4">
                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                <Printer className="size-3.5" aria-hidden />
                                Printable Guest Wi-Fi Sign Card
                            </div>
                            <div className="grid gap-3 sm:grid-cols-2 sm:items-end">
                                <div className="space-y-1.5">
                                    <Label htmlFor="wifi-card-title">Card Heading</Label>
                                    <Input
                                        id="wifi-card-title"
                                        value={cardTitle}
                                        maxLength={36}
                                        placeholder="Guest Wi-Fi"
                                        onChange={(e) => setCardTitle(e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2 pb-1.5">
                                    <Switch
                                        id="wifi-card-pass"
                                        disabled={encryption === "nopass"}
                                        checked={encryption === "nopass" ? false : showPasswordOnCard}
                                        onCheckedChange={setShowPasswordOnCard}
                                    />
                                    <Label htmlFor="wifi-card-pass" className="cursor-pointer text-xs">
                                        Print password on card
                                    </Label>
                                </div>
                            </div>
                        </div>

                        {(computed.error || exportError) && (
                            <div
                                role="alert"
                                className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                            >
                                {computed.error ?? exportError}
                            </div>
                        )}
                    </div>

                    <div className="flex min-w-0 flex-col items-center gap-4 rounded-xl border bg-muted/20 p-4 sm:p-5">
                        {previewResult ? (
                            <>
                                <div className="w-full max-w-[244px] rounded-xl border bg-white p-3 shadow-xs">
                                    <svg
                                        data-testid="wifi-qr-preview-svg"
                                        xmlns="http://www.w3.org/2000/svg"
                                        width={220}
                                        height={220}
                                        className="block h-auto w-full"
                                        viewBox={`0 0 ${previewResult.moduleCount + 8} ${previewResult.moduleCount + 8}`}
                                        shapeRendering="crispEdges"
                                        role="img"
                                        aria-label={`Wi-Fi QR code for ${previewResult.options.ssid}`}
                                    >
                                        <rect
                                            width="100%"
                                            height="100%"
                                            fill={previewResult.options.backgroundColor}
                                        />
                                        {previewResult.matrix.map((row, y) =>
                                            row.map((dark, x) =>
                                                dark ? (
                                                    <rect
                                                        key={`${x}-${y}`}
                                                        x={x + 4}
                                                        y={y + 4}
                                                        width={1}
                                                        height={1}
                                                        fill={previewResult.options.foregroundColor}
                                                    />
                                                ) : null,
                                            ),
                                        )}
                                    </svg>
                                </div>

                                <div className="flex flex-wrap justify-center gap-1.5">
                                    <Badge variant="secondary" className="gap-1">
                                        <Wifi className="size-3" aria-hidden />
                                        {previewResult.options.encryption}
                                    </Badge>
                                    <Badge variant="outline">
                                        {previewResult.moduleCount}×{previewResult.moduleCount} modules
                                    </Badge>
                                    <Badge variant="outline">
                                        {previewResult.payloadBytes}/106 bytes
                                    </Badge>
                                </div>

                                <div className="grid w-full grid-cols-2 gap-2">
                                    <Button
                                        type="button"
                                        size="sm"
                                        className="gap-1.5 text-xs"
                                        onClick={handleDownloadSvg}
                                    >
                                        <Download className="size-3.5" aria-hidden />
                                        SVG
                                    </Button>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        className="gap-1.5 text-xs"
                                        onClick={() => void handleDownloadPng()}
                                    >
                                        <Download className="size-3.5" aria-hidden />
                                        PNG ({exportSize}px)
                                    </Button>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        className="col-span-2 gap-1.5 text-xs"
                                        onClick={() => void handleDownloadCard()}
                                    >
                                        <Printer className="size-3.5" aria-hidden />
                                        Download Printable Card (PNG)
                                    </Button>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        className="gap-1.5 text-xs"
                                        onClick={() => void copyText(previewResult.svg, "svg")}
                                    >
                                        {copiedId === "svg" ? (
                                            <Check className="size-3.5" aria-hidden />
                                        ) : (
                                            <Copy className="size-3.5" aria-hidden />
                                        )}
                                        {copiedId === "svg" ? "Copied SVG" : "Copy SVG"}
                                    </Button>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        className="gap-1.5 text-xs"
                                        onClick={() => void copyText(previewResult.payload, "payload")}
                                    >
                                        {copiedId === "payload" ? (
                                            <Check className="size-3.5" aria-hidden />
                                        ) : (
                                            <Copy className="size-3.5" aria-hidden />
                                        )}
                                        {copiedId === "payload" ? "Copied URI" : "Copy URI"}
                                    </Button>
                                </div>
                            </>
                        ) : (
                            <div className="flex aspect-square w-full max-w-[224px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-4 text-center text-xs text-muted-foreground">
                                <QrCode className="size-8 opacity-40" aria-hidden />
                                <span>Fix the input above to generate the Wi-Fi QR code.</span>
                            </div>
                        )}
                    </div>
                </div>

                {previewResult && (
                    <div className="space-y-1.5 rounded-xl border p-4">
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                Standard WIFI: QR Payload
                            </span>
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="h-7 gap-1 px-2 text-xs"
                                onClick={() => void copyText(previewResult.payload, "uri-box")}
                            >
                                {copiedId === "uri-box" ? (
                                    <Check className="size-3.5" aria-hidden />
                                ) : (
                                    <Copy className="size-3.5" aria-hidden />
                                )}
                                {copiedId === "uri-box" ? "Copied" : "Copy"}
                            </Button>
                        </div>
                        <p className="break-all rounded-md bg-muted/40 px-3 py-2 font-mono text-xs">
                            {previewResult.payload}
                        </p>
                    </div>
                )}
                        </div>
                    </div>

                    <ToolColumnAd />
                </div>
                <ToolAdRail />
            </div>

            {help}
        </div>
    );
}
