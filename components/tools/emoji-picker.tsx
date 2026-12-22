"use client";

import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    EMOJI_CATEGORIES,
    EMOJI_SEARCH_MAX_LENGTH,
    SKIN_TONES,
    applySkinTone,
    codePoints,
    htmlEntity,
    searchEmojis,
    type EmojiCategoryId,
    type EmojiEntry,
    type SkinToneId,
} from "@/lib/emoji-picker";

function run(query: string, category: EmojiCategoryId | "all"): { list: EmojiEntry[]; error: string } {
    try {
        return { list: searchEmojis(query, category), error: "" };
    } catch (e) {
        return { list: [], error: e instanceof Error ? e.message : "Search failed." };
    }
}

export function EmojiPickerPage() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState<EmojiCategoryId | "all">("all");
    const [tone, setTone] = useState<SkinToneId>("default");
    const [compose, setCompose] = useState("");
    const [picked, setPicked] = useState<{ entry: EmojiEntry; value: string } | null>(null);
    const [status, setStatus] = useState("");

    const { list, error } = run(query, category);

    const copy = async (value: string, message: string) => {
        try {
            if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable.");
            await navigator.clipboard.writeText(value);
            setStatus(message);
        } catch {
            setStatus("Could not copy to clipboard. Check browser clipboard permissions, or copy from the text box.");
        }
    };

    const pick = (entry: EmojiEntry) => {
        const value = applySkinTone(entry, tone);
        setPicked({ entry, value });
        setCompose((prev) => prev + value);
        void copy(value, `${entry.name} copied and added to your text.`);
    };

    const selectClass = "block w-full rounded-md border bg-background p-2 text-sm text-foreground";

    return (
        <ToolFrame
            name="Emoji Picker"
            description="Search emoji by name or keyword, pick a skin tone, and copy single emoji or a whole message. Works offline in your browser."
        >
            <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="space-y-2 sm:col-span-1">
                        <Label htmlFor="emoji-search">Search</Label>
                        <input
                            id="emoji-search"
                            type="search"
                            maxLength={EMOJI_SEARCH_MAX_LENGTH}
                            className={selectClass}
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="e.g. heart, party, thumbs"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="emoji-category">Category</Label>
                        <select id="emoji-category" className={selectClass} value={category} onChange={(e) => setCategory(e.target.value as EmojiCategoryId | "all")}>
                            <option value="all">All categories</option>
                            {EMOJI_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="emoji-tone">Skin tone</Label>
                        <select id="emoji-tone" className={selectClass} value={tone} onChange={(e) => setTone(e.target.value as SkinToneId)}>
                            {SKIN_TONES.map((t) => <option key={t.id} value={t.id}>{t.modifier ? `👋${t.modifier} ` : "👋 "}{t.name}</option>)}
                        </select>
                    </div>
                </div>
                {error ? (
                    <p role="alert" className="text-sm text-destructive">{error}</p>
                ) : (
                    <div className="space-y-2">
                        <p className="text-sm text-muted-foreground" aria-live="polite">
                            {list.length ? `${list.length} emoji. Select one to copy it and add it to your text.` : "No emoji match. Try a shorter or different word."}
                        </p>
                        <ul className="grid max-h-80 grid-cols-6 gap-1 overflow-y-auto rounded-md border p-2 sm:grid-cols-10" aria-label="Emoji">
                            {list.map((entry) => (
                                <li key={entry.emoji}>
                                    <button
                                        type="button"
                                        onClick={() => pick(entry)}
                                        title={entry.name}
                                        aria-label={entry.name}
                                        className="flex aspect-square w-full items-center justify-center rounded-md text-2xl outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                    >
                                        {applySkinTone(entry, tone)}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                {picked && (
                    <div className="grid gap-2 rounded-md border p-4 text-sm sm:grid-cols-[auto_1fr]" aria-live="polite">
                        <div className="text-5xl" aria-hidden="true">{picked.value}</div>
                        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                            <dt className="text-muted-foreground">Name</dt>
                            <dd className="capitalize">{picked.entry.name}</dd>
                            <dt className="text-muted-foreground">Code points</dt>
                            <dd className="font-mono break-all">{codePoints(picked.value)}</dd>
                            <dt className="text-muted-foreground">HTML</dt>
                            <dd className="font-mono break-all">{htmlEntity(picked.value)}</dd>
                        </dl>
                    </div>
                )}
                <div className="space-y-2">
                    <Label htmlFor="emoji-compose">Your text</Label>
                    <Textarea id="emoji-compose" rows={3} value={compose} onChange={(e) => setCompose(e.target.value)} placeholder="Picked emoji are added here; you can type too." />
                    <div className="flex flex-wrap gap-2">
                        <Button type="button" onClick={() => copy(compose, "Text copied.")} disabled={!compose}>Copy text</Button>
                        <Button type="button" variant="outline" onClick={() => setCompose("")} disabled={!compose}>Clear</Button>
                    </div>
                    {status && <p className="text-sm text-muted-foreground" role="status">{status}</p>}
                </div>
            </div>
        </ToolFrame>
    );
}
