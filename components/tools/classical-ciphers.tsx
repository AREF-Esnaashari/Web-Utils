"use client";

import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToolFrame } from "@/components/tool-kit/frame";
import { CIPHERS, caesarBruteForce, parseShift, runCipher, type CipherId, type CipherMode } from "@/lib/classical-ciphers";

export function ClassicalCiphersPage() {
    const [cipher, setCipher] = useState<CipherId>("caesar");
    const [mode, setMode] = useState<CipherMode>("encrypt");
    const [shift, setShift] = useState("3");
    const [key, setKey] = useState("LEMON");
    const [text, setText] = useState("");
    const [copied, setCopied] = useState(false);
    const [showAll, setShowAll] = useState(false);

    const outcome = useMemo(() => {
        try {
            return { output: runCipher(text, { cipher, mode, shift: parseShift(shift, 3), key }), error: null };
        } catch (caught) {
            return { output: "", error: caught instanceof Error ? caught.message : "Could not apply the cipher." };
        }
    }, [text, cipher, mode, shift, key]);

    const symmetric = cipher === "rot13" || cipher === "atbash";
    const note = CIPHERS.find((item) => item.id === cipher)?.note;

    const copy = async () => {
        await navigator.clipboard.writeText(outcome.output);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1500);
    };

    return (
        <ToolFrame
            name="Classical Ciphers"
            description="Encrypt or decrypt text with Caesar, ROT13, Atbash or Vigenère. Letters change; case, digits, spaces and punctuation stay. Text never leaves this tab."
        >
            <div className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="space-y-2">
                        <Label htmlFor="cipher-type">Cipher</Label>
                        <select
                            id="cipher-type"
                            className="h-9 w-full rounded-md border bg-background px-2 text-sm"
                            value={cipher}
                            onChange={(event) => setCipher(event.target.value as CipherId)}
                        >
                            {CIPHERS.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <span className="text-sm font-medium">Direction</span>
                        <div role="radiogroup" aria-label="Direction" className="flex gap-1">
                            {(["encrypt", "decrypt"] as const).map((value) => (
                                <Button
                                    key={value}
                                    type="button"
                                    role="radio"
                                    aria-checked={mode === value}
                                    disabled={symmetric}
                                    variant={mode === value && !symmetric ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setMode(value)}
                                >
                                    {value === "encrypt" ? "Encrypt" : "Decrypt"}
                                </Button>
                            ))}
                        </div>
                    </div>
                    {cipher === "caesar" ? (
                        <div className="space-y-2">
                            <Label htmlFor="cipher-shift">Shift</Label>
                            <Input id="cipher-shift" inputMode="numeric" value={shift} onChange={(event) => setShift(event.target.value)} />
                        </div>
                    ) : cipher === "vigenere" ? (
                        <div className="space-y-2">
                            <Label htmlFor="cipher-key">Keyword</Label>
                            <Input id="cipher-key" value={key} onChange={(event) => setKey(event.target.value)} />
                        </div>
                    ) : null}
                </div>
                {note ? <p className="text-sm text-muted-foreground">{note}</p> : null}

                <div className="space-y-2">
                    <Label htmlFor="cipher-input">{mode === "decrypt" && !symmetric ? "Ciphertext" : "Text"}</Label>
                    <Textarea id="cipher-input" rows={6} value={text} onChange={(event) => setText(event.target.value)} placeholder="Type or paste text" />
                </div>

                {outcome.error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {outcome.error}
                    </p>
                ) : (
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="cipher-output">Result</Label>
                            <Button type="button" variant="outline" size="sm" disabled={!outcome.output} onClick={() => void copy()}>
                                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                                {copied ? "Copied" : "Copy"}
                            </Button>
                        </div>
                        <Textarea id="cipher-output" readOnly rows={6} value={outcome.output} className="font-mono" />
                    </div>
                )}

                {cipher === "caesar" && text.trim() ? (
                    <details open={showAll} onToggle={(event) => setShowAll((event.target as HTMLDetailsElement).open)} className="rounded-lg border p-3">
                        <summary className="cursor-pointer text-sm font-medium">Unknown shift? Try all 25</summary>
                        {showAll ? (
                            <ol className="mt-2 space-y-1 font-mono text-sm">
                                {caesarBruteForce(text.slice(0, 500)).map((row) => (
                                    <li key={row.shift} className="truncate">
                                        <span className="text-muted-foreground">{String(row.shift).padStart(2, " ")}: </span>
                                        {row.text}
                                    </li>
                                ))}
                            </ol>
                        ) : null}
                    </details>
                ) : null}
            </div>
        </ToolFrame>
    );
}
