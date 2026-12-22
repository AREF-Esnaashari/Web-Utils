"use client";

import { useEffect, useId, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { downloadBytes } from "@/lib/download";
import { qrMatrix, qrPayload, qrSvg } from "@/lib/dev-formatters";

const INPUT = "block w-full rounded-md border bg-background p-2 text-sm";
const TYPES = [["url", "Website link"], ["text", "Plain text"], ["wifi", "Wi-Fi network"], ["email", "Email"], ["phone", "Phone call"], ["sms", "Text message"], ["vcard", "Contact card"]];
const FIELDS: Record<string, [string, string, string?][]> = {
    url: [["text", "URL"]],
    text: [["text", "Text"]],
    wifi: [["ssid", "Network name (SSID)"], ["password", "Password"]],
    email: [["email", "Email address", "email"], ["subject", "Subject"]],
    phone: [["phone", "Phone number", "tel"]],
    sms: [["phone", "Phone number", "tel"], ["text", "Message"]],
    vcard: [["name", "Name"], ["phone", "Phone", "tel"], ["email", "Email", "email"], ["url", "Website"]],
};

export function QrCodeGeneratorPage() {
    const id = useId();
    const [v, setV] = useState<Record<string, string>>({ type: "url", text: "https://webutils.site", level: "M", fg: "#000000", bg: "#ffffff", size: "512", style: "square", security: "WPA" });
    const [svg, setSvg] = useState("");
    const [error, setError] = useState<string | null>(null);
    const set = (k: string) => (e: { target: { value: string } }) => setV((c) => ({ ...c, [k]: e.target.value }));

    useEffect(() => {
        let alive = true;
        const t = setTimeout(async () => {
            try {
                const m = await qrMatrix(qrPayload(v), v.level);
                if (alive) (setSvg(qrSvg(m, { fg: v.fg, bg: v.bg, rounded: v.style === "dots" })), setError(null));
            } catch (e) {
                if (alive) (setError((e as Error).message), setSvg(""));
            }
        }, 150);
        return () => {
            alive = false;
            clearTimeout(t);
        };
    }, [v]);

    const png = () => {
        const img = new Image();
        img.onload = () => {
            const px = Math.max(128, Math.min(4096, Number(v.size) || 512));
            const c = document.createElement("canvas");
            c.width = c.height = px;
            const ctx = c.getContext("2d")!;
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(img, 0, 0, px, px);
            c.toBlob((b) => b && void b.arrayBuffer().then((buf) => downloadBytes(new Uint8Array(buf), "qr-code.png", "image/png")));
        };
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    };

    const select = (k: string, label: string, opts: string[][]) => (
        <div className="space-y-1">
            <Label htmlFor={`${id}-${k}`}>{label}</Label>
            <select id={`${id}-${k}`} className={INPUT} value={v[k]} onChange={set(k)}>
                {opts.map(([a, b]) => (
                    <option key={a} value={a}>
                        {b}
                    </option>
                ))}
            </select>
        </div>
    );

    return (
        <ToolFrame name="QR Code Generator" description="Make QR codes for links, text, Wi-Fi, email, phone and contacts. Download PNG or SVG.">
            <div className="grid gap-6 md:grid-cols-[1fr_auto]">
                <div className="space-y-3">
                    {select("type", "Content", TYPES)}
                    {(FIELDS[v.type] ?? []).map(([k, label, type]) => (
                        <div key={k} className="space-y-1">
                            <Label htmlFor={`${id}-${k}`}>{label}</Label>
                            <input id={`${id}-${k}`} type={type ?? "text"} className={INPUT} value={v[k] ?? ""} onChange={set(k)} />
                        </div>
                    ))}
                    {v.type === "wifi" ? select("security", "Security", [["WPA", "WPA/WPA2/WPA3"], ["WEP", "WEP"], ["nopass", "None"]]) : null}
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {select("level", "Error correction", [["L", "Low (7%)"], ["M", "Medium (15%)"], ["Q", "Quartile (25%)"], ["H", "High (30%)"]])}
                        {select("style", "Style", [["square", "Squares"], ["dots", "Dots"]])}
                        <div className="space-y-1">
                            <Label htmlFor={`${id}-fg`}>Colour</Label>
                            <input id={`${id}-fg`} type="color" className="h-9 w-full rounded border" value={v.fg} onChange={set("fg")} />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor={`${id}-bg`}>Background</Label>
                            <input id={`${id}-bg`} type="color" className="h-9 w-full rounded border" value={v.bg} onChange={set("bg")} />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-size`}>PNG size (px)</Label>
                        <input id={`${id}-size`} type="number" className={INPUT} value={v.size} onChange={set("size")} />
                    </div>
                </div>
                <div className="space-y-3">
                    {error ? <p className="text-sm text-destructive" role="alert">{error}</p> : null}
                    {svg ? (
                        <>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`} alt="QR code preview" className="h-64 w-64 rounded border [image-rendering:pixelated]" />
                            <div className="flex gap-2">
                                <Button type="button" onClick={png}>
                                    PNG
                                </Button>
                                <Button type="button" variant="outline" onClick={() => downloadBytes(new TextEncoder().encode(svg), "qr-code.svg", "image/svg+xml")}>
                                    SVG
                                </Button>
                            </div>
                            <p className="max-w-64 text-xs text-muted-foreground">Keep dark colours on a light background, and test-scan before printing.</p>
                        </>
                    ) : null}
                </div>
            </div>
        </ToolFrame>
    );
}
