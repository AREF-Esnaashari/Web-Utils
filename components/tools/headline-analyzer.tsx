"use client";

import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import { analyzeHeadline } from "@/lib/headline-analyzer";

export function HeadlineAnalyzerPage() {
    const [headline, setHeadline] = useState("");
    const result = analyzeHeadline(headline);

    return (
        <ToolFrame
            name="Headline Analyzer"
            description="Score headline length, clarity, and engagement signals locally in your browser."
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="headline-input">Headline</Label>
                    <input
                        id="headline-input"
                        className="block w-full rounded-md border bg-background p-2 text-base text-foreground"
                        value={headline}
                        onChange={(e) => setHeadline(e.target.value)}
                        placeholder="e.g. 7 Simple Ways to Speed Up Your Static Site"
                    />
                </div>
                <div className="grid gap-3 rounded-md border p-4 sm:grid-cols-4" aria-live="polite">
                    <div>
                        <div className="text-xs text-muted-foreground">Score</div>
                        <div className="text-2xl font-semibold">{result.score}/100</div>
                    </div>
                    <div>
                        <div className="text-xs text-muted-foreground">Grade</div>
                        <div className="text-lg font-medium">{result.grade}</div>
                    </div>
                    <div>
                        <div className="text-xs text-muted-foreground">Words</div>
                        <div className="text-lg font-medium">{result.wordCount}</div>
                    </div>
                    <div>
                        <div className="text-xs text-muted-foreground">Characters</div>
                        <div className="text-lg font-medium">{result.charCount}</div>
                    </div>
                </div>
                <div className="space-y-2 rounded-md border p-4 text-sm">
                    <h2 className="font-medium">Suggestions</h2>
                    <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                        {result.suggestions.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                    {(result.powerWords.length > 0 || result.emotionalWords.length > 0) && (
                        <p className="pt-2 text-xs text-muted-foreground">
                            Detected signals: {[...result.powerWords, ...result.emotionalWords].join(", ")}
                        </p>
                    )}
                </div>
            </div>
        </ToolFrame>
    );
}
