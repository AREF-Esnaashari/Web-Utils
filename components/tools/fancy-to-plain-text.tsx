"use client";
import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { fancyToPlainText } from "@/lib/fancy-to-plain-text";
export function FancyToPlainTextPage() {
    const [input, setInput] = useState("");
    const [removeOverlays, setRemoveOverlays] = useState(false);
    const [message, setMessage] = useState("");
    const output = input.trim() ? fancyToPlainText(input, removeOverlays) : "";
    async function copy() { try { await navigator.clipboard.writeText(output); setMessage("Copied."); } catch { setMessage("Copy failed. Select the output and copy it manually."); } }
    return <ToolFrame name="Fancy to Plain Text" description="Convert compatible styled Unicode text to its plain equivalent locally in your browser.">
        <div className="space-y-4">
            <div className="space-y-2"><Label htmlFor="fancy-input">Styled text</Label><Textarea id="fancy-input" value={input} onChange={(e) => { setInput(e.target.value); setMessage(""); }} rows={6} placeholder="Paste styled Unicode text"/></div>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={removeOverlays} onChange={(e) => setRemoveOverlays(e.target.checked)}/> Remove common strike and underline overlays</label>
            <div className="space-y-2"><Label htmlFor="plain-output">Plain text</Label><Textarea id="plain-output" value={output} readOnly rows={6} placeholder="Converted text appears here"/></div>
            <p className="text-sm text-muted-foreground">Uses Unicode compatibility normalization. This can also change ligatures, full-width characters and spacing. Some decorative characters have no plain equivalent and remain unchanged.</p>
            <div className="flex gap-2"><Button type="button" disabled={!output} onClick={() => void copy()}>Copy</Button><Button type="button" variant="outline" onClick={() => { setInput(""); setMessage(""); }}>Clear</Button></div><p aria-live="polite" className="text-sm">{message}</p>
        </div>
    </ToolFrame>;
}
