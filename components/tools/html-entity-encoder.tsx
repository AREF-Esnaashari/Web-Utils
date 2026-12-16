"use client";

import { useMemo, useState } from "react";
import { Check, Code2, Copy, Download, Trash2 } from "lucide-react";
import { downloadBytes } from "@/components/offline/download";
import { ToolFrame } from "@/components/tools/_frame";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
    DEFAULT_HTML_ENTITY_OPTIONS,
    HTML_ENTITY_REFERENCE_ROWS,
    encodeHtmlEntities,
    type HtmlEntityFormat,
    type HtmlEntityScope,
} from "@/lib/html-entities";

const SAMPLE_INPUT = '<div class="card">Hello & © 2026 — "Web Utils" 🚀</div>';

const FORMAT_LABELS: Record<HtmlEntityFormat, string> = {
    named: "Named (&amp;, &copy;, &#128640;)",
    decimal: "Decimal (&#38;, &#169;, &#128640;)",
    hex: "Hexadecimal (&#x26;, &#xA9;, &#x1F680;)",
};

const SCOPE_LABELS: Record<HtmlEntityScope, string> = {
    "non-ascii": "HTML special & non-ASCII",
    special: "HTML special only (< > & \" ')",
    all: "All characters (obfuscate)",
};

export function HtmlEntityEncoderPage() {
    const [input, setInput] = useState(SAMPLE_INPUT);
    const [format, setFormat] = useState<HtmlEntityFormat>(DEFAULT_HTML_ENTITY_OPTIONS.format);
    const [scope, setScope] = useState<HtmlEntityScope>(DEFAULT_HTML_ENTITY_OPTIONS.scope);
    const [encodeQuotes, setEncodeQuotes] = useState(DEFAULT_HTML_ENTITY_OPTIONS.encodeQuotes);
    const [preserveExistingEntities, setPreserveExistingEntities] = useState(
        DEFAULT_HTML_ENTITY_OPTIONS.preserveExistingEntities,
    );
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const liveResult = useMemo(() => {
        if (input.length === 0) return null;
        try {
            return encodeHtmlEntities(input, {
                format,
                scope,
                encodeQuotes,
                preserveExistingEntities,
            });
        } catch {
            return null;
        }
    }, [encodeQuotes, format, input, preserveExistingEntities, scope]);

    const encodeNow = () => {
        setCopied(false);
        try {
            encodeHtmlEntities(input, {
                format,
                scope,
                encodeQuotes,
                preserveExistingEntities,
            });
            setError(null);
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Enter some text or HTML to encode.");
        }
    };

    const copyOutput = async () => {
        if (!liveResult?.text) {
            encodeNow();
            return;
        }
        try {
            await navigator.clipboard.writeText(liveResult.text);
            setCopied(true);
            setError(null);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            setError("Could not copy — your browser blocked clipboard access. Select the output and copy it manually.");
        }
    };

    const downloadOutput = () => {
        if (!liveResult?.text) {
            encodeNow();
            return;
        }
        downloadBytes(
            new TextEncoder().encode(liveResult.text),
            "encoded-entities.txt",
            "text/plain;charset=utf-8",
        );
    };

    const clear = () => {
        setInput("");
        setError(null);
        setCopied(false);
    };

    const loadSample = () => {
        setInput(SAMPLE_INPUT);
        setError(null);
        setCopied(false);
    };

    return (
        <ToolFrame
            name="HTML Entity Encoder"
            description="Convert HTML syntax characters, quotes, and Unicode symbols into named, decimal, or hex HTML entities. Everything runs locally in this tab."
        >
            <div className="space-y-6">
                {/* Input */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="html-entity-input">Text or HTML</Label>
                        <span className="font-mono text-xs text-muted-foreground">{input.length} chars</span>
                    </div>
                    <Textarea
                        id="html-entity-input"
                        value={input}
                        onChange={(event) => {
                            setInput(event.target.value);
                            if (error) setError(null);
                            if (copied) setCopied(false);
                        }}
                        rows={6}
                        className="min-h-36 font-mono text-sm"
                        placeholder={'Paste HTML or text, for example:\n<p>Tom & Jerry © 2026</p>'}
                    />
                </div>

                {/* Options */}
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="html-entity-format">Entity format</Label>
                        <Select value={format} onValueChange={(value) => setFormat(value as HtmlEntityFormat)}>
                            <SelectTrigger id="html-entity-format" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.entries(FORMAT_LABELS).map(([value, label]) => (
                                    <SelectItem key={value} value={value}>
                                        {label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="html-entity-scope">Characters to encode</Label>
                        <Select value={scope} onValueChange={(value) => setScope(value as HtmlEntityScope)}>
                            <SelectTrigger id="html-entity-scope" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.entries(SCOPE_LABELS).map(([value, label]) => (
                                    <SelectItem key={value} value={value}>
                                        {label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="html-entity-quotes"
                            checked={encodeQuotes}
                            onCheckedChange={(checked) => setEncodeQuotes(checked === true)}
                        />
                        <Label htmlFor="html-entity-quotes">Encode quotes (&quot; and &apos;)</Label>
                    </div>

                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="html-entity-preserve"
                            checked={preserveExistingEntities}
                            onCheckedChange={(checked) => setPreserveExistingEntities(checked === true)}
                        />
                        <Label htmlFor="html-entity-preserve">Preserve existing entities</Label>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2">
                    <Button type="button" onClick={encodeNow}>
                        <Code2 className="size-4" />
                        Encode HTML entities
                    </Button>
                    <Button type="button" variant="outline" onClick={loadSample}>
                        Sample
                    </Button>
                    <Button type="button" variant="ghost" onClick={clear} disabled={!input && !error}>
                        <Trash2 className="size-4" />
                        Clear
                    </Button>
                </div>

                {error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                ) : null}

                {/* Output */}
                <div aria-live="polite" className="space-y-3">
                    {liveResult ? (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <Label htmlFor="html-entity-output">Encoded HTML output</Label>
                                <div className="flex items-center gap-2">
                                    <Button type="button" variant="outline" size="sm" onClick={() => void copyOutput()}>
                                        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                                        {copied ? "Copied" : "Copy"}
                                    </Button>
                                    <Button type="button" variant="outline" size="sm" onClick={downloadOutput}>
                                        <Download className="size-4" />
                                        Download .txt
                                    </Button>
                                </div>
                            </div>
                            <Textarea
                                id="html-entity-output"
                                readOnly
                                value={liveResult.text}
                                rows={6}
                                className="min-h-36 font-mono text-sm"
                                aria-label="Encoded HTML output"
                            />
                            <p className="text-xs text-muted-foreground">
                                {liveResult.encodedCount} character{liveResult.encodedCount === 1 ? "" : "s"} encoded ·{" "}
                                {liveResult.unchangedCount} unchanged
                                {liveResult.preservedCount > 0
                                    ? ` · ${liveResult.preservedCount} existing ${
                                          liveResult.preservedCount === 1 ? "entity" : "entities"
                                      } preserved`
                                    : ""}
                                .
                            </p>
                        </>
                    ) : !error ? (
                        <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                            Enter text or HTML above to see encoded entities immediately. Everything stays on this
                            device.
                        </p>
                    ) : null}
                </div>

                {/* Common Reference Table */}
                <div className="space-y-2 border-t pt-5">
                    <h2 className="text-sm font-semibold">Common HTML entities</h2>
                    <div className="overflow-x-auto rounded-lg border">
                        <table className="w-full min-w-[440px] border-collapse text-sm">
                            <thead>
                                <tr className="border-b bg-muted/40 text-left text-xs text-muted-foreground">
                                    <th scope="col" className="px-3 py-2 font-medium">Char</th>
                                    <th scope="col" className="px-3 py-2 font-medium">Name</th>
                                    <th scope="col" className="px-3 py-2 font-medium">Named</th>
                                    <th scope="col" className="px-3 py-2 font-medium">Decimal</th>
                                    <th scope="col" className="px-3 py-2 font-medium">Hex</th>
                                </tr>
                            </thead>
                            <tbody>
                                {HTML_ENTITY_REFERENCE_ROWS.map((row) => (
                                    <tr key={row.named} className="border-b last:border-0">
                                        <td className="px-3 py-1.5 font-mono font-semibold">{row.char}</td>
                                        <td className="px-3 py-1.5 text-muted-foreground">{row.label}</td>
                                        <td className="px-3 py-1.5 font-mono">{row.named}</td>
                                        <td className="px-3 py-1.5 font-mono">{row.decimal}</td>
                                        <td className="px-3 py-1.5 font-mono">{row.hex}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </ToolFrame>
    );
}
