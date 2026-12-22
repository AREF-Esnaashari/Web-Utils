"use client";

import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    DEFAULT_HASHTAG_SUGGEST_OPTIONS,
    joinHashtags,
    suggestHashtags,
    type HashtagCase,
    type HashtagSuggestOptions,
    type HashtagSuggestion,
} from "@/lib/hashtag-suggester";

const SAMPLE =
    "Spent the morning at our favourite coffee shop testing a new pour over recipe. Ethiopian beans, light roast, bright and fruity. Coffee lovers, what's your go-to brew method? #coffee";

function run(text: string, options: HashtagSuggestOptions): { tags: HashtagSuggestion[]; error: string } {
    try {
        return { tags: suggestHashtags(text, options), error: "" };
    } catch (e) {
        return { tags: [], error: e instanceof Error ? e.message : "Could not suggest hashtags." };
    }
}

export function HashtagSuggesterPage() {
    const [text, setText] = useState(SAMPLE);
    const [options, setOptions] = useState<HashtagSuggestOptions>(DEFAULT_HASHTAG_SUGGEST_OPTIONS);
    const [excluded, setExcluded] = useState<Set<string>>(new Set());
    const [status, setStatus] = useState("");

    const { tags, error } = run(text, options);
    const selected = tags.filter((t) => !excluded.has(t.tag.toLowerCase()));
    const output = joinHashtags(selected);

    const set = <K extends keyof HashtagSuggestOptions>(key: K, value: HashtagSuggestOptions[K]) =>
        setOptions((prev) => ({ ...prev, [key]: value }));

    const toggle = (tag: string) =>
        setExcluded((prev) => {
            const next = new Set(prev);
            const key = tag.toLowerCase();
            if (next.has(key)) next.delete(key);
            else next.add(key);
            return next;
        });

    const copy = async () => {
        try {
            if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable.");
            await navigator.clipboard.writeText(output);
            setStatus(`Copied ${selected.length} hashtag${selected.length === 1 ? "" : "s"}.`);
        } catch {
            setStatus("Could not copy to clipboard. Check browser clipboard permissions and try again.");
        }
    };

    return (
        <ToolFrame
            name="Hashtag Suggester"
            description="Get ranked hashtag ideas from the keywords and phrases in your post or caption. Nothing is sent to a server."
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="hashtag-text">Post, caption or description</Label>
                    <Textarea id="hashtag-text" rows={6} value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe your post" />
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="space-y-2">
                        <Label htmlFor="hashtag-count">Number of hashtags</Label>
                        <select
                            id="hashtag-count"
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={options.count}
                            onChange={(e) => set("count", Number(e.target.value))}
                        >
                            {[5, 10, 15, 20, 25, 30].map((n) => <option key={n} value={n}>{n}</option>)}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="hashtag-case">Style</Label>
                        <select
                            id="hashtag-case"
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={options.caseStyle}
                            onChange={(e) => set("caseStyle", e.target.value as HashtagCase)}
                        >
                            <option value="camel">#CamelCase (easier to read)</option>
                            <option value="lower">#lowercase</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="hashtag-min">Minimum word length</Label>
                        <select
                            id="hashtag-min"
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={options.minLength}
                            onChange={(e) => set("minLength", Number(e.target.value))}
                        >
                            {[2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} letters</option>)}
                        </select>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Checkbox id="hashtag-phrases" checked={options.includePhrases} onCheckedChange={(v) => set("includePhrases", v === true)} />
                    <Label htmlFor="hashtag-phrases" className="font-normal">Include two-word phrases</Label>
                </div>
                {error ? (
                    <p role="alert" className="text-sm text-destructive">{error}</p>
                ) : (
                    <div className="space-y-3" aria-live="polite">
                        <p className="text-sm text-muted-foreground">Ranked by how often each keyword appears. Select a tag to leave it out.</p>
                        <ul className="flex flex-wrap gap-2" aria-label="Suggested hashtags">
                            {tags.map((t) => {
                                const on = !excluded.has(t.tag.toLowerCase());
                                return (
                                    <li key={t.tag}>
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant={on ? "secondary" : "outline"}
                                            aria-pressed={on}
                                            onClick={() => toggle(t.tag)}
                                            title={`${t.source === "existing" ? "Already in your text" : t.source === "phrase" ? "Phrase" : "Keyword"} · score ${t.score}`}
                                            className={on ? "" : "line-through opacity-60"}
                                        >
                                            {t.tag}
                                        </Button>
                                    </li>
                                );
                            })}
                        </ul>
                        <div className="space-y-2">
                            <Label htmlFor="hashtag-output">Selected hashtags ({selected.length})</Label>
                            <Textarea id="hashtag-output" rows={3} readOnly value={output} />
                            <Button type="button" onClick={copy} disabled={!selected.length}>Copy hashtags</Button>
                            {status && <p className="text-sm text-muted-foreground" role="status">{status}</p>}
                        </div>
                    </div>
                )}
            </div>
        </ToolFrame>
    );
}
