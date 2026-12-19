"use client";
import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { generateMetaTags } from "@/lib/meta-tag-generator";
export function MetaTagGeneratorPage() {
    const [fields, setFields] = useState({ title: "", description: "", url: "", image: "" });
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);
    let output = "", error = "";
    try { output = generateMetaTags(fields); } catch (caught) { if (submitted) error = caught instanceof Error ? caught.message : "Check your inputs."; }
    const update = (key: keyof typeof fields, value: string) => { setFields((current) => ({ ...current, [key]: value })); setMessage(""); };
    async function copy() { try { await navigator.clipboard.writeText(output); setMessage("Copied."); } catch { setMessage("Copy failed. Select the output and copy it manually."); } }
    const inputClass = "block w-full rounded-md border bg-background p-2 text-foreground";
    return <ToolFrame name="Meta Tag Generator" description="Generate escaped HTML title, description and Open Graph tags in your browser.">
        <div className="space-y-4">
            <div className="space-y-2"><Label htmlFor="meta-title">Page title</Label><input id="meta-title" className={inputClass} value={fields.title} onChange={(e) => update("title", e.target.value)}/></div>
            <div className="space-y-2"><Label htmlFor="meta-description">Description</Label><Textarea id="meta-description" value={fields.description} onChange={(e) => update("description", e.target.value)}/></div>
            <div className="space-y-2"><Label htmlFor="meta-url">Page URL (optional)</Label><input id="meta-url" type="url" className={inputClass} value={fields.url} onChange={(e) => update("url", e.target.value)} placeholder="https://example.com/"/></div>
            <div className="space-y-2"><Label htmlFor="meta-image">Image URL (optional)</Label><input id="meta-image" type="url" className={inputClass} value={fields.image} onChange={(e) => update("image", e.target.value)} placeholder="https://example.com/image.jpg"/></div>
            <Button type="button" onClick={() => setSubmitted(true)}>Generate</Button>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <div className="space-y-2"><Label htmlFor="meta-output">HTML tags</Label><Textarea id="meta-output" value={output} readOnly rows={8} placeholder="Enter a title and description to preview tags"/></div>
            <Button type="button" variant="outline" disabled={!output} onClick={() => void copy()}>Copy</Button><p className="text-sm" aria-live="polite">{message}</p>
        </div>
    </ToolFrame>;
}
