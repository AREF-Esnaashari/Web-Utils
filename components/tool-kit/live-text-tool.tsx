"use client";

import { useId, useMemo, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import { downloadBytes } from "@/lib/download";
import { statsToText, type StatRow } from "@/lib/text-stats";
import { cn } from "@/lib/utils";

export interface LiveTextOption {
    id: string;
    label: string;
    kind: "checkbox" | "select" | "text" | "number";
    defaultValue: string;
    options?: { value: string; label: string }[];
    hint?: string;
}

export type LiveTextResult =
    | { kind: "text"; text: string; note?: string }
    | { kind: "stats"; rows: StatRow[]; note?: string };

const INPUT_CLASS =
    "block w-full rounded-md border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const BUTTON_CLASS =
    "rounded-md border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";

/**
 * Live text tool: input on top, tool-specific options, and an output that
 * updates as you type (transformed text or stat cards), with copy and download.
 */
export function LiveTextTool({
    name,
    description,
    options = [],
    compute,
    filename = "output.txt",
    placeholder = "Paste or type text here",
    extraActions,
}: {
    name: string;
    description: string;
    options?: LiveTextOption[];
    compute: (text: string, values: Record<string, string>) => LiveTextResult;
    filename?: string;
    placeholder?: string;
    /** Extra buttons, e.g. a re-shuffle. Receives a callback that forces a recompute. */
    extraActions?: (refresh: () => void) => React.ReactNode;
}) {
    const baseId = useId();
    const [text, setText] = useState("");
    const [values, setValues] = useState<Record<string, string>>(() =>
        Object.fromEntries(options.map((option) => [option.id, option.defaultValue])),
    );
    const [nonce, setNonce] = useState(0);
    const [copied, setCopied] = useState(false);

    const outcome = useMemo((): { ok: true; result: LiveTextResult } | { ok: false; error: string } => {
        void nonce;
        try {
            return { ok: true, result: compute(text, values) };
        } catch (caught) {
            return { ok: false, error: caught instanceof Error ? caught.message : "Could not process this text." };
        }
    }, [compute, text, values, nonce]);

    const outputText = outcome.ok
        ? outcome.result.kind === "text"
            ? outcome.result.text
            : statsToText(outcome.result.rows)
        : "";

    const update = (id: string, value: string) => setValues((prev) => ({ ...prev, [id]: value }));

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(outputText);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            setCopied(false);
        }
    };

    const download = () => downloadBytes(new TextEncoder().encode(outputText), filename, "text/plain;charset=utf-8");

    const inputId = `${baseId}-input`;
    const outputId = `${baseId}-output`;

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor={inputId}>Input text</Label>
                    <textarea
                        id={inputId}
                        rows={10}
                        spellCheck={false}
                        className={cn(INPUT_CLASS, "min-h-48 font-mono")}
                        placeholder={placeholder}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                </div>
                {options.length ? (
                    <fieldset className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <legend className="sr-only">Options</legend>
                        {options.map((option) => {
                            const id = `${baseId}-${option.id}`;
                            const hintId = option.hint ? `${id}-hint` : undefined;
                            if (option.kind === "checkbox") {
                                return (
                                    <div key={option.id} className="flex items-start gap-2 self-end">
                                        <input
                                            id={id}
                                            type="checkbox"
                                            aria-describedby={hintId}
                                            className="mt-0.5 size-4 accent-primary"
                                            checked={values[option.id] === "true"}
                                            onChange={(e) => update(option.id, e.target.checked ? "true" : "false")}
                                        />
                                        <div>
                                            <Label htmlFor={id}>{option.label}</Label>
                                            {option.hint ? (
                                                <p id={hintId} className="text-xs text-muted-foreground">
                                                    {option.hint}
                                                </p>
                                            ) : null}
                                        </div>
                                    </div>
                                );
                            }
                            return (
                                <div key={option.id} className="space-y-2">
                                    <Label htmlFor={id}>{option.label}</Label>
                                    {option.kind === "select" ? (
                                        <select
                                            id={id}
                                            className={INPUT_CLASS}
                                            value={values[option.id]}
                                            onChange={(e) => update(option.id, e.target.value)}
                                        >
                                            {option.options?.map((item) => (
                                                <option key={item.value} value={item.value}>
                                                    {item.label}
                                                </option>
                                            ))}
                                        </select>
                                    ) : (
                                        <input
                                            id={id}
                                            inputMode={option.kind === "number" ? "decimal" : undefined}
                                            aria-describedby={hintId}
                                            className={INPUT_CLASS}
                                            value={values[option.id]}
                                            onChange={(e) => update(option.id, e.target.value)}
                                        />
                                    )}
                                    {option.hint ? (
                                        <p id={hintId} className="text-xs text-muted-foreground">
                                            {option.hint}
                                        </p>
                                    ) : null}
                                </div>
                            );
                        })}
                    </fieldset>
                ) : null}
                <div aria-live="polite" className="space-y-3">
                    {!outcome.ok ? (
                        <p role="alert" className="text-sm text-destructive">
                            {outcome.error}
                        </p>
                    ) : outcome.result.kind === "stats" ? (
                        <dl className="grid gap-3 rounded-md border p-4 sm:grid-cols-2 lg:grid-cols-3">
                            {outcome.result.rows.map((row) => (
                                <div key={row.label}>
                                    <dt className="text-xs text-muted-foreground">{row.label}</dt>
                                    <dd className={cn("font-semibold tabular-nums", row.primary ? "text-xl" : "text-base")}>
                                        {row.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    ) : (
                        <div className="space-y-2">
                            <Label htmlFor={outputId}>Output</Label>
                            <textarea
                                id={outputId}
                                readOnly
                                rows={10}
                                className={cn(INPUT_CLASS, "min-h-48 font-mono")}
                                value={outcome.result.text}
                            />
                        </div>
                    )}
                    {outcome.ok && outcome.result.note ? (
                        <p className="text-xs text-muted-foreground">{outcome.result.note}</p>
                    ) : null}
                </div>
                <div className="flex flex-wrap gap-2">
                    {extraActions?.(() => setNonce((n) => n + 1))}
                    <button type="button" className={BUTTON_CLASS} disabled={!outputText} onClick={() => void copy()}>
                        {copied ? "Copied" : "Copy"}
                    </button>
                    <button type="button" className={BUTTON_CLASS} disabled={!outputText} onClick={download}>
                        Download
                    </button>
                    <button type="button" className={BUTTON_CLASS} disabled={!text} onClick={() => setText("")}>
                        Clear
                    </button>
                </div>
            </div>
        </ToolFrame>
    );
}

export const isOn = (values: Record<string, string>, id: string) => values[id] === "true";
