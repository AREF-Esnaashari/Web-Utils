"use client";

import { useEffect, useRef, useState } from "react";
import { FileDropZone } from "@/components/tool-kit/file-drop-zone";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function ReadPdfAloudPage() {
    const [paras, setParas] = useState<string[]>([]);
    const [current, setCurrent] = useState(-1);
    const [playing, setPlaying] = useState(false);
    const [rate, setRate] = useState(1);
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
    const [voice, setVoice] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const list = useRef<HTMLOListElement>(null);
    const stopped = useRef(false);

    useEffect(() => {
        if (!("speechSynthesis" in window)) return;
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
    }, []);

    const open = async (file: File) => {
        setError(null);
        setLoading(true);
        speechSynthesis.cancel();
        try {
            const { pdfPlainText } = await import("@/lib/pdf/render");
            const text = await pdfPlainText(new Uint8Array(await file.arrayBuffer()));
            if (!text.length) throw new Error("No text was found; scanned PDFs need OCR first.");
            setParas(text);
            setCurrent(-1);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setLoading(false);
        }
    };

    const speakFrom = (i: number) => {
        speechSynthesis.cancel();
        stopped.current = false;
        if (i >= paras.length) return setPlaying(false);
        const u = new SpeechSynthesisUtterance(paras[i]);
        const v = voices.find((x) => x.voiceURI === voice);
        if (v) {
            u.voice = v;
            u.lang = v.lang;
        }
        u.rate = rate;
        u.onend = () => !stopped.current && speakFrom(i + 1);
        setCurrent(i);
        setPlaying(true);
        speechSynthesis.speak(u);
        list.current?.children[i]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    };

    const stop = () => {
        stopped.current = true;
        speechSynthesis.cancel();
        setPlaying(false);
    };

    return (
        <ToolFrame name="Read PDF Aloud" description="Listen to a PDF read aloud by your device's voices, with the current paragraph highlighted.">
            <div className="space-y-4">
                <FileDropZone accept="application/pdf,.pdf" label="Drop a PDF here, or click to choose" description="Text-based PDFs; the file stays on this device." onFile={(f) => void open(f)} />
                {loading ? <p className="text-sm text-muted-foreground">Reading the PDF…</p> : null}
                {error ? <p className="text-sm text-destructive" role="alert">{error}</p> : null}
                {paras.length ? (
                    <>
                        <div className="flex flex-wrap items-end gap-3">
                            <Button type="button" onClick={() => (playing ? stop() : speakFrom(Math.max(0, current)))}>
                                {playing ? "Stop" : current > 0 ? "Resume" : "Play"}
                            </Button>
                            <div className="space-y-1">
                                <Label htmlFor="rpa-voice">Voice</Label>
                                <select id="rpa-voice" className="rounded-md border bg-background p-2 text-sm" value={voice} onChange={(e) => setVoice(e.target.value)}>
                                    {voices.map((v) => (
                                        <option key={v.voiceURI} value={v.voiceURI}>
                                            {v.name} ({v.lang})
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="rpa-rate">Speed {rate.toFixed(1)}×</Label>
                                <input id="rpa-rate" type="range" min={0.5} max={2} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} />
                            </div>
                        </div>
                        <ol ref={list} className="max-h-[28rem] space-y-2 overflow-y-auto rounded-md border p-3 text-sm">
                            {paras.map((p, i) => (
                                <li key={i}>
                                    <button type="button" onClick={() => speakFrom(i)} className={`w-full rounded px-2 py-1 text-left ${i === current ? "bg-primary/15 font-medium" : "hover:bg-muted"}`}>
                                        {p}
                                    </button>
                                </li>
                            ))}
                        </ol>
                        <p className="text-xs text-muted-foreground">Click any paragraph to start reading from there.</p>
                    </>
                ) : null}
            </div>
        </ToolFrame>
    );
}
