"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download, Mail, Trash2 } from "lucide-react";
import { downloadBytes } from "@/components/offline/download";
import { ToolFrame } from "@/components/tools/_frame";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cleanEmailList } from "@/lib/email-list-cleaner";

interface CleanerOptions {
    lowercase: boolean;
    removeDuplicates: boolean;
    removeRoleAddresses: boolean;
    sort: boolean;
}

const DEFAULT_OPTIONS: CleanerOptions = {
    lowercase: true,
    removeDuplicates: true,
    removeRoleAddresses: false,
    sort: false,
};

const OPTION_ROWS: { key: keyof CleanerOptions; label: string; hint: string }[] = [
    {
        key: "lowercase",
        label: "Lowercase addresses",
        hint: "Domains are always lowercased. This also lowercases the part before the @.",
    },
    {
        key: "removeDuplicates",
        label: "Remove duplicates",
        hint: "Keeps the first occurrence and ignores case when comparing.",
    },
    {
        key: "removeRoleAddresses",
        label: "Remove role addresses",
        hint: "Drops shared inboxes such as info@, support@, sales@ and noreply@.",
    },
    {
        key: "sort",
        label: "Sort A to Z",
        hint: "Orders the cleaned list alphabetically.",
    },
];

export function EmailListCleanerPage() {
    const [text, setText] = useState("");
    const [options, setOptions] = useState<CleanerOptions>(DEFAULT_OPTIONS);
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const result = useMemo(() => cleanEmailList(text, options), [text, options]);
    const output = result.emails.join("\n");
    const hasInput = text.trim().length > 0;

    const setOption = (key: keyof CleanerOptions) => (checked: boolean | "indeterminate") => {
        setOptions((current) => ({ ...current, [key]: checked === true }));
        setCopied(false);
    };

    const copy = async () => {
        if (!output) return;
        try {
            await navigator.clipboard.writeText(output);
            setCopied(true);
            setError(null);
        } catch {
            setError("Could not copy. Your browser blocked clipboard access, so select the list and copy it manually.");
        }
    };

    const download = () => {
        if (!output) return;
        downloadBytes(new TextEncoder().encode(`${output}\n`), "cleaned-emails.txt", "text/plain");
    };

    const clear = () => {
        setText("");
        setCopied(false);
        setError(null);
    };

    return (
        <ToolFrame
            name="Email List Cleaner"
            description="Paste a list of email addresses to extract, validate and tidy it. Everything runs in this tab and nothing is uploaded."
        >
            <div className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor="email-list-input">Email list</Label>
                    <Textarea
                        id="email-list-input"
                        value={text}
                        onChange={(event) => {
                            setText(event.target.value);
                            setCopied(false);
                        }}
                        rows={10}
                        className="min-h-40 font-mono text-sm"
                        placeholder={"ada@example.com\nGrace Hopper <grace@example.org>\ninfo@example.com, INFO@example.com"}
                        aria-describedby="email-list-hint"
                    />
                    <p id="email-list-hint" className="text-xs text-muted-foreground">
                        One address per line, or paste mixed text such as names and addresses. Commas, semicolons and
                        angle brackets are read as separators.
                    </p>
                </div>

                <fieldset className="space-y-3">
                    <legend className="text-sm font-medium">Options</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {OPTION_ROWS.map((row) => (
                            <div key={row.key} className="flex items-start gap-2">
                                <Checkbox
                                    id={`email-option-${row.key}`}
                                    checked={options[row.key]}
                                    onCheckedChange={setOption(row.key)}
                                    className="mt-0.5"
                                />
                                <div className="space-y-1">
                                    <Label htmlFor={`email-option-${row.key}`}>{row.label}</Label>
                                    <p className="text-xs text-muted-foreground">{row.hint}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </fieldset>

                <p className="text-sm text-muted-foreground" aria-live="polite">
                    {result.totalFound} valid address{result.totalFound === 1 ? "" : "es"} found
                    {result.duplicatesRemoved ? `, ${result.duplicatesRemoved} duplicate${result.duplicatesRemoved === 1 ? "" : "s"} removed` : ""}
                    {result.roleRemoved ? `, ${result.roleRemoved} role address${result.roleRemoved === 1 ? "" : "es"} removed` : ""}
                    {result.invalid.length ? `, ${result.invalid.length} invalid entr${result.invalid.length === 1 ? "y" : "ies"} skipped` : ""}
                    .
                </p>

                {result.invalid.length ? (
                    <div className="rounded-md border border-dashed p-3 text-sm">
                        <p className="font-medium">Skipped as invalid</p>
                        <ul className="mt-1 list-disc space-y-0.5 break-all pl-5 text-muted-foreground">
                            {result.invalid.slice(0, 8).map((entry, index) => (
                                <li key={`${entry}-${index}`}>{entry}</li>
                            ))}
                        </ul>
                        {result.invalid.length > 8 ? (
                            <p className="mt-1 text-xs text-muted-foreground">
                                and {result.invalid.length - 8} more.
                            </p>
                        ) : null}
                    </div>
                ) : null}

                {error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                ) : null}

                <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <Label htmlFor="email-list-output">Cleaned list</Label>
                        <div className="flex flex-wrap gap-2">
                            <Button type="button" size="sm" variant="outline" disabled={!output} onClick={() => void copy()}>
                                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                                {copied ? "Copied" : "Copy"}
                            </Button>
                            <Button type="button" size="sm" variant="outline" disabled={!output} onClick={download}>
                                <Download className="size-4" />
                                Download .txt
                            </Button>
                            <Button type="button" size="sm" variant="ghost" disabled={!hasInput} onClick={clear}>
                                <Trash2 className="size-4" />
                                Clear
                            </Button>
                        </div>
                    </div>
                    {output ? (
                        <Textarea
                            id="email-list-output"
                            readOnly
                            value={output}
                            rows={10}
                            className="min-h-40 font-mono text-sm"
                            aria-label="Cleaned email list"
                        />
                    ) : (
                        <div className="rounded-xl border border-dashed p-8 text-center">
                            <Mail className="mx-auto size-8 text-muted-foreground" aria-hidden />
                            <p className="mt-2 font-semibold">{hasInput ? "No valid email addresses" : "No email list yet"}</p>
                            <p className="text-sm text-muted-foreground">
                                {hasInput
                                    ? "Check the entries above: each address needs a name, an @ and a domain such as example.com."
                                    : "Paste addresses above to see the cleaned list here."}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </ToolFrame>
    );
}
