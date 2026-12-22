"use client";

import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    CAPTION_PLATFORMS,
    DEFAULT_CAPTION_OPTIONS,
    formatCaption,
    type CaptionOptions,
    type CaptionPlatform,
    type CaptionResult,
} from "@/lib/caption-formatter";
import { downloadBytes } from "@/lib/download";

const SAMPLE = `New drop is live!


Swipe to see every colour 👉
Tag a friend who needs this. #summer #style

#Summer #newin`;

function run(text: string, options: CaptionOptions): { result: CaptionResult | null; error: string } {
    try {
        return { result: formatCaption(text, options), error: "" };
    } catch (e) {
        return { result: null, error: e instanceof Error ? e.message : "Could not format this caption." };
    }
}

export function CaptionFormatterPage() {
    const [text, setText] = useState(SAMPLE);
    const [options, setOptions] = useState<CaptionOptions>(DEFAULT_CAPTION_OPTIONS);
    const [status, setStatus] = useState("");

    const { result, error } = run(text, options);

    const set = <K extends keyof CaptionOptions>(key: K, value: CaptionOptions[K]) =>
        setOptions((prev) => ({ ...prev, [key]: value }));

    const copy = async () => {
        if (!result) return;
        try {
            if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable.");
            await navigator.clipboard.writeText(result.caption);
            setStatus("Caption copied.");
        } catch {
            setStatus("Could not copy to clipboard. Check browser clipboard permissions and try again.");
        }
    };

    return (
        <ToolFrame
            name="Caption Formatter"
            description="Clean up social media captions, keep line breaks from collapsing, gather hashtags at the end and check platform limits. Runs locally in your browser."
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="caption-input">Caption</Label>
                    <Textarea id="caption-input" rows={8} value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste your caption" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="caption-platform">Platform</Label>
                        <select
                            id="caption-platform"
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={options.platform}
                            onChange={(e) => set("platform", e.target.value as CaptionPlatform)}
                        >
                            {(Object.keys(CAPTION_PLATFORMS) as CaptionPlatform[]).map((id) => (
                                <option key={id} value={id}>
                                    {CAPTION_PLATFORMS[id].name} ({CAPTION_PLATFORMS[id].maxChars.toLocaleString("en-US")} chars)
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="caption-blank-lines">Max blank lines between paragraphs</Label>
                        <select
                            id="caption-blank-lines"
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={options.maxBlankLines}
                            onChange={(e) => set("maxBlankLines", Number(e.target.value))}
                        >
                            {[0, 1, 2, 3, 4, 5].map((n) => (
                                <option key={n} value={n}>{n}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                    {([
                        ["preserveBlankLines", "Keep blank lines (invisible spacer)"],
                        ["moveHashtagsToEnd", "Move hashtags to the end"],
                        ["dedupeHashtags", "Remove duplicate hashtags"],
                    ] as const).map(([key, label]) => (
                        <div key={key} className="flex items-center gap-2">
                            <Checkbox id={`caption-${key}`} checked={options[key]} onCheckedChange={(v) => set(key, v === true)} />
                            <Label htmlFor={`caption-${key}`} className="font-normal">{label}</Label>
                        </div>
                    ))}
                </div>
                {error ? (
                    <p role="alert" className="text-sm text-destructive">{error}</p>
                ) : result && (
                    <div className="space-y-4" aria-live="polite">
                        <div className="grid gap-3 rounded-md border p-4 grid-cols-2 sm:grid-cols-5">
                            {[
                                ["Characters", `${result.stats.characters} / ${result.limits.maxChars.toLocaleString("en-US")}`],
                                ["Words", result.stats.words],
                                ["Lines", result.stats.lines],
                                ["Hashtags", result.limits.maxHashtags === null ? result.stats.hashtags : `${result.stats.hashtags} / ${result.limits.maxHashtags}`],
                                ["Mentions", result.stats.mentions],
                            ].map(([label, value]) => (
                                <div key={label}>
                                    <div className="text-xs text-muted-foreground">{label}</div>
                                    <div className="text-lg font-semibold">{value}</div>
                                </div>
                            ))}
                        </div>
                        {result.warnings.map((w) => (
                            <p key={w} role="alert" className="text-sm text-destructive">{w}</p>
                        ))}
                        <div className="space-y-2">
                            <Label htmlFor="caption-output">Formatted caption</Label>
                            <Textarea id="caption-output" rows={8} readOnly value={result.caption} />
                            <div className="flex flex-wrap gap-2">
                                <Button type="button" onClick={copy}>Copy caption</Button>
                                <Button type="button" variant="outline" onClick={() => downloadBytes(new TextEncoder().encode(result.caption), "caption.txt", "text/plain;charset=utf-8")}>
                                    Download .txt
                                </Button>
                            </div>
                            {status && <p className="text-sm text-muted-foreground" role="status">{status}</p>}
                        </div>
                        <div className="space-y-1 rounded-md border p-4 text-sm">
                            <h2 className="font-medium">Feed preview ({result.limits.name})</h2>
                            <p className="whitespace-pre-wrap text-muted-foreground">{result.preview}</p>
                            {result.truncated && (
                                <p className="text-xs text-muted-foreground">
                                    Only the first {result.limits.previewChars} characters show before “more”. Put your hook there.
                                </p>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </ToolFrame>
    );
}
