"use client";

import { useId, useMemo, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface TwoInputOption {
    id: string;
    label: string;
    kind: "checkbox" | "select" | "text";
    defaultValue: string;
    options?: { value: string; label: string }[];
    hint?: string;
}

const INPUT_CLASS =
    "block w-full rounded-md border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const BUTTON_CLASS =
    "rounded-md border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";

/**
 * Two side-by-side inputs (original/changed, template/data, left/right) with
 * options and a live text result that can be copied or downloaded.
 */
export function TwoInputTool({
    name,
    description,
    labels,
    placeholders = ["", ""],
    options = [],
    compute,
    filename = "result.txt",
    colorize = false,
}: {
    name: string;
    description: string;
    labels: [string, string];
    placeholders?: [string, string];
    options?: TwoInputOption[];
    compute: (a: string, b: string, values: Record<string, string>) => string;
    filename?: string;
    /** Colour lines starting with + / - / ~ as additions, removals and changes. */
    colorize?: boolean;
}) {
    const baseId = useId();
    const [a, setA] = useState("");
    const [b, setB] = useState("");
    const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(options.map((o) => [o.id, o.defaultValue])));
    const [copied, setCopied] = useState(false);
    const outcome = useMemo((): { ok: true; text: string } | { ok: false; error: string } => {
        try {
            return { ok: true, text: compute(a, b, values) };
        } catch (caught) {
            return { ok: false, error: caught instanceof Error ? caught.message : "Could not process these inputs." };
        }
    }, [a, b, values, compute]);
    const text = outcome.ok ? outcome.text : "";
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
        } catch {
            setCopied(false);
        }
    };
    const download = () => {
        const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);
    };
    const swap = () => {
        setA(b);
        setB(a);
    };

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                    {([0, 1] as const).map((i) => (
                        <div key={i} className="space-y-2">
                            <Label htmlFor={`${baseId}-in${i}`}>{labels[i]}</Label>
                            <textarea
                                id={`${baseId}-in${i}`}
                                rows={12}
                                spellCheck={false}
                                placeholder={placeholders[i]}
                                className={cn(INPUT_CLASS, "font-mono")}
                                value={i === 0 ? a : b}
                                onChange={(e) => (i === 0 ? setA : setB)(e.target.value)}
                            />
                        </div>
                    ))}
                </div>
                {options.length ? (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {options.map((option) => {
                            const id = `${baseId}-${option.id}`;
                            if (option.kind === "checkbox") {
                                return (
                                    <label key={option.id} htmlFor={id} className="flex items-center gap-2 text-sm">
                                        <input id={id} type="checkbox" checked={values[option.id] === "true"} onChange={(e) => setValues((v) => ({ ...v, [option.id]: e.target.checked ? "true" : "false" }))} />
                                        {option.label}
                                    </label>
                                );
                            }
                            return (
                                <div key={option.id} className="space-y-1">
                                    <Label htmlFor={id}>{option.label}</Label>
                                    {option.kind === "select" ? (
                                        <select id={id} className={INPUT_CLASS} value={values[option.id]} onChange={(e) => setValues((v) => ({ ...v, [option.id]: e.target.value }))}>
                                            {option.options?.map((o) => (
                                                <option key={o.value} value={o.value}>
                                                    {o.label}
                                                </option>
                                            ))}
                                        </select>
                                    ) : (
                                        <input id={id} className={INPUT_CLASS} value={values[option.id]} onChange={(e) => setValues((v) => ({ ...v, [option.id]: e.target.value }))} />
                                    )}
                                    {option.hint ? <p className="text-xs text-muted-foreground">{option.hint}</p> : null}
                                </div>
                            );
                        })}
                    </div>
                ) : null}
                <div className="flex flex-wrap gap-2">
                    <button type="button" className={BUTTON_CLASS} onClick={swap}>
                        Swap inputs
                    </button>
                    <button type="button" className={BUTTON_CLASS} disabled={!text} onClick={() => void copy()}>
                        {copied ? "Copied" : "Copy result"}
                    </button>
                    <button type="button" className={BUTTON_CLASS} disabled={!text} onClick={download}>
                        Download
                    </button>
                </div>
                <div aria-live="polite">
                    {!outcome.ok ? (
                        <p role="alert" className="text-sm text-destructive">
                            {outcome.error}
                        </p>
                    ) : text ? (
                        <pre className="max-h-[32rem] overflow-auto rounded-md border bg-muted/30 p-3 text-xs leading-5">
                            {colorize
                                ? text.split("\n").map((line, i) => (
                                      <div
                                          key={i}
                                          className={cn(
                                              line.startsWith("+") && "bg-green-500/15 text-green-800 dark:text-green-300",
                                              line.startsWith("-") && "bg-red-500/15 text-red-800 dark:text-red-300",
                                              line.startsWith("~") && "bg-amber-500/15 text-amber-800 dark:text-amber-300",
                                          )}
                                      >
                                          {line || " "}
                                      </div>
                                  ))
                                : text}
                        </pre>
                    ) : (
                        <p className="text-sm text-muted-foreground">Fill in both inputs to see the result.</p>
                    )}
                </div>
            </div>
        </ToolFrame>
    );
}
