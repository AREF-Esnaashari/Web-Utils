"use client";

import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { analyzeSubject, type CheckLevel, type SubjectAnalysis } from "@/lib/email-subject-tester";
import { cn } from "@/lib/utils";

const LEVEL_STYLE: Record<CheckLevel, { mark: string; label: string; className: string }> = {
    good: { mark: "✓", label: "Pass", className: "text-green-600 dark:text-green-400" },
    warn: { mark: "!", label: "Warning", className: "text-amber-600 dark:text-amber-400" },
    bad: { mark: "✕", label: "Problem", className: "text-destructive" },
};

function run(subject: string, preheader: string): { result: SubjectAnalysis | null; error: string } {
    try {
        return { result: analyzeSubject(subject, preheader), error: "" };
    } catch (e) {
        return { result: null, error: e instanceof Error ? e.message : "Could not test this subject line." };
    }
}

export function EmailSubjectTesterPage() {
    const [subject, setSubject] = useState("{{first_name}}, your 3 free design templates are ready");
    const [preheader, setPreheader] = useState("Grab them before Friday and start your next project in minutes.");
    const [status, setStatus] = useState("");
    const { result, error } = run(subject, preheader);

    const copyReport = async () => {
        if (!result) return;
        const report = [
            `Subject: ${result.subject}`,
            result.preheader ? `Preheader: ${result.preheader}` : "Preheader: (none)",
            `Score: ${result.score}/100 (${result.grade})`,
            ...result.checks.map((c) => `- [${LEVEL_STYLE[c.level].label}] ${c.label}: ${c.detail}`),
        ].join("\n");
        try {
            if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable.");
            await navigator.clipboard.writeText(report);
            setStatus("Report copied.");
        } catch {
            setStatus("Could not copy to clipboard. Check browser clipboard permissions and try again.");
        }
    };

    return (
        <ToolFrame
            name="Email Subject Tester"
            description="Score an email subject line for length, mobile truncation, spam trigger words, capitals, punctuation and engagement. Runs locally in your browser."
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="subject-input">Subject line</Label>
                    <input
                        id="subject-input"
                        className="block w-full rounded-md border bg-background p-2 text-base text-foreground"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Your weekly design digest is here"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="preheader-input">Preheader / preview text (optional)</Label>
                    <input
                        id="preheader-input"
                        className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                        value={preheader}
                        onChange={(e) => setPreheader(e.target.value)}
                        placeholder="Shown after the subject in most inboxes"
                    />
                </div>
                {error ? (
                    <p role="alert" className="text-sm text-destructive">{error}</p>
                ) : result && (
                    <div className="space-y-4" aria-live="polite">
                        <div className="grid grid-cols-2 gap-3 rounded-md border p-4 sm:grid-cols-4">
                            <div>
                                <div className="text-xs text-muted-foreground">Score</div>
                                <div className="text-2xl font-semibold">{result.score}/100</div>
                            </div>
                            <div>
                                <div className="text-xs text-muted-foreground">Grade</div>
                                <div className="text-lg font-medium">{result.grade}</div>
                            </div>
                            <div>
                                <div className="text-xs text-muted-foreground">Characters</div>
                                <div className="text-lg font-medium">{result.characters}</div>
                            </div>
                            <div>
                                <div className="text-xs text-muted-foreground">Words</div>
                                <div className="text-lg font-medium">{result.words}</div>
                            </div>
                        </div>
                        <div className="space-y-2 rounded-md border p-4 text-sm">
                            <h2 className="font-medium">Inbox preview</h2>
                            <div className="rounded-md bg-muted/50 p-3">
                                <div className="text-xs text-muted-foreground">Mobile (~40 characters)</div>
                                <div className="truncate font-semibold">{result.mobilePreview}</div>
                                {result.preheader && <div className="truncate text-muted-foreground">{result.preheader}</div>}
                            </div>
                            <div className="rounded-md bg-muted/50 p-3">
                                <div className="text-xs text-muted-foreground">Desktop (~60 characters)</div>
                                <div className="truncate">
                                    <span className="font-semibold">{result.desktopPreview}</span>
                                    {result.preheader && <span className="text-muted-foreground"> — {result.preheader}</span>}
                                </div>
                            </div>
                        </div>
                        <ul className="divide-y rounded-md border text-sm" aria-label="Checks">
                            {result.checks.map((c) => (
                                <li key={c.id} className="flex gap-3 p-3">
                                    <span className={cn("w-4 shrink-0 font-bold", LEVEL_STYLE[c.level].className)} aria-label={LEVEL_STYLE[c.level].label}>
                                        {LEVEL_STYLE[c.level].mark}
                                    </span>
                                    <div>
                                        <div className="font-medium">{c.label}</div>
                                        <div className="text-muted-foreground">{c.detail}</div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="flex flex-wrap items-center gap-2">
                            <Button type="button" variant="outline" onClick={copyReport}>Copy report</Button>
                            {status && <p className="text-sm text-muted-foreground" role="status">{status}</p>}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Scores are heuristics based on common deliverability guidance; real inbox placement also depends on your sender reputation and content.
                        </p>
                    </div>
                )}
            </div>
        </ToolFrame>
    );
}
