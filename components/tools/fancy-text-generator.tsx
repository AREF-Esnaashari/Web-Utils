"use client";

import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { generateFancyVariants, type FancyVariant } from "@/lib/fancy-text-generator";

export function FancyTextGeneratorPage() {
    const [text, setText] = useState("Fancy Text 123");
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [copyError, setCopyError] = useState("");

    let variants: FancyVariant[] = [];
    let error = "";
    try {
        variants = generateFancyVariants(text);
    } catch (e) {
        error = e instanceof Error ? e.message : "Could not style this text.";
    }

    const copy = async (variant: FancyVariant) => {
        setCopyError("");
        try {
            if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable.");
            await navigator.clipboard.writeText(variant.output);
            setCopiedId(variant.id);
            setTimeout(() => setCopiedId(null), 1500);
        } catch {
            setCopiedId(null);
            setCopyError("Could not copy to clipboard. Check browser clipboard permissions, or select the text and copy it manually.");
        }
    };

    return (
        <ToolFrame
            name="Fancy Text Generator"
            description="Turn plain text into bold, italic, script, fraktur, monospace and other Unicode styles you can paste into bios and posts. Runs locally in your browser."
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="fancy-text-input">Your text</Label>
                    <Textarea
                        id="fancy-text-input"
                        rows={3}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Type something to style"
                    />
                    <p className="text-xs text-muted-foreground">
                        Letters A–Z and digits are converted; accents, emoji and punctuation pass through unchanged. Some apps and screen readers may not read styled characters as normal text.
                    </p>
                </div>
                {copyError && <p role="alert" className="text-sm text-destructive">{copyError}</p>}
                {error ? (
                    <p role="alert" className="text-sm text-destructive">{error}</p>
                ) : (
                    <ul className="divide-y rounded-md border" aria-live="polite" aria-label="Styled text">
                        {variants.map((variant) => (
                            <li key={variant.id} className="flex items-center gap-3 p-3">
                                <div className="min-w-0 flex-1">
                                    <div className="text-xs text-muted-foreground">{variant.name}</div>
                                    <div className="break-words text-lg whitespace-pre-wrap">{variant.output}</div>
                                </div>
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() => copy(variant)}
                                    aria-label={`Copy ${variant.name} text`}
                                >
                                    {copiedId === variant.id ? "Copied" : "Copy"}
                                </Button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </ToolFrame>
    );
}
