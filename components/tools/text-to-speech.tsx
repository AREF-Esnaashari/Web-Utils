"use client";

import { useEffect, useId, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function TextToSpeechPage() {
    const id = useId();
    const [text, setText] = useState("Hello! Type or paste any text and press Speak to hear it read aloud by your device's voices.");
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
    const [voice, setVoice] = useState("");
    const [rate, setRate] = useState(1);
    const [pitch, setPitch] = useState(1);
    const [state, setState] = useState<"idle" | "speaking" | "paused">("idle");
    const supported = typeof window !== "undefined" && "speechSynthesis" in window;

    useEffect(() => {
        if (!supported) return;
        const load = () => {
            const v = speechSynthesis.getVoices();
            setVoices(v);
            setVoice((cur) => cur || v.find((x) => x.default)?.voiceURI || v[0]?.voiceURI || "");
        };
        load();
        speechSynthesis.addEventListener("voiceschanged", load);
        return () => {
            speechSynthesis.removeEventListener("voiceschanged", load);
            speechSynthesis.cancel();
        };
    }, [supported]);

    const speak = () => {
        speechSynthesis.cancel();
        const chunks = text.match(/[^.!?\n]+[.!?]*\s*|\n+/g) ?? [text];
        chunks.forEach((chunk, i) => {
            const u = new SpeechSynthesisUtterance(chunk);
            const v = voices.find((x) => x.voiceURI === voice);
            if (v) {
                u.voice = v;
                u.lang = v.lang;
            }
            u.rate = rate;
            u.pitch = pitch;
            if (i === chunks.length - 1) u.onend = () => setState("idle");
            speechSynthesis.speak(u);
        });
        setState("speaking");
    };

    if (!supported) return <ToolFrame name="Text To Speech" description="Read text aloud with your device's voices."><p className="text-sm">This browser has no speech synthesis. Try Chrome, Edge, Safari or Firefox.</p></ToolFrame>;

    const langs = [...new Set(voices.map((v) => v.lang))].sort();
    return (
        <ToolFrame name="Text To Speech" description="Read text aloud with your device's built-in voices, with speed and pitch control.">
            <div className="space-y-4">
                <div className="space-y-1">
                    <Label htmlFor={`${id}-t`}>Text</Label>
                    <Textarea id={`${id}-t`} rows={8} value={text} onChange={(e) => setText(e.target.value)} />
                    <p className="text-xs text-muted-foreground">{text.trim().split(/\s+/).filter(Boolean).length} words, about {Math.max(1, Math.round(text.trim().split(/\s+/).length / (160 * rate)))} min.</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-v`}>Voice ({voices.length})</Label>
                        <select id={`${id}-v`} className="block w-full rounded-md border bg-background p-2 text-sm" value={voice} onChange={(e) => setVoice(e.target.value)}>
                            {langs.map((lang) => (
                                <optgroup key={lang} label={lang}>
                                    {voices.filter((v) => v.lang === lang).map((v) => (
                                        <option key={v.voiceURI} value={v.voiceURI}>
                                            {v.name}
                                            {v.localService ? "" : " (online)"}
                                        </option>
                                    ))}
                                </optgroup>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-r`}>Speed {rate.toFixed(1)}×</Label>
                        <input id={`${id}-r`} type="range" min={0.5} max={2} step={0.1} className="w-full" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-p`}>Pitch {pitch.toFixed(1)}</Label>
                        <input id={`${id}-p`} type="range" min={0.5} max={2} step={0.1} className="w-full" value={pitch} onChange={(e) => setPitch(Number(e.target.value))} />
                    </div>
                </div>
                <div className="flex flex-wrap gap-2">
                    <Button type="button" onClick={speak} disabled={!text.trim()}>
                        Speak
                    </Button>
                    <Button type="button" variant="outline" disabled={state === "idle"} onClick={() => (state === "paused" ? (speechSynthesis.resume(), setState("speaking")) : (speechSynthesis.pause(), setState("paused")))}>
                        {state === "paused" ? "Resume" : "Pause"}
                    </Button>
                    <Button type="button" variant="outline" disabled={state === "idle"} onClick={() => (speechSynthesis.cancel(), setState("idle"))}>
                        Stop
                    </Button>
                </div>
                <p className="text-xs text-muted-foreground">Voices marked “online” are provided by your browser vendor and may send the text to their service; the others run on this device.</p>
            </div>
        </ToolFrame>
    );
}
