"use client";

import { useEffect, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { parseUserAgent } from "@/lib/dev-helpers";

type Row = { label: string; value: string };

function collect(): { group: string; rows: Row[] }[] {
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { effectiveType?: string; downlink?: number; saveData?: boolean } };
    const ua = parseUserAgent(nav.userAgent);
    const yes = (v: boolean) => (v ? "Yes" : "No");
    const media = (q: string) => window.matchMedia(q).matches;
    return [
        { group: "Browser", rows: [...ua.map((r) => ({ label: r.label, value: r.value })), { label: "User agent", value: nav.userAgent }, { label: "Language", value: `${nav.language} (${nav.languages.join(", ")})` }, { label: "Cookies enabled", value: yes(nav.cookieEnabled) }, { label: "Do Not Track", value: nav.doNotTrack === "1" ? "On" : "Off" }, { label: "Online", value: yes(nav.onLine) }] },
        { group: "Screen and window", rows: [{ label: "Screen", value: `${screen.width} × ${screen.height}` }, { label: "Available screen", value: `${screen.availWidth} × ${screen.availHeight}` }, { label: "Window (viewport)", value: `${window.innerWidth} × ${window.innerHeight}` }, { label: "Device pixel ratio", value: String(window.devicePixelRatio) }, { label: "Colour depth", value: `${screen.colorDepth}-bit` }, { label: "Orientation", value: screen.orientation?.type ?? "unknown" }] },
        { group: "Preferences", rows: [{ label: "Colour scheme", value: media("(prefers-color-scheme: dark)") ? "Dark" : "Light" }, { label: "Reduced motion", value: yes(media("(prefers-reduced-motion: reduce)")) }, { label: "High contrast", value: yes(media("(prefers-contrast: more)")) }, { label: "Touch input", value: nav.maxTouchPoints > 0 ? `Yes (${nav.maxTouchPoints} points)` : "No" }, { label: "Pointer", value: media("(pointer: fine)") ? "Fine (mouse)" : media("(pointer: coarse)") ? "Coarse (touch)" : "None" }] },
        { group: "Device and network", rows: [{ label: "Time zone", value: Intl.DateTimeFormat().resolvedOptions().timeZone }, { label: "CPU threads", value: String(nav.hardwareConcurrency ?? "unknown") }, { label: "Device memory", value: nav.deviceMemory ? `≈ ${nav.deviceMemory} GB` : "not reported" }, { label: "Connection", value: nav.connection?.effectiveType ? `${nav.connection.effectiveType}${nav.connection.downlink ? `, ~${nav.connection.downlink} Mb/s` : ""}${nav.connection.saveData ? ", data saver" : ""}` : "not reported" }] },
        { group: "Features", rows: [["WebGL", !!document.createElement("canvas").getContext("webgl")], ["WebGPU", "gpu" in nav], ["Service workers", "serviceWorker" in nav], ["WebAssembly", typeof WebAssembly === "object"], ["Web Share", "share" in nav], ["Clipboard API", !!nav.clipboard], ["Notifications", "Notification" in window], ["IndexedDB", "indexedDB" in window], ["Web Crypto", !!window.crypto?.subtle], ["Bluetooth", "bluetooth" in nav], ["USB", "usb" in nav]].map(([l, v]) => ({ label: String(l), value: yes(Boolean(v)) })) },
    ];
}

export function BrowserInfoPage() {
    const [groups, setGroups] = useState<{ group: string; rows: Row[] }[] | null>(null);
    useEffect(() => {
        const update = () => setGroups(collect());
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, []);
    const copy = () => {
        if (!groups) return;
        void navigator.clipboard?.writeText(groups.map((g) => `${g.group}\n${g.rows.map((r) => `  ${r.label}: ${r.value}`).join("\n")}`).join("\n\n"));
    };
    return (
        <ToolFrame name="Browser Info" description="See your browser, screen, preferences and supported features. Nothing is sent anywhere.">
            {!groups ? (
                <p className="text-sm text-muted-foreground">Reading browser details…</p>
            ) : (
                <div className="space-y-5">
                    <button type="button" onClick={copy} className="rounded-md border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        Copy all as text
                    </button>
                    {groups.map((g) => (
                        <section key={g.group}>
                            <h2 className="mb-2 text-sm font-semibold">{g.group}</h2>
                            <dl className="grid gap-x-6 gap-y-2 rounded-md border p-4 sm:grid-cols-2">
                                {g.rows.map((r) => (
                                    <div key={r.label} className="min-w-0">
                                        <dt className="text-xs text-muted-foreground">{r.label}</dt>
                                        <dd className="break-words text-sm">{r.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </section>
                    ))}
                </div>
            )}
        </ToolFrame>
    );
}
