"use client";

import { useId, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadBytes } from "@/lib/download";
import { convertCase, isIdentifierMode, type CaseMode } from "@/lib/case-convert";

/** Shared live text-case converter used by the single-purpose case tools (Uppercase, Camel Case, ...). */
export function CaseTool({
    name,
    description,
    mode,
    filename,
    placeholder,
}: {
    name: string;
    description: string;
    mode: CaseMode;
    filename: string;
    placeholder?: string;
}) {
    const id = useId();
    const [input, setInput] = useState("");
    const [stripAccents, setStripAccents] = useState(false);
    const [preserveAcronyms, setPreserveAcronyms] = useState(true);
    const [message, setMessage] = useState("");

    const identifier = isIdentifierMode(mode);
    const smart = mode === "title" || mode === "sentence";
    const output = convertCase(input, mode, { stripAccents, preserveAcronyms });

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(output);
            setMessage("Copied to clipboard.");
        } catch {
            setMessage("Could not copy. Select the output and copy it manually.");
        }
    };

    const download = () => {
        downloadBytes(new TextEncoder().encode(output), filename, "text/plain;charset=utf-8");
        setMessage(`Downloaded ${filename}.`);
    };

    const clear = () => {
        setInput("");
        setMessage("");
    };

    const noWords = input.trim() !== "" && output === "";

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor={`${id}-input`}>Text</Label>
                    <Textarea
                        id={`${id}-input`}
                        value={input}
                        onChange={(event) => {
                            setInput(event.target.value);
                            setMessage("");
                        }}
                        placeholder={placeholder ?? "Type or paste text"}
                        rows={8}
                        spellCheck={false}
                    />
                </div>

                {identifier ? (
                    <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={stripAccents} onChange={(event) => setStripAccents(event.target.checked)} />
                        Remove accents (é → e)
                    </label>
                ) : null}
                {smart ? (
                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={preserveAcronyms}
                            onChange={(event) => setPreserveAcronyms(event.target.checked)}
                        />
                        Keep acronyms and mixed-case words (NASA, iPhone)
                    </label>
                ) : null}

                <div className="space-y-2">
                    <Label htmlFor={`${id}-output`}>Result</Label>
                    <Textarea
                        id={`${id}-output`}
                        readOnly
                        value={output}
                        rows={8}
                        spellCheck={false}
                        placeholder="The converted text appears here as you type"
                    />
                </div>

                {identifier ? (
                    <p className="text-sm text-muted-foreground">
                        Each line is converted separately. Words split at spaces, punctuation and capital-letter boundaries
                        (XMLHttpRequest → XML Http Request); digits stay with the word they touch.
                    </p>
                ) : null}
                {noWords ? (
                    <p role="alert" className="text-sm text-destructive">
                        No letters or digits found, so there is nothing to convert.
                    </p>
                ) : null}

                <div className="flex flex-wrap gap-2">
                    <Button type="button" disabled={!output} onClick={() => void copy()}>
                        Copy
                    </Button>
                    <Button type="button" variant="outline" disabled={!output} onClick={download}>
                        Download .txt
                    </Button>
                    <Button type="button" variant="outline" disabled={!input} onClick={clear}>
                        Clear
                    </Button>
                </div>

                <p aria-live="polite" className="text-sm">
                    {message}
                </p>
            </div>
        </ToolFrame>
    );
}
