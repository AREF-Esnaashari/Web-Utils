"use client";
import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatHashtags } from "@/lib/hashtag-formatter";

export function HashtagFormatterPage() {
    const [input, setInput] = useState("");
    const [separator, setSeparator] = useState<"space" | "newline">("space");
    const [deduplicate, setDeduplicate] = useState(true);
    const [message, setMessage] = useState("");
    let output = "";
    let error = "";
    if (input.trim()) {
        try { output = formatHashtags(input, { separator, deduplicate }); }
        catch (caught) { error = caught instanceof Error ? caught.message : "Check your hashtags."; }
    }
    async function copy() {
        try { await navigator.clipboard.writeText(output); setMessage("Copied."); }
        catch { setMessage("Copy failed. Select the output and copy it manually."); }
    }
    return <ToolFrame name="Hashtag Formatter" description="Format words or hashtags locally for your posts.">
        <div className="space-y-4">
            <div className="space-y-2"><Label htmlFor="hashtag-input">Words or hashtags</Label><Textarea id="hashtag-input" value={input} onChange={(e) => { setInput(e.target.value); setMessage(""); }} placeholder="design, #coding, Web_Utils" rows={5}/><p className="text-sm text-muted-foreground">Separate tags with spaces, commas or new lines. Each tag can contain letters, numbers and underscores.</p></div>
            <div className="space-y-2"><Label htmlFor="hashtag-separator">Separate output with</Label><select id="hashtag-separator" className="block w-full rounded-md border bg-background p-2" value={separator} onChange={(e) => setSeparator(e.target.value as "space" | "newline")}><option value="space">Spaces</option><option value="newline">New lines</option></select></div>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={deduplicate} onChange={(e) => setDeduplicate(e.target.checked)}/> Remove duplicate tags (case-insensitive)</label>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <div className="space-y-2"><Label htmlFor="hashtag-output">Formatted hashtags</Label><Textarea id="hashtag-output" value={output} readOnly rows={5} placeholder="Formatted hashtags appear here"/></div>
            <div className="flex gap-2"><Button type="button" onClick={() => void copy()} disabled={!output}>Copy</Button><Button type="button" variant="outline" onClick={() => { setInput(""); setMessage(""); }}>Clear</Button></div>
            <p aria-live="polite" className="text-sm">{message}</p>
        </div>
    </ToolFrame>;
}
