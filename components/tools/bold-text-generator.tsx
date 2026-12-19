"use client";

import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { generateBoldText, type BoldStyle } from "@/lib/bold-text";

const SELECT_CLASS = "block w-full rounded-md border bg-background p-2 text-foreground";

/** Converts typed text into mathematical bold Unicode characters, entirely in the browser. */
export function BoldTextGeneratorPage() {
    const [input, setInput] = useState("");
    const [style, setStyle] = useState<BoldStyle>("serif");
    const [message, setMessage] = useState("");

    const output = input.trim() ? generateBoldText(input, style) : "";

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(output);
            setMessage("Copied to clipboard.");
        } catch {
            setMessage("Could not copy. Select the output and copy it manually.");
        }
    };

    const clear = () => {
        setInput("");
        setMessage("");
    };

    return (
        <ToolFrame name="Bold Text Generator" description="Convert letters and numbers into bold Unicode text locally in your browser.">
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="bold-input">Text</Label>
                    <Textarea
                        id="bold-input"
                        value={input}
                        onChange={(e) => {
                            setInput(e.target.value);
                            setMessage("");
                        }}
                        placeholder="Type text to convert"
                        rows={5}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="bold-style">Style</Label>
                    <select id="bold-style" value={style} onChange={(e) => setStyle(e.target.value as BoldStyle)} className={SELECT_CLASS}>
                        <option value="serif">Bold serif</option>
                        <option value="sans">Bold sans serif</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="bold-output">Bold text</Label>
                    <Textarea id="bold-output" readOnly value={output} rows={5} placeholder="Your bold text appears here" />
                </div>

                <p className="text-sm text-muted-foreground">
                    ASCII letters and digits are converted; punctuation, emoji and other characters stay unchanged. Unicode styles may not
                    be read correctly by all screen readers.
                </p>

                <div className="flex gap-2">
                    <Button type="button" disabled={!output} onClick={() => void copy()}>
                        Copy
                    </Button>
                    <Button type="button" variant="outline" disabled={!input} onClick={clear}>
                        Clear
                    </Button>
                </div>

                <p aria-live="polite" className="text-sm">
                    {message}
                </p>
            </div>
        </ToolFrame>
    );
}
