"use client";

import { useMemo, useState } from "react";
import { Check, Copy, GitBranch, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToolFrame } from "@/components/tool-kit/frame";
import {
    GIT_COMMAND_CATEGORIES,
    formatGitCommand,
    gitCommandsByCategory,
    runGitCommandReference,
    searchGitCommands,
    type GitCommandCategory,
} from "@/lib/git-command-reference";

export function GitCommandReferencePage() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState<GitCommandCategory | "All">("All");
    const [commandInput, setCommandInput] = useState("");
    const [explained, setExplained] = useState("");
    const [copied, setCopied] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const results = useMemo(() => {
        const byCategory = gitCommandsByCategory(category);
        if (!query.trim()) return byCategory;
        const searched = searchGitCommands(query);
        return byCategory.filter((entry) => searched.includes(entry));
    }, [category, query]);

    const explain = () => {
        setError(null);
        setExplained(runGitCommandReference(commandInput));
    };

    const copyText = async (key: string, text: string) => {
        setError(null);
        try {
            await navigator.clipboard.writeText(text);
            setCopied(key);
        } catch {
            setError("Could not copy — your browser blocked clipboard access. Select the text and copy it manually.");
        }
    };

    return (
        <ToolFrame
            name="GIT Command Reference"
            description="Look up what a Git command does, browse commands by category, and copy a syntax line or example. Everything runs locally in this tab — nothing you type is uploaded."
        >
            <div className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="git-command-input">Explain a command</Label>
                    <Textarea
                        id="git-command-input"
                        value={commandInput}
                        onChange={(event) => setCommandInput(event.target.value)}
                        rows={3}
                        placeholder={"git clone\ngit status\ngit commit"}
                        aria-describedby="git-command-help"
                    />
                    <p id="git-command-help" className="text-xs text-muted-foreground">
                        One command per line, with or without arguments — for example <span className="font-mono">git pull origin main</span>.
                        Unknown commands are reported as unknown instead of guessed.
                    </p>
                    <Button type="button" onClick={explain}>
                        <GitBranch className="size-4" aria-hidden />
                        Explain
                    </Button>
                </div>

                {error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                ) : null}

                {explained ? (
                    <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <p aria-live="polite" className="text-sm font-medium">
                                Result
                            </p>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => void copyText("explained", explained)}
                            >
                                {copied === "explained" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                                {copied === "explained" ? "Copied" : "Copy result"}
                            </Button>
                        </div>
                        <Textarea readOnly value={explained} rows={Math.min(10, Math.max(3, explained.split("\n").length))} aria-label="Git command explanation" />
                    </div>
                ) : (
                    <div className="rounded-xl border border-dashed p-6 text-center">
                        <GitBranch className="mx-auto size-8 text-muted-foreground" aria-hidden />
                        <p className="mt-2 font-semibold">No command explained yet</p>
                        <p className="text-sm text-muted-foreground">
                            Type a command above and choose Explain, or browse the reference below.
                        </p>
                    </div>
                )}

                <div className="space-y-3 border-t pt-6">
                    <div className="space-y-2">
                        <Label htmlFor="git-command-search">Search the reference</Label>
                        <div className="relative">
                            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                            <Input
                                id="git-command-search"
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                placeholder="Search by command, keyword or category — e.g. undo, remote, stage"
                                className="pl-9"
                            />
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
                        {(["All", ...GIT_COMMAND_CATEGORIES] as const).map((item) => (
                            <Button
                                key={item}
                                type="button"
                                size="sm"
                                variant={category === item ? "default" : "outline"}
                                aria-pressed={category === item}
                                onClick={() => setCategory(item)}
                            >
                                {item}
                            </Button>
                        ))}
                    </div>

                    <p aria-live="polite" className="text-sm text-muted-foreground">
                        {results.length} {results.length === 1 ? "command" : "commands"} found
                        {query.trim() ? (
                            <>
                                {" "}
                                for “{query.trim()}”
                            </>
                        ) : null}
                    </p>

                    {results.length === 0 ? (
                        <div className="rounded-xl border border-dashed p-6 text-center">
                            <p className="font-semibold">No matching commands</p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Try a shorter term such as “commit”, “branch” or “remote”, or clear the search.
                            </p>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="mt-3"
                                onClick={() => {
                                    setQuery("");
                                    setCategory("All");
                                }}
                            >
                                <X className="size-4" aria-hidden />
                                Clear search
                            </Button>
                        </div>
                    ) : (
                        <ul className="space-y-3">
                            {results.map((entry) => (
                                <li key={entry.command} className="rounded-xl border bg-muted/40 p-4">
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                        <div>
                                            <p className="font-mono font-semibold">
                                                git {entry.command}
                                                <span className="ml-2 rounded-full border px-2 py-0.5 text-xs font-normal text-muted-foreground">
                                                    {entry.category}
                                                </span>
                                            </p>
                                            <p className="mt-1 text-sm">{entry.description}</p>
                                        </div>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => void copyText(entry.command, formatGitCommand(entry))}
                                        >
                                            {copied === entry.command ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                                            {copied === entry.command ? "Copied" : "Copy"}
                                        </Button>
                                    </div>
                                    <dl className="mt-3 space-y-1 text-sm">
                                        <div className="flex flex-wrap gap-x-2">
                                            <dt className="font-medium text-muted-foreground">Syntax:</dt>
                                            <dd className="font-mono">{entry.syntax}</dd>
                                        </div>
                                        <div className="flex flex-wrap gap-x-2">
                                            <dt className="font-medium text-muted-foreground">Example:</dt>
                                            <dd className="font-mono">{entry.example}</dd>
                                        </div>
                                    </dl>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="mt-2"
                                        onClick={() => {
                                            setCommandInput(entry.example);
                                            setExplained(runGitCommandReference(entry.example));
                                        }}
                                    >
                                        Explain this example
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </ToolFrame>
    );
}
