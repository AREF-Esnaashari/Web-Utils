"use client";

import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { buildSitemapXml, type ChangeFreq } from "@/lib/sitemap-xml-generator";

const CHANGEFREQ_OPTIONS: Array<{ value: ChangeFreq; label: string }> = [
    { value: "", label: "None" },
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
    { value: "yearly", label: "Yearly" },
    { value: "always", label: "Always" },
    { value: "hourly", label: "Hourly" },
    { value: "never", label: "Never" },
];

export function SitemapXmlGeneratorPage() {
    const [urls, setUrls] = useState("https://example.com/\nhttps://example.com/about\nhttps://example.com/contact");
    const [lastmod, setLastmod] = useState("");
    const [changefreq, setChangefreq] = useState<ChangeFreq>("weekly");
    const [priority, setPriority] = useState("0.8");
    const [copied, setCopied] = useState(false);

    const result = buildSitemapXml(urls, { lastmod, changefreq, priority });

    const copyXml = async () => {
        try {
            await navigator.clipboard.writeText(result.xml);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            // Clipboard unavailable in restricted contexts.
        }
    };

    const downloadXml = () => {
        const blob = new Blob([result.xml], { type: "application/xml" });
        const href = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = href;
        a.download = "sitemap.xml";
        a.click();
        URL.revokeObjectURL(href);
    };

    return (
        <ToolFrame
            name="Sitemap XML Generator"
            description="Generate a valid sitemap.xml file from a list of URLs locally in your browser."
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="sitemap-urls">URLs (one per line)</Label>
                    <textarea
                        id="sitemap-urls"
                        rows={6}
                        className="block w-full rounded-md border bg-background p-2 font-mono text-sm text-foreground"
                        value={urls}
                        onChange={(e) => setUrls(e.target.value)}
                        placeholder="https://example.com/"
                    />
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="space-y-2">
                        <Label htmlFor="sitemap-lastmod">Last modified (YYYY-MM-DD)</Label>
                        <input
                            id="sitemap-lastmod"
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={lastmod}
                            onChange={(e) => setLastmod(e.target.value)}
                            placeholder="2026-12-20"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="sitemap-changefreq">Change frequency</Label>
                        <select
                            id="sitemap-changefreq"
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={changefreq}
                            onChange={(e) => setChangefreq(e.target.value as ChangeFreq)}
                        >
                            {CHANGEFREQ_OPTIONS.map((opt) => (
                                <option key={opt.label} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="sitemap-priority">Priority (0.0 – 1.0)</Label>
                        <input
                            id="sitemap-priority"
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            placeholder="0.8"
                        />
                    </div>
                </div>
                <div className="space-y-1 text-sm text-muted-foreground" aria-live="polite">
                    <div className="flex flex-wrap items-center gap-2">
                        <span>{result.validCount} valid URL{result.validCount === 1 ? "" : "s"}</span>
                        {result.invalidLines.length > 0 && (
                            <span className="text-destructive">· {result.invalidLines.length} invalid line{result.invalidLines.length === 1 ? "" : "s"} skipped</span>
                        )}
                    </div>
                    {result.warnings.map((warning) => (
                        <p key={warning} role="alert" className="text-destructive">{warning}</p>
                    ))}
                </div>
                <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="sitemap-output">Generated sitemap.xml</Label>
                        <div className="flex gap-2">
                            <Button type="button" variant="outline" size="sm" onClick={copyXml}>
                                {copied ? "Copied" : "Copy XML"}
                            </Button>
                            <Button type="button" variant="outline" size="sm" onClick={downloadXml}>
                                Download
                            </Button>
                        </div>
                    </div>
                    <textarea
                        id="sitemap-output"
                        readOnly
                        rows={10}
                        className="block w-full rounded-md border bg-muted/30 p-2 font-mono text-xs text-foreground"
                        value={result.xml}
                    />
                </div>
            </div>
        </ToolFrame>
    );
}
