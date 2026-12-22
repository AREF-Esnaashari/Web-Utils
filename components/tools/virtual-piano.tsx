"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";

const KEYS = "awsedftgyhujkolp;'".split("");
const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

export function VirtualPianoPage() {
    const ctxRef = useRef<AudioContext | null>(null);
    const voices = useRef(new Map<number, { osc: OscillatorNode[]; gain: GainNode }>());
    const [octave, setOctave] = useState(4);
    const [wave, setWave] = useState<OscillatorType>("triangle");
    const [volume, setVolume] = useState(0.5);
    const [down, setDown] = useState<Set<number>>(new Set());
    const first = 12 * (octave + 1);
    const notes = Array.from({ length: 18 }, (_, i) => first + i);

    const start = useCallback(
        (midi: number) => {
            ctxRef.current ??= new AudioContext();
            const ctx = ctxRef.current;
            if (voices.current.has(midi)) return;
            const f = 440 * 2 ** ((midi - 69) / 12);
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(volume * 0.35, ctx.currentTime + 0.01);
            gain.gain.exponentialRampToValueAtTime(volume * 0.12, ctx.currentTime + 0.6);
            const osc = [1, 2].map((m, i) => {
                const o = ctx.createOscillator();
                o.type = i ? "sine" : wave;
                o.frequency.value = f * m;
                const g = ctx.createGain();
                g.gain.value = i ? 0.15 : 1;
                o.connect(g).connect(gain);
                o.start();
                return o;
            });
            gain.connect(ctx.destination);
            voices.current.set(midi, { osc, gain });
            setDown((d) => new Set(d).add(midi));
        },
        [volume, wave],
    );

    const stop = useCallback((midi: number) => {
        const v = voices.current.get(midi), ctx = ctxRef.current;
        if (!v || !ctx) return;
        v.gain.gain.cancelScheduledValues(ctx.currentTime);
        v.gain.gain.setValueAtTime(v.gain.gain.value, ctx.currentTime);
        v.gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
        v.osc.forEach((o) => o.stop(ctx.currentTime + 0.4));
        voices.current.delete(midi);
        setDown((d) => {
            const n = new Set(d);
            n.delete(midi);
            return n;
        });
    }, []);

    useEffect(() => {
        const key = (e: KeyboardEvent) => {
            if (e.repeat || (e.target as HTMLElement).tagName === "SELECT" || (e.target as HTMLElement).tagName === "INPUT") return;
            if (e.key === "z") return setOctave((o) => Math.max(1, o - 1));
            if (e.key === "x") return setOctave((o) => Math.min(7, o + 1));
            const i = KEYS.indexOf(e.key.toLowerCase());
            if (i < 0) return;
            if (e.type === "keydown") start(first + i);
            else stop(first + i);
        };
        window.addEventListener("keydown", key);
        window.addEventListener("keyup", key);
        return () => {
            window.removeEventListener("keydown", key);
            window.removeEventListener("keyup", key);
        };
    }, [first, start, stop]);

    useEffect(() => () => void ctxRef.current?.close(), []);

    const whites = notes.filter((m) => !NAMES[m % 12].includes("#"));
    return (
        <ToolFrame name="Virtual Piano" description="Play the piano with your mouse, touch screen or computer keyboard.">
            <div className="space-y-4">
                <div className="flex flex-wrap items-end gap-4 text-sm">
                    <div className="space-y-1">
                        <Label htmlFor="pn-oct">Octave</Label>
                        <select id="pn-oct" className="rounded-md border bg-background p-1.5" value={octave} onChange={(e) => setOctave(Number(e.target.value))}>
                            {[1, 2, 3, 4, 5, 6, 7].map((o) => (
                                <option key={o}>{o}</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="pn-wave">Sound</Label>
                        <select id="pn-wave" className="rounded-md border bg-background p-1.5" value={wave} onChange={(e) => setWave(e.target.value as OscillatorType)}>
                            <option value="triangle">Soft</option>
                            <option value="sine">Pure</option>
                            <option value="square">Retro</option>
                            <option value="sawtooth">Bright</option>
                        </select>
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="pn-vol">Volume</Label>
                        <input id="pn-vol" type="range" min={0} max={1} step={0.05} value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
                    </div>
                    <p className="text-muted-foreground">Keys A W S E D F T G Y H U J K O L P ; &apos; play notes; Z and X change octave.</p>
                </div>
                <div className="relative h-56 select-none overflow-x-auto" role="group" aria-label="Piano keyboard">
                    <div className="relative flex h-full min-w-[640px]">
                        {whites.map((m) => (
                            <button
                                key={m}
                                type="button"
                                aria-label={`${NAMES[m % 12]}${Math.floor(m / 12) - 1}`}
                                className={`relative flex-1 rounded-b-md border border-gray-400 ${down.has(m) ? "bg-blue-200" : "bg-white"} text-xs text-gray-500`}
                                onPointerDown={(e) => (e.currentTarget.setPointerCapture(e.pointerId), start(m))}
                                onPointerUp={() => stop(m)}
                                onPointerLeave={() => stop(m)}
                            >
                                <span className="absolute bottom-2 left-0 right-0 text-center">
                                    {NAMES[m % 12]}
                                    {Math.floor(m / 12) - 1}
                                    <br />
                                    <kbd className="uppercase">{KEYS[m - first]}</kbd>
                                </span>
                            </button>
                        ))}
                        {notes
                            .filter((m) => NAMES[m % 12].includes("#"))
                            .map((m) => {
                                const before = whites.filter((w) => w < m).length;
                                return (
                                    <button
                                        key={m}
                                        type="button"
                                        aria-label={`${NAMES[m % 12]}${Math.floor(m / 12) - 1}`}
                                        className={`absolute top-0 z-10 h-[60%] rounded-b-md ${down.has(m) ? "bg-blue-600" : "bg-gray-900"} text-[10px] text-gray-300`}
                                        style={{ left: `calc(${(before / whites.length) * 100}% - ${100 / whites.length / 3}%)`, width: `${(100 / whites.length) * 0.66}%` }}
                                        onPointerDown={(e) => (e.currentTarget.setPointerCapture(e.pointerId), start(m))}
                                        onPointerUp={() => stop(m)}
                                        onPointerLeave={() => stop(m)}
                                    >
                                        <kbd className="absolute bottom-1 left-0 right-0 uppercase">{KEYS[m - first]}</kbd>
                                    </button>
                                );
                            })}
                    </div>
                </div>
            </div>
        </ToolFrame>
    );
}
