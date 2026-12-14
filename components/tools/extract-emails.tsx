"use client";

import { useState } from "react";
import { Check, Copy, Download, Mail, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { downloadBytes } from "@/components/offline/download";
import { ToolFrame } from "@/components/tools/_frame";
import {
    DEFAULT_EXTRACT_EMAILS_OPTIONS,
    extractEmailsFromText,
    type ExtractEmailsResult,
    type ExtractEmailsSeparator,
    type ExtractEmailsSort,
} from "@/lib/extract-emails";

const SORT_LABELS: Record<ExtractEmailsSort, string> = {
    original: "Original order",
    alphabetical: "A to Z",
    domain: "By domain",
};

const SEPARATOR_LABELS: Record<ExtractEmailsSeparator, string> = {
    newline: "New line",
    comma: "Comma",
    semicolon: "Semicolon",
    space: "Space",
};

export function ExtractEmailsPage() {
    const [text, setText] = useState("");
    const [unique, setUnique] = useState(DEFAULT_EXTRACT_EMAILS_OPTIONS.unique);
    const [lowercase, setLowercase] = useState(DEFAULT_EXTRACT_EMAILS_OPTIONS.lowercase);
    const [sort, setSort] = useState<ExtractEmailsSort>(DEFAULT_EXTRACT_EMAILS_OPTIONS.sort);
    const [separator, setSeparator] = useState<ExtractEmailsSeparator>(DEFAULT_EXTRACT_EMAILS_OPTIONS.separator);
    const [result, setResult] = useState<ExtractEmailsResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const run = () => {
        setCopied(false);
        try {
            setResult(extractEmailsFromText(text, { unique, lowercase, sort, separator }));
            setError(null);
        } catch (caught) {
            setResult(null);
            setError(caught instanceof Error ? caught.message : "Something went wrong.");
        }
    };

    const clear = () => {
        setText("");
        setResult(null);
        setError(null);
        setCopied(false);
    };

    const copy = async () => {
        if (!result?.text) return;
        await navigator.clipboard.writeText(result.text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const download = () => {
        if (!result?.text) return;
        downloadBytes(new TextEncoder().encode(`${result.text}\n`), "emails.txt", "text/plain;charset=utf-8");
    };

    return (
        <ToolFrame
            name="Extract Emails"
            description="Pull every email address out of pasted text, remove duplicates and copy or download the list. Nothing leaves this tab."
        >
            <div className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor="extract-emails-input">Text</Label>
                    <Textarea
                        id="extract-emails-input"
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                        rows={10}
                        className="min-h-40 font-mono text-sm"
                        placeholder={"Paste text containing email addresses, for example:\nContact alice@example.com or bob@example.org."}
                    />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="extract-emails-unique"
                            checked={unique}
                            onCheckedChange={(checked) => setUnique(checked === true)}
                        />
                        <Label htmlFor="extract-emails-unique">Remove duplicates</Label>
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="extract-emails-lowercase"
                            checked={lowercase}
                            onCheckedChange={(checked) => setLowercase(checked === true)}
                        />
                        <Label htmlFor="extract-emails-lowercase">Lowercase addresses</Label>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="extract-emails-sort">Order</Label>
                        <Select value={sort} onValueChange={(value) => setSort(value as ExtractEmailsSort)}>
                            <SelectTrigger id="extract-emails-sort" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.entries(SORT_LABELS).map(([value, label]) => (
                                    <SelectItem key={value} value={value}>{label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="extract-emails-separator">Separator</Label>
                        <Select value={separator} onValueChange={(value) => setSeparator(value as ExtractEmailsSeparator)}>
                            <SelectTrigger id="extract-emails-separator" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.entries(SEPARATOR_LABELS).map(([value, label]) => (
                                    <SelectItem key={value} value={value}>{label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2">
                    <Button type="button" onClick={run}>
                        <Mail className="size-4" />
                        Extract emails
                    </Button>
                    <Button type="button" variant="outline" onClick={clear} disabled={!text && !result && !error}>
                        <Trash2 className="size-4" />
                        Clear
                    </Button>
                </div>

                {error ? (
                    <p role="alert" className="text-sm text-destructive">{error}</p>
                ) : null}

                <div aria-live="polite" className="space-y-3">
                    {result ? (
                        result.emails.length > 0 ? (
                            <>
                                <div className="flex flex-wrap items-center gap-2">
                                    <p className="text-sm text-muted-foreground">
                                        {result.emails.length} {result.emails.length === 1 ? "address" : "addresses"}
                                        {result.duplicates > 0
                                            ? ` (${result.matches} matches, ${result.duplicates} duplicate${result.duplicates === 1 ? "" : "s"} removed)`
                                            : ` from ${result.matches} ${result.matches === 1 ? "match" : "matches"}`}
                                    </p>
                                    <div className="ml-auto flex gap-2">
                                        <Button type="button" variant="outline" size="sm" onClick={() => void copy()}>
                                            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                                            {copied ? "Copied" : "Copy"}
                                        </Button>
                                        <Button type="button" variant="outline" size="sm" onClick={download}>
                                            <Download className="size-4" />
                                            Download .txt
                                        </Button>
                                    </div>
                                </div>
                                <Textarea
                                    readOnly
                                    value={result.text}
                                    rows={Math.min(16, Math.max(4, result.emails.length + 1))}
                                    className="font-mono text-sm"
                                    aria-label="Extracted email addresses"
                                />
                            </>
                        ) : (
                            <p className="text-sm text-muted-foreground">No email addresses found in that text.</p>
                        )
                    ) : !error ? (
                        <p className="text-sm text-muted-foreground">
                            Extracted addresses will appear here. Everything runs on this device.
                        </p>
                    ) : null}
                </div>
            </div>
        </ToolFrame>
    );
}
