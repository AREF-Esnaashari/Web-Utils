"use client";

import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import { analyzeKeywordDensity } from "@/lib/keyword-density-checker";

export function KeywordDensityCheckerPage() {
    const [text, setText] = useState("");
    const [targetKeyword, setTargetKeyword] = useState("");
    const [ignoreStopwords, setIgnoreStopwords] = useState(true);

    const report = analyzeKeywordDensity(text, { ignoreStopwords, targetKeyword, limit: 15 });

    return (
        <ToolFrame
            name="Keyword Density Checker"
            description="Check word frequency, phrase density, and target keyword usage locally in your browser."
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="kdc-text">Article or page text</Label>
                    <textarea
                        id="kdc-text"
                        rows={7}
                        className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Paste your article or draft here..."
                    />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="kdc-target">Target keyword or phrase (optional)</Label>
                        <input
                            id="kdc-target"
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={targetKeyword}
                            onChange={(e) => setTargetKeyword(e.target.value)}
                            placeholder="e.g. static site"
                        />
                    </div>
                    <div className="flex items-end pb-2">
                        <label className="flex items-center gap-2 text-sm">
                            <input
                                type="checkbox"
                                checked={ignoreStopwords}
                                onChange={(e) => setIgnoreStopwords(e.target.checked)}
                            />
                            Ignore common stopwords
                        </label>
                    </div>
                </div>
                <div className="flex flex-wrap gap-4 rounded-md border p-3 text-sm" aria-live="polite">
                    <span>Total words: <strong>{report.totalWords}</strong></span>
                    <span>Unique words: <strong>{report.uniqueWords}</strong></span>
                    {report.target && (
                        <span>
                            &ldquo;{report.target.query}&rdquo;: <strong>{report.target.count}</strong> ({report.target.density}%)
                        </span>
                    )}
                </div>
                {report.totalWords > 0 && (
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="rounded-md border p-3">
                            <h2 className="mb-2 text-sm font-medium">Top single words</h2>
                            <ul className="space-y-1 text-sm">
                                {report.topWords.map((entry) => (
                                    <li key={entry.term} className="flex justify-between">
                                        <span className="font-mono">{entry.term}</span>
                                        <span className="text-muted-foreground">{entry.count} ({entry.density}%)</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded-md border p-3">
                            <h2 className="mb-2 text-sm font-medium">Top 2-word phrases</h2>
                            <ul className="space-y-1 text-sm">
                                {report.topBigrams.map((entry) => (
                                    <li key={entry.term} className="flex justify-between">
                                        <span className="font-mono">{entry.term}</span>
                                        <span className="text-muted-foreground">{entry.count} ({entry.density}%)</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
            </div>
        </ToolFrame>
    );
}
