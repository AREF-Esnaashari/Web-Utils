"use client";

import { useState } from "react";
import { AlertTriangle, Check, CheckCircle2, Copy, Eraser, FileCode2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToolFrame } from "@/components/tool-kit/frame";
import { validateHtml, validateHtmlIssues, type HtmlValidationIssue } from "@/lib/html-validator";

const VALID_SAMPLE = `<!DOCTYPE html>
<html lang="en">
<head>
    <title>Example</title>
</head>
<body>
    <p>Hello World</p>
</body>
</html>`;

const INVALID_SAMPLE = `<html>
<head><title>Example</title></head>
<body>
    <p>Hello World
</body>
</html>`;

export function HtmlValidatorPage() {
    const [html, setHtml] = useState("");
    const [issues, setIssues] = useState<HtmlValidationIssue[] | null>(null);
    const [validatedHtml, setValidatedHtml] = useState("");
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const runValidation = (value: string) => {
        setError(null);
        setCopied(false);
        if (!value.trim()) {
            setIssues(null);
            setValidatedHtml("");
            setError("Paste some HTML above, then choose Validate HTML.");
            return;
        }
        setValidatedHtml(value);
        setIssues(validateHtmlIssues(value));
    };

    const loadSample = (sample: string) => {
        setHtml(sample);
        setError(null);
        setCopied(false);
        setValidatedHtml(sample);
        setIssues(validateHtmlIssues(sample));
    };

    const clear = () => {
        setHtml("");
        setIssues(null);
        setValidatedHtml("");
        setCopied(false);
        setError(null);
    };

    const copyReport = async () => {
        if (!validatedHtml.trim()) return;
        try {
            await navigator.clipboard.writeText(validateHtml(validatedHtml));
            setCopied(true);
        } catch {
            setError("Could not copy — your browser blocked clipboard access. Select the report text and copy it manually.");
        }
    };

    const isValid = issues !== null && issues.length === 0;

    return (
        <ToolFrame
            name="HTML Validator"
            description="Paste HTML and check for a missing DOCTYPE, missing html, head or body tags, mismatched closing tags and unclosed tags. The markup is checked locally in this tab and never uploaded."
        >
            <div className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor="html-validator-input">HTML to validate</Label>
                    <Textarea
                        id="html-validator-input"
                        value={html}
                        onChange={(event) => {
                            setHtml(event.target.value);
                            setError(null);
                        }}
                        rows={12}
                        className="min-h-48 font-mono text-sm"
                        placeholder={"<!DOCTYPE html>\n<html>\n<head><title>Example</title></head>\n<body><p>Hello</p></body>\n</html>"}
                    />
                </div>

                <div className="flex flex-wrap gap-2">
                    <Button type="button" onClick={() => runValidation(html)}>
                        <FileCode2 className="size-4" aria-hidden />
                        Validate HTML
                    </Button>
                    <Button type="button" variant="outline" onClick={() => loadSample(VALID_SAMPLE)}>
                        Load valid sample
                    </Button>
                    <Button type="button" variant="outline" onClick={() => loadSample(INVALID_SAMPLE)}>
                        Load invalid sample
                    </Button>
                    <Button type="button" variant="ghost" onClick={clear} disabled={!html && issues === null}>
                        <Eraser className="size-4" aria-hidden />
                        Clear
                    </Button>
                    <Button type="button" variant="outline" onClick={() => void copyReport()} disabled={issues === null}>
                        {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                        {copied ? "Copied" : "Copy report"}
                    </Button>
                </div>

                {error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                ) : null}

                {issues === null && !error ? (
                    <div className="rounded-xl border border-dashed p-8 text-center">
                        <FileCode2 className="mx-auto size-8 text-muted-foreground" aria-hidden />
                        <p className="mt-2 font-semibold">No HTML checked yet</p>
                        <p className="text-sm text-muted-foreground">
                            Paste HTML above and choose Validate HTML, or load a sample. You will get a line-by-line
                            report of missing structure, mismatched closing tags and unclosed tags.
                        </p>
                    </div>
                ) : null}

                {issues !== null ? (
                    <div aria-live="polite" className="space-y-3">
                        {isValid ? (
                            <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
                                <div>
                                    <p className="font-semibold">HTML is valid.</p>
                                    <p className="text-sm text-muted-foreground">
                                        DOCTYPE, html, head and body are present and every tag is closed.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4">
                                <p className="flex items-center gap-2 font-semibold" role="alert">
                                    <AlertTriangle className="size-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
                                    {issues.length} {issues.length === 1 ? "issue" : "issues"} found
                                </p>
                                <ul className="mt-3 list-disc space-y-1 pl-6 text-sm">
                                    {issues.map((issue, index) => (
                                        <li key={`${issue.line}:${issue.col}:${issue.message}:${index}`}>
                                            <span className="font-mono">
                                                {issue.line}:{issue.col}
                                            </span>{" "}
                                            {issue.message}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
