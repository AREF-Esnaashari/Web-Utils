"use client";

import { useState } from "react";
import { Braces, Check, Copy, Download, Eraser, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToolFrame } from "@/components/tool-kit/frame";
import { htmlFormatter } from "@/lib/tools/developer";

const SAMPLE_HTML = "<div><h1>Hello</h1><p>Formatted <b>HTML</b>, indented in your browser.</p></div>";

const INDENT_OPTIONS = [
    { value: "2", label: "2 spaces" },
    { value: "4", label: "4 spaces" },
    { value: "tab", label: "Tab" },
] as const;

export function HtmlFormatterPage() {
    const [input, setInput] = useState("");
    const [indent, setIndent] = useState<string>("2");
    const [result, setResult] = useState("");
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const format = () => {
        setError(null);
        setCopied(false);
        if (!input.trim()) {
            setResult("");
            setError("Paste some HTML to format first, or load the sample to see how it works.");
            return;
        }
        try {
            setResult(htmlFormatter(input, { indentSize: indent }));
        } catch {
            setError("Could not format that HTML. Check for an unclosed quote in a tag, then try again.");
        }
    };

    const copyResult = async () => {
        if (!result) return;
        try {
            await navigator.clipboard.writeText(result);
            setCopied(true);
        } catch {
            setError("Could not copy — your browser blocked clipboard access. Select the formatted HTML and copy it manually.");
        }
    };

    const downloadResult = () => {
        if (!result) return;
        const url = URL.createObjectURL(new Blob([result], { type: "text/html;charset=utf-8" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = "formatted.html";
        link.click();
        URL.revokeObjectURL(url);
    };

    const clear = () => {
        setInput("");
        setResult("");
        setCopied(false);
        setError(null);
    };

    return (
        <ToolFrame
            name="HTML Formatter"
            description="Paste HTML and get it indented and readable. Inline text such as <p>Hello</p> stays on one line, and everything runs locally in this tab — nothing is uploaded."
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="html-formatter-input">HTML to format</Label>
                    <Textarea
                        id="html-formatter-input"
                        value={input}
                        onChange={(event) => setInput(event.target.value)}
                        rows={10}
                        className="min-h-48 font-mono text-sm"
                        placeholder="<div><p>Hello</p></div>"
                        aria-describedby="html-formatter-empty"
                    />
                    {!input.trim() ? (
                        <p id="html-formatter-empty" className="text-sm text-muted-foreground">
                            Nothing to format yet — paste HTML above or load the sample.
                        </p>
                    ) : null}
                </div>

                <div className="flex flex-wrap items-end gap-3">
                    <div className="space-y-2">
                        <Label htmlFor="html-formatter-indent">Indent</Label>
                        <select
                            id="html-formatter-indent"
                            value={indent}
                            onChange={(event) => setIndent(event.target.value)}
                            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
                        >
                            {INDENT_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <Button type="button" onClick={format}>
                        <Braces className="size-4" />
                        Format HTML
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                            setInput(SAMPLE_HTML);
                            setResult(htmlFormatter(SAMPLE_HTML, { indentSize: indent }));
                            setCopied(false);
                            setError(null);
                        }}
                    >
                        <Sparkles className="size-4" />
                        Load sample
                    </Button>
                    <Button type="button" variant="outline" onClick={clear} disabled={!input && !result}>
                        <Eraser className="size-4" />
                        Clear
                    </Button>
                </div>

                {error ? (
                    <p role="alert" className="text-sm text-destructive">
                        {error}
                    </p>
                ) : null}

                {result ? (
                    <div className="space-y-2" aria-live="polite">
                        <Label htmlFor="html-formatter-result">Formatted HTML</Label>
                        <Textarea
                            id="html-formatter-result"
                            value={result}
                            readOnly
                            rows={10}
                            className="min-h-40 font-mono text-sm"
                        />
                        <div className="flex flex-wrap gap-2">
                            <Button type="button" variant="outline" onClick={() => void copyResult()}>
                                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                                {copied ? "Copied" : "Copy formatted HTML"}
                            </Button>
                            <Button type="button" variant="outline" onClick={downloadResult}>
                                <Download className="size-4" />
                                Download .html
                            </Button>
                        </div>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
