"use client";

import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    buildOgTags,
    clipForPlatform,
    EMPTY_OG_TAGS,
    extractOgTags,
    resolvePreview,
    type OgTags,
    type PreviewPlatform,
    type ResolvedCard,
} from "@/lib/open-graph-preview";
import { cn } from "@/lib/utils";

const FIELDS: { key: keyof OgTags; label: string; placeholder: string; long?: boolean }[] = [
    { key: "title", label: "og:title", placeholder: "Page headline" },
    { key: "description", label: "og:description", placeholder: "One or two sentences", long: true },
    { key: "url", label: "og:url", placeholder: "https://example.com/page" },
    { key: "image", label: "og:image", placeholder: "https://example.com/card.png" },
    { key: "imageAlt", label: "og:image:alt", placeholder: "What the image shows" },
    { key: "siteName", label: "og:site_name", placeholder: "Example" },
    { key: "type", label: "og:type", placeholder: "website" },
    { key: "twitterCard", label: "twitter:card", placeholder: "summary_large_image" },
];

const PLATFORMS: { id: PreviewPlatform; label: string }[] = [
    { id: "facebook", label: "Facebook" },
    { id: "x", label: "X" },
    { id: "linkedin", label: "LinkedIn" },
    { id: "slack", label: "Slack" },
];

const INITIAL: OgTags = {
    ...EMPTY_OG_TAGS,
    title: "Open Graph Preview – Check Your Link Cards",
    description: "See how your page looks when shared on Facebook, X, LinkedIn and Slack before you post it.",
    url: "https://example.com/open-graph-preview",
    image: "https://example.com/og/open-graph-preview.png",
    siteName: "Example",
    type: "website",
    twitterCard: "summary_large_image",
};

function CardImage({ card, load, className }: { card: ResolvedCard; load: boolean; className: string }) {
    if (card.image && load) {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={card.image} alt={card.imageAlt} className={cn("object-cover", className)} referrerPolicy="no-referrer" />;
    }
    return (
        <div className={cn("flex items-center justify-center bg-muted p-2 text-center text-xs text-muted-foreground", className)}>
            {card.image ? "Image not loaded" : "No og:image"}
        </div>
    );
}

function Card({ platform, card, load }: { platform: PreviewPlatform; card: ResolvedCard; load: boolean }) {
    const c = clipForPlatform(card, platform);
    const title = c.title || "Untitled page";
    if (platform === "slack") {
        return (
            <div className="border-l-4 border-muted-foreground/40 pl-3 text-sm">
                <div className="font-semibold">{c.siteName || "Site"}</div>
                <div className="font-semibold text-sky-700 dark:text-sky-400">{title}</div>
                {c.description && <div className="text-muted-foreground">{c.description}</div>}
                <CardImage card={c} load={load} className="mt-2 aspect-[1.91/1] w-full max-w-xs rounded" />
            </div>
        );
    }
    if (platform === "x" && !c.largeImage) {
        return (
            <div className="flex overflow-hidden rounded-xl border text-sm">
                <CardImage card={c} load={load} className="size-28 shrink-0" />
                <div className="min-w-0 p-3">
                    <div className="text-muted-foreground">{c.domain}</div>
                    <div className="font-medium">{title}</div>
                    <div className="line-clamp-2 text-muted-foreground">{c.description}</div>
                </div>
            </div>
        );
    }
    return (
        <div className={cn("overflow-hidden border text-sm", platform === "x" ? "rounded-xl" : "rounded")}>
            <CardImage card={c} load={load} className="aspect-[1.91/1] w-full" />
            <div className={cn("space-y-0.5 p-3", platform === "facebook" && "bg-muted/50")}>
                {platform !== "x" && <div className="text-xs uppercase text-muted-foreground">{c.domain || "example.com"}</div>}
                <div className="font-semibold">{title}</div>
                {c.description && <div className="line-clamp-2 text-muted-foreground">{c.description}</div>}
                {platform === "x" && <div className="text-xs text-muted-foreground">From {c.domain || "example.com"}</div>}
            </div>
        </div>
    );
}

export function OpenGraphPreviewPage() {
    const [tags, setTags] = useState<OgTags>(INITIAL);
    const [html, setHtml] = useState("");
    const [platform, setPlatform] = useState<PreviewPlatform>("facebook");
    const [loadImages, setLoadImages] = useState(false);
    const [notice, setNotice] = useState("");

    const preview = resolvePreview(tags);
    const output = buildOgTags(tags);

    const extract = () => {
        if (!html.trim()) {
            setNotice("Paste the page HTML (or just its <head>) first.");
            return;
        }
        const found = extractOgTags(html);
        const count = Object.values(found).filter(Boolean).length;
        if (count === 0) {
            setNotice("No meta, title or canonical tags were found in the pasted HTML.");
            return;
        }
        setTags(found);
        setNotice(`Extracted ${count} tag${count === 1 ? "" : "s"}.`);
    };

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(output);
            setNotice("Meta tags copied.");
        } catch {
            setNotice("Copy failed. Select the text and copy it manually.");
        }
    };

    return (
        <ToolFrame
            name="Open Graph Preview"
            description="Preview how a link looks when shared on Facebook, X, LinkedIn and Slack, and fix missing Open Graph tags."
        >
            <div className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor="og-html">Paste page HTML (optional)</Label>
                    <Textarea
                        id="og-html"
                        rows={4}
                        value={html}
                        onChange={(e) => setHtml(e.target.value)}
                        placeholder={'<meta property="og:title" content="...">'}
                        spellCheck={false}
                        className="font-mono text-xs"
                    />
                    <Button type="button" variant="outline" size="sm" onClick={extract}>
                        Extract tags
                    </Button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                    {FIELDS.map((f) => (
                        <div key={f.key} className={cn("space-y-1", f.long && "sm:col-span-2")}>
                            <Label htmlFor={`og-${f.key}`} className="font-mono text-xs">
                                {f.label}
                            </Label>
                            {f.long ? (
                                <Textarea
                                    id={`og-${f.key}`}
                                    rows={2}
                                    value={tags[f.key]}
                                    placeholder={f.placeholder}
                                    onChange={(e) => setTags({ ...tags, [f.key]: e.target.value })}
                                />
                            ) : (
                                <Input
                                    id={`og-${f.key}`}
                                    value={tags[f.key]}
                                    placeholder={f.placeholder}
                                    onChange={(e) => setTags({ ...tags, [f.key]: e.target.value })}
                                />
                            )}
                        </div>
                    ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div role="tablist" aria-label="Platform" className="inline-flex rounded-md border p-0.5">
                        {PLATFORMS.map((p) => (
                            <button
                                key={p.id}
                                type="button"
                                role="tab"
                                aria-selected={platform === p.id}
                                onClick={() => setPlatform(p.id)}
                                className={cn(
                                    "rounded px-3 py-1 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                    platform === p.id ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                                )}
                            >
                                {p.label}
                            </button>
                        ))}
                    </div>
                    <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={loadImages} onChange={(e) => setLoadImages(e.target.checked)} />
                        Load image from its URL
                    </label>
                </div>

                <section aria-label={`${platform} preview`} className="max-w-lg">
                    <Card platform={platform} card={platform === "x" ? preview.x : preview.card} load={loadImages} />
                </section>

                <div aria-live="polite" className="space-y-2">
                    {notice && <p className="text-sm">{notice}</p>}
                    {preview.issues.length === 0 ? (
                        <p className="text-sm text-primary">All key Open Graph and Twitter tags are present.</p>
                    ) : (
                        <ul className="space-y-1 text-sm">
                            {preview.issues.map((i) => (
                                <li key={i.message} className={i.level === "error" ? "text-destructive" : "text-amber-600 dark:text-amber-400"}>
                                    {i.message}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="og-output">Meta tags</Label>
                        <Button type="button" variant="outline" size="sm" onClick={copy} disabled={!output}>
                            Copy
                        </Button>
                    </div>
                    <Textarea id="og-output" readOnly rows={6} value={output} className="font-mono text-xs" />
                </div>
                <p className="text-xs text-muted-foreground">
                    Everything runs on this device. The page is never fetched; images load only if you tick the box above.
                </p>
            </div>
        </ToolFrame>
    );
}
