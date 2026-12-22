"use client";

import { useId, useMemo, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadBytes } from "@/lib/download";

const SIGS: [string, string, number[]][] = [["image/png", "png", [0x89, 0x50, 0x4e, 0x47]], ["image/jpeg", "jpg", [0xff, 0xd8, 0xff]], ["image/gif", "gif", [0x47, 0x49, 0x46]], ["image/webp", "webp", [0x52, 0x49, 0x46, 0x46]], ["image/bmp", "bmp", [0x42, 0x4d]], ["image/x-icon", "ico", [0, 0, 1, 0]]];

function decode(input: string): { bytes: Uint8Array; mime: string; ext: string } {
    const s = input.trim();
    if (!s) throw new Error("Paste a Base64 string or a data: URL.");
    const m = /^data:([\w/+.-]+)?(;[^,]*)?,([\s\S]*)$/.exec(s);
    const raw = (m ? m[3] : s).replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
    if (m && !/;base64/i.test(m[2] ?? "")) {
        const text = decodeURIComponent(raw);
        return { bytes: new TextEncoder().encode(text), mime: m[1] || "image/svg+xml", ext: "svg" };
    }
    let bin: string;
    try {
        bin = atob(raw + "=".repeat((4 - (raw.length % 4)) % 4));
    } catch {
        throw new Error("This is not valid Base64.");
    }
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const sig = SIGS.find(([, , b]) => b.every((v, i) => bytes[i] === v));
    if (sig) return { bytes, mime: sig[0], ext: sig[1] };
    if (/^\s*<(\?xml|svg)/.test(new TextDecoder().decode(bytes.subarray(0, 100)))) return { bytes, mime: "image/svg+xml", ext: "svg" };
    if (m?.[1]?.startsWith("image/")) return { bytes, mime: m[1], ext: m[1].split("/")[1].replace("jpeg", "jpg").replace(/\+.*/, "") };
    throw new Error("The decoded data is not a recognised image (PNG, JPG, GIF, WebP, BMP, ICO or SVG).");
}

export function Base64ToImagePage() {
    const id = useId();
    const [text, setText] = useState("");
    const result = useMemo(() => {
        if (!text.trim()) return null;
        try {
            const d = decode(text);
            return { ...d, url: URL.createObjectURL(new Blob([d.bytes as BlobPart], { type: d.mime })), error: null };
        } catch (e) {
            return { error: (e as Error).message } as const;
        }
    }, [text]);

    return (
        <ToolFrame name="BASE64 To Image" description="Paste a Base64 string or data URL to preview and download the image.">
            <div className="space-y-4">
                <div className="space-y-1">
                    <Label htmlFor={`${id}-b64`}>Base64 or data URL</Label>
                    <Textarea id={`${id}-b64`} rows={6} className="font-mono text-xs" placeholder="data:image/png;base64,iVBORw0KGgo…" value={text} onChange={(e) => setText(e.target.value)} />
                </div>
                {result?.error ? <p className="text-sm text-destructive" role="alert">{result.error}</p> : null}
                {result && !result.error && "url" in result ? (
                    <div className="space-y-3">
                        <div className="rounded-md border p-2" style={{ backgroundImage: "repeating-conic-gradient(#8882 0 25%, transparent 0 50%)", backgroundSize: "16px 16px" }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={result.url} alt="Decoded" className="mx-auto max-h-96 max-w-full" />
                        </div>
                        <p className="text-sm text-muted-foreground">
                            {result.mime} · {result.bytes.length.toLocaleString("en-US")} bytes
                        </p>
                        <Button type="button" onClick={() => downloadBytes(result.bytes, `image.${result.ext}`, result.mime)}>
                            Download image.{result.ext}
                        </Button>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
