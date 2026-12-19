"use client";

import { useState } from "react";
import { ArrowLeftRight, Copy } from "lucide-react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { convertRoman } from "@/lib/roman-numerals";

const EXAMPLES = ["2024", "MCMXCIV", "42", "XLIX", "3999"];

export function RomanNumeralConverterPage() {
    const [input, setInput] = useState("2024");
    const [message, setMessage] = useState("");

    let result: ReturnType<typeof convertRoman> | null = null;
    let error = "";
    if (input.trim()) {
        try {
            result = convertRoman(input);
        } catch (caught) {
            error = caught instanceof Error ? caught.message : "Check the value.";
        }
    }
    const output = result ? String(result.output) : "";

    async function copy() {
        try {
            await navigator.clipboard.writeText(output);
            setMessage("Copied.");
        } catch {
            setMessage("Copy failed. Select the result and copy it manually.");
        }
    }

    return (
        <ToolFrame
            name="Roman Numeral Converter"
            description="Convert numbers from 1 to 3999 to Roman numerals and back. It works out the direction from what you type."
        >
            <div className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor="roman-input">Number or Roman numeral</Label>
                    <Input
                        id="roman-input"
                        value={input}
                        onChange={(event) => {
                            setInput(event.target.value);
                            setMessage("");
                        }}
                        placeholder="2024 or MMXXIV"
                        autoComplete="off"
                        spellCheck={false}
                        className="font-mono text-lg"
                        aria-describedby="roman-help"
                    />
                    <p id="roman-help" className="text-sm text-muted-foreground">
                        Type a whole number from 1 to 3999, or a numeral using I, V, X, L, C, D and M (any case).
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="text-muted-foreground">Examples:</span>
                        {EXAMPLES.map((example) => (
                            <Button
                                key={example}
                                type="button"
                                variant="outline"
                                size="sm"
                                className="font-mono"
                                onClick={() => {
                                    setInput(example);
                                    setMessage("");
                                }}
                            >
                                {example}
                            </Button>
                        ))}
                    </div>
                </div>

                {error && (
                    <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                        {error}
                    </p>
                )}

                <div className="space-y-2">
                    <Label htmlFor="roman-output">
                        {result?.direction === "from-roman" ? "Number" : "Roman numeral"}
                    </Label>
                    <output
                        id="roman-output"
                        aria-live="polite"
                        className="block min-h-14 rounded-xl border bg-muted/40 px-4 py-3 font-mono text-3xl font-semibold tracking-wide break-all"
                    >
                        {output || <span className="text-base font-normal text-muted-foreground">The result appears here</span>}
                    </output>
                    {result && (
                        <p className="text-sm text-muted-foreground">
                            {result.direction === "to-roman"
                                ? `${result.input} in Roman numerals is ${result.output}.`
                                : `${result.input} is ${result.output}.`}
                        </p>
                    )}
                </div>

                <div className="flex flex-wrap gap-2">
                    <Button type="button" onClick={() => void copy()} disabled={!output}>
                        <Copy className="size-4" /> Copy result
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                            setInput(output);
                            setMessage("");
                        }}
                        disabled={!output}
                    >
                        <ArrowLeftRight className="size-4" /> Convert back
                    </Button>
                </div>
                <p aria-live="polite" className="text-sm">{message}</p>
            </div>
        </ToolFrame>
    );
}
