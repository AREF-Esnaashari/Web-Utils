"use client";

import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToolFrame } from "@/components/tool-kit/frame";
import { EMPTY_FIND_ERROR, findAndReplace, type FindAndReplaceOptions } from "@/lib/find-and-replace";

const TOGGLES: { key: keyof FindAndReplaceOptions; label: string }[] = [
    { key: "caseSensitive", label: "Match case" },
    { key: "wholeWord", label: "Whole words" },
    { key: "useRegex", label: "Regular expression" },
    { key: "replaceAll", label: "Replace all (off: first only)" },
];

export function FindAndReplacePage() {
    const [text, setText] = useState("");
    const [find, setFind] = useState("");
    const [replace, setReplace] = useState("");
    const [options, setOptions] = useState<FindAndReplaceOptions>({ caseSensitive: false, wholeWord: false, useRegex: false, replaceAll: true });
    const [copied, setCopied] = useState(false);

    const result = useMemo(() => findAndReplace(text, find, replace, options), [text, find, replace, options]);
    const error = result.error && result.error !== EMPTY_FIND_ERROR ? result.error : null;

    const copy = async () => {
        await navigator.clipboard.writeText(result.text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1500);
    };

    return (
        <ToolFrame
            name="Find And Replace"
            description="Find text and replace it, with match case, whole-word and regular-expression options and a live match count. Text never leaves this tab."
        >
            <div className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor="far-text">Text</Label>
                    <Textarea id="far-text" rows={8} value={text} onChange={(event) => setText(event.target.value)} placeholder="Paste the text to edit" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="far-find">Find</Label>
                        <Input id="far-find" value={find} onChange={(event) => setFind(event.target.value)} aria-invalid={Boolean(error)} className={options.useRegex ? "font-mono" : undefined} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="far-replace">Replace with</Label>
                        <Input id="far-replace" value={replace} onChange={(event) => setReplace(event.target.value)} placeholder={options.useRegex ? "Use $1 or $<name> for groups" : ""} />
                    </div>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {TOGGLES.map((toggle) => (
                        <label key={toggle.key} className="flex items-center gap-2 text-sm">
                            <input
                                type="checkbox"
                                className="size-4"
                                checked={Boolean(options[toggle.key])}
                                onChange={(event) => setOptions((current) => ({ ...current, [toggle.key]: event.target.checked }))}
                            />
                            {toggle.label}
                        </label>
                    ))}
                </div>

                {error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                ) : (
                    <p className="text-sm text-muted-foreground" aria-live="polite" data-testid="far-count">
                        {find ? `${result.count} replacement${result.count === 1 ? "" : "s"}` : "Enter text to find."}
                    </p>
                )}

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="far-result">Result</Label>
                        <Button type="button" variant="outline" size="sm" disabled={!result.text} onClick={() => void copy()}>
                            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                            {copied ? "Copied" : "Copy"}
                        </Button>
                    </div>
                    <Textarea id="far-result" readOnly rows={8} value={result.text} />
                </div>
            </div>
        </ToolFrame>
    );
}
