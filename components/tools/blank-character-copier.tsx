"use client";

import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { BLANK_CHARACTERS, generateBlankText } from "@/lib/blank-character-copier";

export function BlankCharacterCopierPage() {
    const [selectedId, setSelectedId] = useState(BLANK_CHARACTERS[0].id);
    const [count, setCount] = useState("1");
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [copyError, setCopyError] = useState("");

    const parsedCount = Number(count);
    const previewText = generateBlankText(selectedId, parsedCount);

    const copyText = async (value: string, id: string) => {
        setCopyError("");
        try {
            if (!navigator.clipboard?.writeText) {
                throw new Error("Clipboard API unavailable.");
            }
            await navigator.clipboard.writeText(value);
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 1500);
        } catch {
            setCopiedId(null);
            setCopyError("Could not copy to clipboard. Check browser clipboard permissions and try again.");
        }
    };

    return (
        <ToolFrame
            name="Blank Character Copier"
            description="Copy invisible Unicode characters for blank bios, spacing, or empty messages locally in your browser."
        >
            <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="blank-char-select">Character</Label>
                        <select
                            id="blank-char-select"
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={selectedId}
                            onChange={(e) => setSelectedId(e.target.value)}
                        >
                            {BLANK_CHARACTERS.map((spec) => (
                                <option key={spec.id} value={spec.id}>
                                    {spec.name} ({spec.codePoint})
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="blank-char-count">Repeat count (1–500)</Label>
                        <input
                            id="blank-char-count"
                            type="number"
                            min={1}
                            max={500}
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={count}
                            onChange={(e) => setCount(e.target.value)}
                        />
                    </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border p-3">
                    <span className="text-sm text-muted-foreground">
                        Ready to copy: <strong>{previewText.length}</strong> invisible character{previewText.length === 1 ? "" : "s"}
                    </span>
                    <Button type="button" onClick={() => copyText(previewText, "custom")}>
                        {copiedId === "custom" ? "Copied" : "Copy Blank Text"}
                    </Button>
                </div>
                {copyError && (
                    <p role="alert" className="text-sm text-destructive">{copyError}</p>
                )}
                <div className="space-y-2">
                    {BLANK_CHARACTERS.map((spec) => (
                        <div key={spec.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md border p-3 text-sm">
                            <div>
                                <div className="font-medium">
                                    {spec.name} <span className="font-mono text-xs text-muted-foreground">({spec.codePoint})</span>
                                </div>
                                <div className="text-xs text-muted-foreground">{spec.useCases}</div>
                            </div>
                            <Button type="button" variant="outline" size="sm" onClick={() => copyText(spec.char, spec.id)}>
                                {copiedId === spec.id ? "Copied" : "Copy 1"}
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </ToolFrame>
    );
}
