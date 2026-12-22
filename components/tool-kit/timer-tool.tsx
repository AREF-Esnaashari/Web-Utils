"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import { countdownParts, formatDuration, parseDuration, pomodoroSchedule } from "@/lib/clock-tools";

const INPUT_CLASS =
    "block w-full rounded-md border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const BUTTON_CLASS =
    "rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";

function beep() {
    try {
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.8);
        osc.onended = () => void ctx.close();
    } catch {
        /* sound is optional */
    }
}

function useTicker(active: boolean): number {
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => {
        if (!active) return;
        const id = window.setInterval(() => setNow(Date.now()), 250);
        return () => window.clearInterval(id);
    }, [active]);
    return now;
}

function Countdown({ baseId }: { baseId: string }) {
    const [input, setInput] = useState("5m");
    const [endAt, setEndAt] = useState<number | null>(null);
    const [pausedLeft, setPausedLeft] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);
    const now = useTicker(endAt !== null);
    const left = endAt !== null ? endAt - now : pausedLeft ?? 0;
    const fired = useRef(false);
    useEffect(() => {
        if (endAt !== null && left <= 0 && !fired.current) {
            fired.current = true;
            setEndAt(null);
            setPausedLeft(0);
            beep();
        }
    }, [endAt, left]);
    const start = () => {
        try {
            const secs = pausedLeft && pausedLeft > 0 ? pausedLeft / 1000 : parseDuration(input);
            if (secs <= 0) throw new Error("Enter a duration longer than zero.");
            if (secs > 31 * 86400) throw new Error("Use a duration of 31 days or less.");
            setError(null);
            fired.current = false;
            setEndAt(Date.now() + secs * 1000);
            setPausedLeft(null);
        } catch (e) {
            setError((e as Error).message);
        }
    };
    return (
        <div className="space-y-4">
            <div className="space-y-1">
                <Label htmlFor={`${baseId}-dur`}>Duration</Label>
                <input id={`${baseId}-dur`} className={INPUT_CLASS} value={input} disabled={endAt !== null} onChange={(e) => setInput(e.target.value)} />
                <p className="text-xs text-muted-foreground">e.g. 90s, 5m, 1h30m or 00:25:00</p>
            </div>
            <p className="text-center font-mono text-6xl font-bold tabular-nums" role="timer" aria-live="off">
                {formatDuration(Math.ceil(Math.max(0, left) / 1000))}
            </p>
            {pausedLeft === 0 && endAt === null ? <p role="status" className="text-center text-sm font-medium">Time is up!</p> : null}
            <div className="flex flex-wrap justify-center gap-2">
                {endAt === null ? (
                    <button type="button" className={BUTTON_CLASS} onClick={start}>
                        {pausedLeft ? "Resume" : "Start"}
                    </button>
                ) : (
                    <button type="button" className={BUTTON_CLASS} onClick={() => { setPausedLeft(Math.max(0, endAt - Date.now())); setEndAt(null); }}>
                        Pause
                    </button>
                )}
                <button type="button" className={BUTTON_CLASS} onClick={() => { setEndAt(null); setPausedLeft(null); }}>
                    Reset
                </button>
            </div>
            {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
        </div>
    );
}

function EventCountdown({ baseId }: { baseId: string }) {
    const [title, setTitle] = useState("New Year");
    const [target, setTarget] = useState(() => `${new Date().getFullYear() + 1}-01-01T00:00`);
    const at = useMemo(() => Date.parse(target), [target]);
    const now = useTicker(Number.isFinite(at));
    const parts = countdownParts(at - now);
    return (
        <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                    <Label htmlFor={`${baseId}-title`}>Event name</Label>
                    <input id={`${baseId}-title`} className={INPUT_CLASS} value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div className="space-y-1">
                    <Label htmlFor={`${baseId}-at`}>Date and time</Label>
                    <input id={`${baseId}-at`} type="datetime-local" className={INPUT_CLASS} value={target} onChange={(e) => setTarget(e.target.value)} />
                </div>
            </div>
            {!Number.isFinite(at) ? (
                <p role="alert" className="text-sm text-destructive">Choose a valid date and time.</p>
            ) : (
                <div className="rounded-lg border p-6 text-center">
                    <p className="text-sm text-muted-foreground">{parts.done ? `${title || "The event"} has started` : `Time until ${title || "the event"}`}</p>
                    <div className="mt-3 grid grid-cols-4 gap-2" role="timer">
                        {(["days", "hours", "minutes", "seconds"] as const).map((k) => (
                            <div key={k}>
                                <p className="font-mono text-4xl font-bold tabular-nums sm:text-5xl">{String(parts[k]).padStart(2, "0")}</p>
                                <p className="text-xs uppercase text-muted-foreground">{k}</p>
                            </div>
                        ))}
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground">{new Date(at).toLocaleString(undefined, { dateStyle: "full", timeStyle: "short" })} (your local time)</p>
                </div>
            )}
        </div>
    );
}

const PHASE_LABEL = { focus: "Focus", short: "Short break", long: "Long break" } as const;

function Pomodoro({ baseId }: { baseId: string }) {
    const [cfg, setCfg] = useState({ focus: "25", short: "5", long: "15", rounds: "4" });
    const [index, setIndex] = useState(0);
    const [endAt, setEndAt] = useState<number | null>(null);
    const [pausedLeft, setPausedLeft] = useState<number | null>(null);
    const [completed, setCompleted] = useState(0);
    const schedule = useMemo(() => {
        try {
            return { ok: true as const, phases: pomodoroSchedule(Number(cfg.focus), Number(cfg.short), Number(cfg.long), Number(cfg.rounds)) };
        } catch (e) {
            return { ok: false as const, error: (e as Error).message };
        }
    }, [cfg]);
    const phase = schedule.ok ? schedule.phases[index % schedule.phases.length] : null;
    const now = useTicker(endAt !== null);
    const left = endAt !== null ? endAt - now : pausedLeft ?? (phase ? phase.seconds * 1000 : 0);
    useEffect(() => {
        if (endAt === null || left > 0 || !schedule.ok) return;
        beep();
        if (phase?.kind === "focus") setCompleted((c) => c + 1);
        const next = (index + 1) % schedule.phases.length;
        setIndex(next);
        setEndAt(Date.now() + schedule.phases[next].seconds * 1000);
    }, [endAt, left, index, phase, schedule]);
    const field = (k: keyof typeof cfg, label: string) => (
        <div className="space-y-1">
            <Label htmlFor={`${baseId}-${k}`}>{label}</Label>
            <input id={`${baseId}-${k}`} inputMode="numeric" className={INPUT_CLASS} value={cfg[k]} disabled={endAt !== null} onChange={(e) => { setCfg({ ...cfg, [k]: e.target.value }); setPausedLeft(null); setIndex(0); }} />
        </div>
    );
    return (
        <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-4">
                {field("focus", "Focus (min)")}
                {field("short", "Short break (min)")}
                {field("long", "Long break (min)")}
                {field("rounds", "Rounds before long break")}
            </div>
            {!schedule.ok ? (
                <p role="alert" className="text-sm text-destructive">{schedule.error}</p>
            ) : (
                <>
                    <div className="rounded-lg border p-6 text-center">
                        <p className="text-sm font-medium">{PHASE_LABEL[phase!.kind]}</p>
                        <p className="font-mono text-6xl font-bold tabular-nums" role="timer">{formatDuration(Math.ceil(Math.max(0, left) / 1000)).replace(/^00:/, "")}</p>
                        <p className="mt-2 text-xs text-muted-foreground">Round {Math.floor((index % schedule.phases.length) / 2) + 1} of {cfg.rounds} · {completed} focus session{completed === 1 ? "" : "s"} completed</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2">
                        {endAt === null ? (
                            <button type="button" className={BUTTON_CLASS} onClick={() => { setEndAt(Date.now() + (pausedLeft ?? phase!.seconds * 1000)); setPausedLeft(null); }}>
                                {pausedLeft !== null ? "Resume" : "Start"}
                            </button>
                        ) : (
                            <button type="button" className={BUTTON_CLASS} onClick={() => { setPausedLeft(Math.max(0, endAt - Date.now())); setEndAt(null); }}>
                                Pause
                            </button>
                        )}
                        <button type="button" className={BUTTON_CLASS} onClick={() => { const next = (index + 1) % schedule.phases.length; setIndex(next); setPausedLeft(null); setEndAt(endAt !== null ? Date.now() + schedule.phases[next].seconds * 1000 : null); }}>
                            Skip
                        </button>
                        <button type="button" className={BUTTON_CLASS} onClick={() => { setEndAt(null); setPausedLeft(null); setIndex(0); setCompleted(0); }}>
                            Reset
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

/** Countdown, event countdown and pomodoro timers. A short beep plays when a timer ends. */
export function TimerTool({ name, description, mode }: { name: string; description: string; mode: "countdown" | "event" | "pomodoro" }) {
    const baseId = useId();
    return (
        <ToolFrame name={name} description={description}>
            {mode === "event" ? <EventCountdown baseId={baseId} /> : mode === "pomodoro" ? <Pomodoro baseId={baseId} /> : <Countdown baseId={baseId} />}
        </ToolFrame>
    );
}
