"use client";

import { useMemo, useState } from "react";
import { ArrowDownUp, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToolFrame } from "@/components/tool-kit/frame";
import { brailleToText, textToBraille } from "@/lib/braille";

type Direction = "to-braille" | "to-text";

export function BrailleTranslatorPage() {
    const [direction, setDirection] = useState<Direction>("to-braille");
    const [input, setInput] = useState("");
    const [copied, setCopied] = useState(false);

    const result = useMemo(() => (direction === "to-braille" ? textToBraille(input) : brailleToText(input)), [direction, input]);

    const flip = () => {
        setDirection(direction === "to-braille" ? "to-text" : "to-braille");
        setInput(result.text);
    };

    const copy = async () => {
        await navigator.clipboard.writeText(result.text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1500);
    };

    return (
        <ToolFrame
            name="Braille Translator"
            description="Translate text to uncontracted (Grade 1) Unified English Braille, or braille back to text: letters, capitals, numbers and punctuation. Nothing leaves this tab."
        >
            <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                    {(["to-braille", "to-text"] as const).map((value) => (
                        <Button
                            key={value}
                            type="button"
                            size="sm"
                            variant={direction === value ? "default" : "outline"}
                            aria-pressed={direction === value}
                            onClick={() => setDirection(value)}
                        >
                            {value === "to-braille" ? "Text → Braille" : "Braille → Text"}
                        </Button>
                    ))}
                    <Button type="button" size="sm" variant="ghost" onClick={flip} disabled={!result.text}>
                        <ArrowDownUp className="size-4" />
                        Use result as input
                    </Button>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="braille-input">{direction === "to-braille" ? "Text" : "Braille (Unicode ⠁⠃⠉)"}</Label>
                    <Textarea id="braille-input" rows={6} value={input} onChange={(event) => setInput(event.target.value)} className={direction === "to-text" ? "text-2xl" : undefined} />
                </div>
                {result.unsupported.length ? (
                    <p role="status" className="rounded-md bg-amber-500/10 p-3 text-sm">
                        Not translated (kept as is): {result.unsupported.map((char) => `“${char}”`).join(", ")}
                    </p>
                ) : null}
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="braille-output">{direction === "to-braille" ? "Braille" : "Text"}</Label>
                        <Button type="button" variant="outline" size="sm" disabled={!result.text} onClick={() => void copy()}>
                            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                            {copied ? "Copied" : "Copy"}
                        </Button>
                    </div>
                    <Textarea id="braille-output" readOnly rows={6} value={result.text} className={direction === "to-braille" ? "text-2xl leading-relaxed" : undefined} />
                </div>
                <p className="text-xs text-muted-foreground">
                    ⠠ marks a capital letter, ⠠⠠ an all-capitals word, ⠼ starts a number (digits use the letters a–j). Contractions (Grade 2) are not used.
                </p>
            </div>
        </ToolFrame>
    );
}
