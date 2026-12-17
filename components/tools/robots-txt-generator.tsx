"use client";

import { useState } from "react";
import { downloadBytes } from "@/components/offline/download";
import { ToolFrame } from "@/components/tools/_frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { generateRobotsTxt } from "@/lib/robots-txt";

/** Builds one robots.txt crawler group plus an optional sitemap line, entirely in the browser. */
export function RobotsTxtGeneratorPage() {
    const [userAgent, setUserAgent] = useState("*");
    const [allow, setAllow] = useState("");
    const [disallow, setDisallow] = useState("");
    const [sitemap, setSitemap] = useState("");
    const [message, setMessage] = useState("");

    let output = "";
    let error = "";
    try {
        output = generateRobotsTxt({ userAgent, allow, disallow, sitemap });
    } catch (caught) {
        error = caught instanceof Error ? caught.message : "Check the input fields.";
    }

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(output);
            setMessage("Copied to clipboard.");
        } catch {
            setMessage("Could not copy. Select the output and copy it manually.");
        }
    };

    const download = () => downloadBytes(new TextEncoder().encode(output), "robots.txt", "text/plain;charset=utf-8");

    return (
        <ToolFrame name="Robots.txt Generator" description="Create a crawler rule group and optional sitemap declaration on your device.">
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="robots-agent">User agent</Label>
                    <Input id="robots-agent" value={userAgent} onChange={(e) => setUserAgent(e.target.value)} placeholder="*" />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="robots-allow">Allow paths (one per line)</Label>
                    <Textarea id="robots-allow" value={allow} onChange={(e) => setAllow(e.target.value)} placeholder="/public" />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="robots-disallow">Disallow paths (one per line)</Label>
                    <Textarea id="robots-disallow" value={disallow} onChange={(e) => setDisallow(e.target.value)} placeholder="/private" />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="robots-sitemap">Sitemap URL (optional)</Label>
                    <Input
                        id="robots-sitemap"
                        type="url"
                        value={sitemap}
                        onChange={(e) => setSitemap(e.target.value)}
                        placeholder="https://example.com/sitemap.xml"
                    />
                </div>

                {error && (
                    <p role="alert" className="text-sm text-destructive">
                        {error}
                    </p>
                )}

                <div className="space-y-2">
                    <Label htmlFor="robots-output">robots.txt</Label>
                    <Textarea id="robots-output" readOnly value={output} rows={7} />
                </div>

                <p className="text-sm text-muted-foreground">
                    With no paths, the file allows crawling of the whole site. Place the downloaded file at the root of your site, e.g.
                    https://example.com/robots.txt.
                </p>

                <div className="flex flex-wrap gap-2">
                    <Button type="button" disabled={!output} onClick={() => void copy()}>
                        Copy
                    </Button>
                    <Button type="button" variant="outline" disabled={!output} onClick={download}>
                        Download robots.txt
                    </Button>
                </div>

                <p aria-live="polite" className="text-sm">
                    {message}
                </p>
            </div>
        </ToolFrame>
    );
}
