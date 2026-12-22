"use client";

import { useEffect, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { fingerprintBits, sha256Hex } from "@/lib/interactive-helpers";

interface Signal {
    group: string;
    name: string;
    value: string;
    /** Rough number of distinct values seen across browsers, for the entropy estimate. */
    values: number;
}

async function collect(): Promise<Signal[]> {
    const n = navigator as Navigator & { deviceMemory?: number; connection?: { effectiveType?: string }; userAgentData?: { brands?: { brand: string; version: string }[]; platform?: string; mobile?: boolean } };
    const s: Signal[] = [];
    const add = (group: string, name: string, value: unknown, values: number) => s.push({ group, name, value: value === undefined || value === "" ? "not available" : String(value), values });
    add("Browser", "User agent", n.userAgent, 600);
    if (n.userAgentData) add("Browser", "Client hints", n.userAgentData.brands?.map((b) => `${b.brand} ${b.version}`).join(", "), 50);
    add("Browser", "Languages", n.languages?.join(", "), 30);
    add("Browser", "Do Not Track", n.doNotTrack ?? "not set", 3);
    add("Browser", "Cookies enabled", n.cookieEnabled, 2);
    add("Browser", "PDF viewer", n.pdfViewerEnabled, 2);
    add("Device", "Platform", n.userAgentData?.platform ?? n.platform, 10);
    add("Device", "CPU threads", n.hardwareConcurrency, 12);
    add("Device", "Memory (GB, rounded)", n.deviceMemory, 6);
    add("Device", "Touch points", n.maxTouchPoints, 6);
    add("Screen", "Screen size", `${screen.width} × ${screen.height}`, 80);
    add("Screen", "Available size", `${screen.availWidth} × ${screen.availHeight}`, 40);
    add("Screen", "Pixel ratio", devicePixelRatio, 10);
    add("Screen", "Colour depth", screen.colorDepth, 3);
    add("Screen", "Colour gamut", matchMedia("(color-gamut: p3)").matches ? "P3" : "sRGB", 2);
    add("Screen", "Dark mode", matchMedia("(prefers-color-scheme: dark)").matches, 2);
    add("Screen", "Reduced motion", matchMedia("(prefers-reduced-motion: reduce)").matches, 2);
    const tz = Intl.DateTimeFormat().resolvedOptions();
    add("Locale", "Time zone", tz.timeZone, 60);
    add("Locale", "UTC offset (min)", -new Date().getTimezoneOffset(), 25);
    add("Locale", "Number format", (1234567.89).toLocaleString(), 10);
    add("Network", "Connection", n.connection?.effectiveType, 4);
    try {
        const c = document.createElement("canvas");
        c.width = 240;
        c.height = 60;
        const ctx = c.getContext("2d")!;
        ctx.textBaseline = "top";
        ctx.font = "16px Arial";
        ctx.fillStyle = "#f60";
        ctx.fillRect(100, 1, 62, 20);
        ctx.fillStyle = "#069";
        ctx.fillText("Web Utils fingerprint ✓ 😃", 2, 15);
        ctx.fillStyle = "rgba(102,204,0,0.7)";
        ctx.fillText("Web Utils fingerprint ✓ 😃", 4, 17);
        add("Rendering", "Canvas hash", (await sha256Hex(c.toDataURL())).slice(0, 16), 1000);
    } catch {
        add("Rendering", "Canvas hash", "blocked", 1);
    }
    try {
        const gl = document.createElement("canvas").getContext("webgl");
        const ext = gl?.getExtension("WEBGL_debug_renderer_info");
        add("Rendering", "WebGL vendor", ext ? gl!.getParameter(ext.UNMASKED_VENDOR_WEBGL) : gl?.getParameter(gl.VENDOR), 20);
        add("Rendering", "WebGL renderer", ext ? gl!.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl?.getParameter(gl.RENDERER), 300);
    } catch {
        add("Rendering", "WebGL", "blocked", 1);
    }
    const fonts = ["Arial", "Calibri", "Cambria", "Comic Sans MS", "Consolas", "Courier New", "Georgia", "Helvetica Neue", "Menlo", "Segoe UI", "SF Pro Text", "Tahoma", "Times New Roman", "Trebuchet MS", "Ubuntu", "Verdana", "Roboto", "Noto Sans"];
    const ctx = document.createElement("canvas").getContext("2d")!;
    const width = (f: string) => {
        ctx.font = `20px ${f}`;
        return ctx.measureText("mmmmmmmmmmlli1WwQq").width;
    };
    const base = width("monospace");
    const found = fonts.filter((f) => width(`"${f}", monospace`) !== base);
    add("Fonts", "Detected fonts", `${found.length}: ${found.join(", ")}`, 2 ** Math.min(found.length, 12));
    return s;
}

export function BrowserFingerprintViewerPage() {
    const [signals, setSignals] = useState<Signal[] | null>(null);
    const [hash, setHash] = useState("");
    const run = async () => {
        const s = await collect();
        setSignals(s);
        setHash((await sha256Hex(s.map((x) => `${x.name}=${x.value}`).join("|"))).slice(0, 20));
    };
    useEffect(() => {
        const t = setTimeout(() => void run(), 0);
        return () => clearTimeout(t);
    }, []);

    const groups = signals ? [...new Set(signals.map((s) => s.group))] : [];
    return (
        <ToolFrame name="Browser Fingerprint Viewer" description="See what your browser reveals to every website it visits. Nothing is sent anywhere.">
            {signals ? (
                <div className="space-y-5">
                    <div className="rounded-md border p-4">
                        <p className="text-sm text-muted-foreground">Combined fingerprint</p>
                        <p className="font-mono text-lg break-all">{hash}</p>
                        <p className="mt-1 text-sm">
                            About <strong>{fingerprintBits(signals)} bits</strong> of identifying information. Around 33 bits is enough to single out one browser among everyone online; private modes and anti-fingerprinting settings lower this.
                        </p>
                    </div>
                    {groups.map((g) => (
                        <section key={g}>
                            <h2 className="mb-2 text-base font-semibold">{g}</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <tbody>
                                        {signals.filter((s) => s.group === g).map((s) => (
                                            <tr key={s.name} className="border-b align-top">
                                                <th scope="row" className="w-48 py-1.5 pr-3 text-left font-medium">
                                                    {s.name}
                                                </th>
                                                <td className="py-1.5 break-all">{s.value}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    ))}
                    <Button type="button" variant="outline" onClick={() => void run()}>
                        Check again
                    </Button>
                </div>
            ) : (
                <p className="text-sm text-muted-foreground">Reading your browser…</p>
            )}
        </ToolFrame>
    );
}
