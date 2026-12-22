"use client";

import { useState, type KeyboardEvent } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";

interface KeyInfo {
    type: string;
    key: string;
    code: string;
    keyCode: number;
    location: number;
    modifiers: string[];
    repeat: boolean;
    composing: boolean;
    time: string;
}

const LOCATIONS = ["Standard", "Left", "Right", "Numpad"];

export function KeyboardEventInspectorPage() {
    const [events, setEvents] = useState<KeyInfo[]>([]);
    const [last, setLast] = useState<KeyInfo | null>(null);
    const [prevent, setPrevent] = useState(true);
    const record = (e: KeyboardEvent<HTMLDivElement>) => {
        if (prevent && e.key !== "Tab") e.preventDefault();
        const info: KeyInfo = {
            type: e.type,
            key: e.key,
            code: e.code,
            keyCode: e.keyCode,
            location: e.location,
            modifiers: [e.ctrlKey && "Ctrl", e.altKey && "Alt", e.shiftKey && "Shift", e.metaKey && "Meta"].filter(Boolean) as string[],
            repeat: e.repeat,
            composing: e.nativeEvent.isComposing,
            time: new Date().toLocaleTimeString(),
        };
        if (e.type === "keydown") setLast(info);
        setEvents((list) => [info, ...list].slice(0, 30));
    };
    const shown = (k: string) => (k === " " ? "Space" : k);
    return (
        <ToolFrame name="Keyboard Event Inspector" description="Press any key to see its key, code, keyCode, location and modifiers.">
            <div className="space-y-4">
                <div
                    tabIndex={0}
                    role="textbox"
                    aria-label="Keyboard capture area. Focus here and press keys."
                    onKeyDown={record}
                    onKeyUp={record}
                    className="flex min-h-48 flex-col items-center justify-center rounded-lg border-2 border-dashed p-6 text-center outline-none focus-visible:border-primary"
                >
                    {last ? (
                        <>
                            <p className="font-mono text-5xl font-bold">{shown(last.key)}</p>
                            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 text-left text-sm sm:grid-cols-4">
                                <div><dt className="text-xs text-muted-foreground">event.key</dt><dd className="font-mono">{JSON.stringify(last.key)}</dd></div>
                                <div><dt className="text-xs text-muted-foreground">event.code</dt><dd className="font-mono">{last.code || "(empty)"}</dd></div>
                                <div><dt className="text-xs text-muted-foreground">keyCode (legacy)</dt><dd className="font-mono">{last.keyCode}</dd></div>
                                <div><dt className="text-xs text-muted-foreground">location</dt><dd className="font-mono">{last.location} ({LOCATIONS[last.location] ?? "?"})</dd></div>
                                <div><dt className="text-xs text-muted-foreground">modifiers</dt><dd className="font-mono">{last.modifiers.join(" + ") || "none"}</dd></div>
                                <div><dt className="text-xs text-muted-foreground">repeat</dt><dd className="font-mono">{String(last.repeat)}</dd></div>
                                <div className="col-span-2"><dt className="text-xs text-muted-foreground">Shortcut string</dt><dd className="font-mono">{[...last.modifiers, last.code.replace(/^Key|^Digit/, "")].join("+")}</dd></div>
                            </dl>
                        </>
                    ) : (
                        <p className="text-sm text-muted-foreground">Click or tab here, then press any key.</p>
                    )}
                </div>
                <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={prevent} onChange={(e) => setPrevent(e.target.checked)} />
                    Stop browser shortcuts while focused (Tab still moves focus)
                </label>
                {events.length ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="text-muted-foreground">
                                <tr><th className="p-1">Time</th><th className="p-1">Event</th><th className="p-1">key</th><th className="p-1">code</th><th className="p-1">keyCode</th><th className="p-1">Modifiers</th></tr>
                            </thead>
                            <tbody className="font-mono">
                                {events.map((e, i) => (
                                    <tr key={i} className="border-t">
                                        <td className="p-1">{e.time}</td><td className="p-1">{e.type}</td><td className="p-1">{JSON.stringify(e.key)}</td><td className="p-1">{e.code}</td><td className="p-1">{e.keyCode}</td><td className="p-1">{e.modifiers.join("+")}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
