"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { typingScore } from "@/lib/interactive-helpers";

const PASSAGES = [
    "The best way to get better at typing is to practise a little every day. Keep your eyes on the screen, rest your fingers on the home row and let accuracy come before speed.",
    "Browsers run tools like this one entirely on your device. The text you type here is never sent anywhere, so you can practise with anything you like.",
    "A quick brown fox jumps over the lazy dog while the five boxing wizards jump quickly. Pack my box with five dozen liquor jugs, then sphinx of black quartz, judge my vow.",
    "Good writing is clear thinking made visible. Short sentences, concrete words and a single idea per paragraph help readers follow along without effort.",
];

export function TypingSpeedTestPage() {
    const [duration, setDuration] = useState(60);
    const [passage, setPassage] = useState(0);
    const [typed, setTyped] = useState("");
    const [start, setStart] = useState<number | null>(null);
    const [now, setNow] = useState(0);
    const [best, setBest] = useState<number | null>(null);
    const input = useRef<HTMLTextAreaElement>(null);
    const target = useMemo(() => Array.from({ length: 6 }, (_, i) => PASSAGES[(passage + i) % PASSAGES.length]).join(" "), [passage]);
    const elapsed = start ? Math.min(duration, (now - start) / 1000) : 0;
    const done = start !== null && (elapsed >= duration || typed.length >= target.length);
    const score = typingScore(target, typed, elapsed || 1);

    useEffect(() => {
        if (!start || done) return;
        const t = setInterval(() => setNow(Date.now()), 200);
        return () => clearInterval(t);
    }, [start, done]);

    useEffect(() => {
        if (!done) return;
        try {
            const prev = Number(localStorage.getItem("typing-best") ?? 0);
            if (score.wpm > prev) localStorage.setItem("typing-best", String(score.wpm));
            setBest(Math.max(prev, score.wpm));
        } catch {
            setBest(score.wpm);
        }
    }, [done, score.wpm]);

    const reset = (next = passage) => {
        setTyped("");
        setStart(null);
        setPassage(next);
        input.current?.focus();
    };

    return (
        <ToolFrame name="Typing Speed Test" description="Measure your typing speed in words per minute and your accuracy.">
            <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                    {[30, 60, 120].map((d) => (
                        <Button key={d} type="button" size="sm" variant={duration === d ? "default" : "outline"} onClick={() => (setDuration(d), reset())}>
                            {d} s
                        </Button>
                    ))}
                    <Button type="button" size="sm" variant="outline" onClick={() => reset((passage + 1) % PASSAGES.length)}>
                        New text
                    </Button>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-live="polite">
                    {[["WPM", score.wpm], ["Accuracy", `${score.accuracy}%`], ["Errors", score.errors], ["Time left", `${Math.ceil(duration - elapsed)} s`]].map(([k, v]) => (
                        <div key={k as string} className="rounded-md border p-3 text-center">
                            <div className="text-2xl font-semibold tabular-nums">{v}</div>
                            <div className="text-xs text-muted-foreground">{k}</div>
                        </div>
                    ))}
                </div>
                <p className="rounded-md border bg-muted/30 p-4 font-mono text-lg leading-relaxed" aria-label="Text to type">
                    {[...target.slice(0, typed.length + 200)].map((ch, i) => (
                        <span key={i} className={i < typed.length ? (typed[i] === ch ? "text-green-700 dark:text-green-400" : "bg-red-200 text-red-800 dark:bg-red-900 dark:text-red-200") : i === typed.length ? "border-b-2 border-primary" : "text-muted-foreground"}>
                            {ch}
                        </span>
                    ))}
                </p>
                <textarea
                    ref={input}
                    aria-label="Type here"
                    rows={3}
                    disabled={done}
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck={false}
                    className="block w-full rounded-md border bg-background p-3 font-mono"
                    placeholder="Start typing to begin the timer…"
                    value={typed}
                    onChange={(e) => {
                        if (!start) {
                            const t = Date.now();
                            setStart(t);
                            setNow(t);
                        }
                        setTyped(e.target.value);
                    }}
                />
                {done ? (
                    <div className="rounded-md border border-primary/40 p-4" role="status">
                        <p className="font-medium">
                            {score.wpm} WPM at {score.accuracy}% accuracy (raw {score.rawWpm} WPM).{best !== null ? ` Your best: ${best} WPM.` : ""}
                        </p>
                        <Button type="button" className="mt-2" onClick={() => reset((passage + 1) % PASSAGES.length)}>
                            Try again
                        </Button>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
