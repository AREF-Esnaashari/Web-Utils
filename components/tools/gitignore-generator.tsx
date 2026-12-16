"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download, FileCode2, RotateCcw, Search, Trash2 } from "lucide-react";
import { downloadBytes } from "@/components/offline/download";
import { ToolFrame } from "@/components/tools/_frame";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    DEFAULT_GITIGNORE_OPTIONS,
    GITIGNORE_CATEGORY_LABELS,
    GITIGNORE_STACK_PRESETS,
    filterGitignoreTemplates,
    generateGitignore,
    type GitignoreCategoryId,
    type GitignoreTemplate,
} from "@/lib/gitignore";

const CATEGORY_ORDER: readonly GitignoreCategoryId[] = [
    "language",
    "framework",
    "secrets",
    "editor",
    "os",
];

export function GitignoreGeneratorPage() {
    const [selectedTemplates, setSelectedTemplates] = useState<string[]>(DEFAULT_GITIGNORE_OPTIONS.templates);
    const [customPatterns, setCustomPatterns] = useState(DEFAULT_GITIGNORE_OPTIONS.customPatterns);
    const [includeComments, setIncludeComments] = useState(DEFAULT_GITIGNORE_OPTIONS.includeComments);
    const [deduplicate, setDeduplicate] = useState(DEFAULT_GITIGNORE_OPTIONS.deduplicate);
    const [sortPatterns, setSortPatterns] = useState(DEFAULT_GITIGNORE_OPTIONS.sortPatterns);
    const [filterQuery, setFilterQuery] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const filteredTemplates = useMemo(() => filterGitignoreTemplates(filterQuery), [filterQuery]);

    const groupedTemplates = useMemo(() => {
        const groups = new Map<GitignoreCategoryId, GitignoreTemplate[]>();
        for (const cat of CATEGORY_ORDER) groups.set(cat, []);
        for (const item of filteredTemplates) {
            groups.get(item.category)?.push(item);
        }
        return CATEGORY_ORDER.map((category) => ({
            category,
            label: GITIGNORE_CATEGORY_LABELS[category],
            items: groups.get(category) ?? [],
        })).filter((group) => group.items.length > 0);
    }, [filteredTemplates]);

    const selectedSet = useMemo(() => new Set(selectedTemplates), [selectedTemplates]);

    const liveResult = useMemo(() => {
        if (selectedTemplates.length === 0 && !customPatterns.trim()) return null;
        try {
            return generateGitignore({
                templates: selectedTemplates,
                customPatterns,
                includeComments,
                deduplicate,
                sortPatterns,
                trailingNewline: true,
            });
        } catch {
            return null;
        }
    }, [customPatterns, deduplicate, includeComments, selectedTemplates, sortPatterns]);

    const toggleTemplate = (id: string) => {
        setError(null);
        setCopied(false);
        setSelectedTemplates((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
        );
    };

    const applyPreset = (templates: readonly string[]) => {
        setSelectedTemplates([...templates]);
        setError(null);
        setCopied(false);
    };

    const generateNow = () => {
        setCopied(false);
        try {
            generateGitignore({
                templates: selectedTemplates,
                customPatterns,
                includeComments,
                deduplicate,
                sortPatterns,
                trailingNewline: true,
            });
            setError(null);
        } catch (caught) {
            setError(
                caught instanceof Error
                    ? caught.message
                    : "Select at least one template or add custom ignore patterns.",
            );
        }
    };

    const copyOutput = async () => {
        if (!liveResult?.content) {
            generateNow();
            return;
        }
        try {
            await navigator.clipboard.writeText(liveResult.content);
            setCopied(true);
            setError(null);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            setError("Could not copy — your browser blocked clipboard access. Select the output and copy it manually.");
        }
    };

    const downloadOutput = () => {
        if (!liveResult?.content) {
            generateNow();
            return;
        }
        downloadBytes(
            new TextEncoder().encode(liveResult.content),
            ".gitignore",
            "text/plain;charset=utf-8",
        );
    };

    const clearAll = () => {
        setSelectedTemplates([]);
        setCustomPatterns("");
        setFilterQuery("");
        setError(null);
        setCopied(false);
    };

    const resetDefaults = () => {
        setSelectedTemplates([...DEFAULT_GITIGNORE_OPTIONS.templates]);
        setCustomPatterns("");
        setIncludeComments(DEFAULT_GITIGNORE_OPTIONS.includeComments);
        setDeduplicate(DEFAULT_GITIGNORE_OPTIONS.deduplicate);
        setSortPatterns(DEFAULT_GITIGNORE_OPTIONS.sortPatterns);
        setFilterQuery("");
        setError(null);
        setCopied(false);
    };

    return (
        <ToolFrame
            name="Gitignore Generator"
            description="Build a clean .gitignore file from language, framework, editor, and OS templates plus custom rules. Everything runs locally in this tab."
        >
            <div className="space-y-6">
                {/* Quick Stack Presets */}
                <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-medium">Quick stacks</span>
                        <span className="font-mono text-xs text-muted-foreground">
                            {selectedTemplates.length} template{selectedTemplates.length === 1 ? "" : "s"} selected
                        </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {GITIGNORE_STACK_PRESETS.map((preset) => (
                            <Button
                                key={preset.id}
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => applyPreset(preset.templates)}
                            >
                                {preset.label}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Template Filter & Selection */}
                <div className="space-y-4 rounded-lg border bg-muted/20 p-4">
                    <div className="space-y-2">
                        <Label htmlFor="gitignore-filter">Filter templates</Label>
                        <div className="relative">
                            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                id="gitignore-filter"
                                value={filterQuery}
                                onChange={(event) => setFilterQuery(event.target.value)}
                                placeholder="Search node, python, nextjs, vscode, macos..."
                                className="pl-8"
                            />
                        </div>
                    </div>

                    {groupedTemplates.length > 0 ? (
                        <div className="space-y-4">
                            {groupedTemplates.map((group) => (
                                <div key={group.category} className="space-y-2">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                        {group.label}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {group.items.map((item) => {
                                            const active = selectedSet.has(item.id);
                                            return (
                                                <Button
                                                    key={item.id}
                                                    type="button"
                                                    size="sm"
                                                    variant={active ? "default" : "outline"}
                                                    aria-pressed={active}
                                                    className="h-7 px-2.5 text-xs"
                                                    onClick={() => toggleTemplate(item.id)}
                                                >
                                                    {item.label}
                                                </Button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            No templates match &ldquo;{filterQuery}&rdquo;. Try another keyword or add custom rules
                            below.
                        </p>
                    )}
                </div>

                {/* Custom Patterns */}
                <div className="space-y-2">
                    <Label htmlFor="gitignore-custom">Custom ignore patterns (one per line)</Label>
                    <Textarea
                        id="gitignore-custom"
                        value={customPatterns}
                        onChange={(event) => {
                            setCustomPatterns(event.target.value);
                            if (error) setError(null);
                            if (copied) setCopied(false);
                        }}
                        rows={4}
                        className="font-mono text-sm"
                        placeholder={"# Project-specific rules\ndist/\n*.local\nsecrets/*.json"}
                    />
                </div>

                {/* Options */}
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="gitignore-comments"
                            checked={includeComments}
                            onCheckedChange={(checked) => setIncludeComments(checked === true)}
                        />
                        <Label htmlFor="gitignore-comments">Include section headers</Label>
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="gitignore-dedupe"
                            checked={deduplicate}
                            onCheckedChange={(checked) => setDeduplicate(checked === true)}
                        />
                        <Label htmlFor="gitignore-dedupe">Remove duplicate rules</Label>
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="gitignore-sort"
                            checked={sortPatterns}
                            onCheckedChange={(checked) => setSortPatterns(checked === true)}
                        />
                        <Label htmlFor="gitignore-sort">Sort rules alphabetically</Label>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2">
                    <Button type="button" onClick={generateNow}>
                        <FileCode2 className="size-4" />
                        Generate .gitignore
                    </Button>
                    <Button type="button" variant="outline" onClick={resetDefaults}>
                        <RotateCcw className="size-4" />
                        Reset defaults
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={clearAll}
                        disabled={selectedTemplates.length === 0 && !customPatterns && !error}
                    >
                        <Trash2 className="size-4" />
                        Clear all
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
                                <Label htmlFor="gitignore-output">Generated .gitignore content</Label>
                                <div className="flex items-center gap-2">
                                    <Button type="button" variant="outline" size="sm" onClick={() => void copyOutput()}>
                                        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                                        {copied ? "Copied" : "Copy"}
                                    </Button>
                                    <Button type="button" variant="outline" size="sm" onClick={downloadOutput}>
                                        <Download className="size-4" />
                                        Download .gitignore
                                    </Button>
                                </div>
                            </div>
                            <Textarea
                                id="gitignore-output"
                                readOnly
                                value={liveResult.content}
                                rows={12}
                                className="min-h-56 font-mono text-sm"
                                aria-label="Generated .gitignore content"
                            />
                            <p className="text-xs text-muted-foreground">
                                {liveResult.ruleCount} ignore rule{liveResult.ruleCount === 1 ? "" : "s"} across{" "}
                                {liveResult.templates.length} template{liveResult.templates.length === 1 ? "" : "s"}
                                {liveResult.duplicatesRemoved > 0
                                    ? ` · ${liveResult.duplicatesRemoved} duplicate${
                                          liveResult.duplicatesRemoved === 1 ? "" : "s"
                                      } removed`
                                    : ""}
                                .
                            </p>
                        </>
                    ) : !error ? (
                        <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                            Select one or more templates above or enter custom patterns to build your .gitignore file.
                        </p>
                    ) : null}
                </div>
            </div>
        </ToolFrame>
    );
}
