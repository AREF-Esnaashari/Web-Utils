"use client";

import { useState } from "react";
import { Check, Copy, Link2 } from "lucide-react";
import { Github } from "@/components/ui/github-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ToolFrame } from "@/components/tool-kit/frame";
import { useI18n } from "@/components/layout/locale-provider";
import { githubUrlParser } from "@/lib/tools/developer";

const EXAMPLES = [
    "https://github.com/vercel/next.js",
    "https://github.com/facebook/react/pull/276",
    "https://github.com/openssl/openssl/issues/12345",
    "https://github.com/jquery/jquery/tree/master/src",
];

interface ParsedGithubUrl {
    owner?: string;
    repo?: string;
    type?: string;
    number?: string;
    commit?: string;
    tag?: string;
    path?: string;
    url?: string;
}

const parseResult = (text: string): ParsedGithubUrl => {
    const parsed: ParsedGithubUrl = {};
    for (const line of text.split("\n")) {
        const index = line.indexOf(":");
        if (index === -1) continue;
        const key = line.slice(0, index).trim() as keyof ParsedGithubUrl;
        const value = line.slice(index + 1).trim();
        if (value) parsed[key] = value;
    }
    return parsed;
};

const FIELDS: Array<{ key: keyof ParsedGithubUrl; label: string }> = [
    { key: "owner", label: "Owner" },
    { key: "repo", label: "Repository" },
    { key: "type", label: "Type" },
    { key: "number", label: "Number" },
    { key: "commit", label: "Commit" },
    { key: "tag", label: "Tag" },
    { key: "path", label: "Path" },
];

export function GithubUrlParserPage() {
    const { t } = useI18n();
    const [url, setUrl] = useState("");
    const [result, setResult] = useState<ParsedGithubUrl | null>(null);
    const [raw, setRaw] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [copied, setCopied] = useState(false);

    const run = async () => {
        setError(null);
        setCopied(false);
        setBusy(true);
        try {
            const output = await githubUrlParser(url, {});
            setRaw(output);
            setResult(parseResult(output));
        } catch (caught) {
            setResult(null);
            setRaw("");
            setError(caught instanceof Error ? caught.message : t("catalog.error"));
        } finally {
            setBusy(false);
        }
    };

    const copy = async () => {
        if (!raw) return;
        try {
            await navigator.clipboard.writeText(raw);
            setCopied(true);
        } catch {
            setError("Could not copy — your browser blocked clipboard access. Select the output and copy it manually.");
        }
    };

    return (
        <ToolFrame
            name="Github URL Parser"
            description="Split a GitHub URL into owner, repository and resource type. Parsing runs locally in this tab."
        >
            <div className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor="github-url-input">GitHub URL</Label>
                    <Input
                        id="github-url-input"
                        value={url}
                        onChange={(event) => setUrl(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") void run();
                        }}
                        placeholder="https://github.com/owner/repo/issues/123"
                        className="font-mono"
                    />
                    <p className="text-xs text-muted-foreground">
                        Repository, issue, pull request, commit, release, tree and blob URLs are recognised. The
                        https:// prefix is optional.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Button type="button" disabled={busy || !url.trim()} onClick={() => void run()}>
                        <Link2 className="size-4" />
                        {busy ? t("catalog.working") : "Parse URL"}
                    </Button>
                    {EXAMPLES.map((example) => (
                        <Button
                            key={example}
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                                setUrl(example);
                                setError(null);
                                setResult(null);
                            }}
                        >
                            {example.replace("https://github.com/", "")}
                        </Button>
                    ))}
                </div>

                {error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                ) : null}

                {!result && !error ? (
                    <div className="rounded-xl border border-dashed p-8 text-center">
                        <Github className="mx-auto size-8 text-muted-foreground" aria-hidden />
                        <p className="mt-2 font-semibold">No URL parsed yet</p>
                        <p className="text-sm text-muted-foreground">
                            Paste a GitHub URL above and press Parse URL to see its owner, repository and resource
                            type.
                        </p>
                    </div>
                ) : null}

                {result ? (
                    <div aria-live="polite" className="space-y-4">
                        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {FIELDS.filter((field) => result[field.key]).map((field) => (
                                <div key={field.key} className="rounded-lg border bg-muted/40 p-3">
                                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                        {field.label}
                                    </dt>
                                    <dd className="break-all font-mono text-sm">{result[field.key]}</dd>
                                </div>
                            ))}
                        </dl>
                        {result.url ? (
                            <p className="break-all text-xs text-muted-foreground">
                                Normalised URL: <span className="font-mono">{result.url}</span>
                            </p>
                        ) : null}
                        <Button type="button" variant="outline" size="sm" onClick={() => void copy()}>
                            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                            {copied ? "Copied" : "Copy result"}
                        </Button>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
