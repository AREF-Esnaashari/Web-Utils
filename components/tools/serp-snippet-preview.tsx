"use client";

import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildSerpPreview, serpMetaTags, type SerpDevice } from "@/lib/serp-snippet";
import { cn } from "@/lib/utils";

function Meter({ label, value, max, unit }: { label: string; value: number; max: number; unit: string }) {
    const pct = Math.min(100, (value / max) * 100);
    const over = value > max;
    return (
        <div className="space-y-1">
            <div className="flex justify-between text-xs text-muted-foreground">
                <span>{label}</span>
                <span className={over ? "text-destructive" : undefined}>
                    {Math.round(value)} / {max} {unit}
                </span>
            </div>
            <div className="h-1.5 rounded bg-muted" aria-hidden="true">
                <div className={cn("h-1.5 rounded", over ? "bg-destructive" : "bg-primary")} style={{ width: `${pct}%` }} />
            </div>
        </div>
    );
}

export function SerpSnippetPreviewPage() {
    const [title, setTitle] = useState("SERP Snippet Preview – See Your Google Result Before You Publish");
    const [url, setUrl] = useState("https://www.example.com/tools/serp-snippet-preview");
    const [description, setDescription] = useState(
        "Type a title, URL and meta description to see how your page looks in Google search results on desktop and mobile, with pixel-accurate truncation and length tips.",
    );
    const [device, setDevice] = useState<SerpDevice>("desktop");
    const [copied, setCopied] = useState(false);

    const preview = buildSerpPreview({ title, url, description, device });
    const tags = serpMetaTags(title, description);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(tags);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            setCopied(false);
        }
    };

    return (
        <ToolFrame
            name="Serp Snippet Preview"
            description="Preview how your title, URL and meta description appear in Google results on desktop and mobile."
        >
            <div className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor="serp-title">Title tag</Label>
                    <Input id="serp-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Page title" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="serp-url">Page URL</Label>
                    <Input
                        id="serp-url"
                        type="url"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://example.com/page"
                        aria-invalid={Boolean(url.trim()) && !preview.breadcrumb}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="serp-description">Meta description</Label>
                    <Textarea
                        id="serp-description"
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="A short summary of the page"
                    />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                    <Meter label={`Title (${preview.titleChars} chars)`} value={preview.title.truncated ? preview.limits.titlePx + 1 : preview.title.widthPx} max={preview.limits.titlePx} unit="px" />
                    <Meter label={`Description (${preview.descriptionChars} chars)`} value={preview.description.truncated ? preview.limits.descriptionPx + 1 : preview.description.widthPx} max={preview.limits.descriptionPx} unit="px" />
                </div>

                <div role="radiogroup" aria-label="Device" className="inline-flex rounded-md border p-0.5">
                    {(["desktop", "mobile"] as const).map((d) => (
                        <button
                            key={d}
                            type="button"
                            role="radio"
                            aria-checked={device === d}
                            onClick={() => setDevice(d)}
                            className={cn(
                                "rounded px-3 py-1 text-sm capitalize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                device === d ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                            )}
                        >
                            {d}
                        </button>
                    ))}
                </div>

                <section aria-live="polite" aria-label="Search result preview" className="space-y-3">
                    <div
                        className={cn(
                            "rounded-lg border bg-white p-4 font-[Arial,sans-serif] text-[#202124]",
                            device === "mobile" ? "max-w-[412px]" : "max-w-[652px]",
                        )}
                    >
                        <div className="flex items-center gap-3">
                            <div className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[#dadce0] bg-[#f1f3f4] text-xs text-[#5f6368]" aria-hidden="true">
                                {(preview.breadcrumb?.host[0] ?? "?").toUpperCase()}
                            </div>
                            <div className="min-w-0 leading-tight">
                                <div className="truncate text-sm">{preview.breadcrumb?.host ?? "example.com"}</div>
                                <div className="truncate text-xs text-[#4d5156]">
                                    {preview.breadcrumb
                                        ? [preview.breadcrumb.site, ...preview.breadcrumb.crumbs].join(" › ")
                                        : "https://example.com"}
                                </div>
                            </div>
                        </div>
                        <div className="mt-2 text-[20px] leading-[1.3] text-[#1a0dab]">{preview.title.text || "Your page title"}</div>
                        <p className="mt-1 text-[14px] leading-[1.58] text-[#4d5156]">
                            {preview.description.text || "Your meta description appears here."}
                        </p>
                    </div>

                    {preview.warnings.length > 0 && (
                        <ul className="space-y-1 text-sm">
                            {preview.warnings.map((w) => (
                                <li
                                    key={w.message}
                                    className={w.level === "error" ? "text-destructive" : w.level === "warning" ? "text-amber-600 dark:text-amber-400" : "text-muted-foreground"}
                                >
                                    {w.message}
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                {tags && (
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="serp-tags">HTML tags</Label>
                            <Button type="button" variant="outline" size="sm" onClick={copy}>
                                {copied ? "Copied" : "Copy"}
                            </Button>
                        </div>
                        <Textarea id="serp-tags" readOnly rows={2} value={tags} className="font-mono text-xs" />
                    </div>
                )}
                <p className="text-xs text-muted-foreground">
                    Widths are estimated with Arial metrics. Google may rewrite titles and descriptions, so treat this as a close guide.
                </p>
            </div>
        </ToolFrame>
    );
}
