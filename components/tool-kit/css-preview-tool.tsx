"use client";

import { useId, useMemo, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import { declarationsToStyle, type CssGeneratorResult } from "@/lib/css-generators";
import { cn } from "@/lib/utils";

export interface CssPreviewField {
    id: string;
    label: string;
    defaultValue: string;
    kind?: "number" | "text" | "color" | "select" | "checkbox" | "textarea";
    options?: { value: string; label: string }[];
    min?: number;
    max?: number;
    step?: number;
    hint?: string;
}

const INPUT_CLASS =
    "block w-full rounded-md border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const BUTTON_CLASS =
    "rounded-md border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * CSS generator: controls on the left, a live preview and the generated CSS
 * (or SVG) with copy and download on the right. The generator itself is a
 * pure function in lib/css-generators.ts.
 */
export function CssPreviewTool({
    name,
    description,
    fields,
    generate,
    previewLabel = "Preview",
    filename = "styles.css",
}: {
    name: string;
    description: string;
    fields: CssPreviewField[];
    generate: (values: Record<string, string>) => CssGeneratorResult;
    previewLabel?: string;
    filename?: string;
}) {
    const baseId = useId();
    const scope = `wu-prev-${baseId.replace(/[^a-zA-Z0-9]/g, "")}`;
    const defaults = useMemo(() => Object.fromEntries(fields.map((f) => [f.id, f.defaultValue])), [fields]);
    const [values, setValues] = useState<Record<string, string>>(defaults);
    const [copied, setCopied] = useState(false);
    const result = useMemo(() => generate(values), [generate, values]);
    const update = (id: string, value: string) => setValues((prev) => ({ ...prev, [id]: value }));

    const output = result.ok ? (result.svg && !result.css ? result.svg : result.css) : "";
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(output);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
        } catch {
            setCopied(false);
        }
    };
    const download = () => {
        const isSvg = result.ok && result.svg && !result.css;
        const blob = new Blob([output], { type: isSvg ? "image/svg+xml" : "text/css" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = isSvg ? filename.replace(/\.css$/, ".svg") : filename;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <ToolFrame name={name} description={description}>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <div className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {fields.map((field) => {
                        const id = `${baseId}-${field.id}`;
                        const hintId = field.hint ? `${id}-hint` : undefined;
                        const value = values[field.id] ?? "";
                        if (field.kind === "checkbox") {
                            return (
                                <label key={field.id} htmlFor={id} className="flex items-center gap-2 text-sm">
                                    <input id={id} type="checkbox" checked={value === "true"} onChange={(e) => update(field.id, e.target.checked ? "true" : "false")} />
                                    {field.label}
                                </label>
                            );
                        }
                        return (
                            <div key={field.id} className={cn("space-y-2", field.kind === "textarea" && "sm:col-span-2 lg:col-span-1 xl:col-span-2")}>
                                <Label htmlFor={id}>
                                    {field.label}
                                    {field.kind === "number" && field.max !== undefined ? <span className="ml-2 font-normal text-muted-foreground">{value}</span> : null}
                                </Label>
                                {field.kind === "select" ? (
                                    <select id={id} className={INPUT_CLASS} value={value} onChange={(e) => update(field.id, e.target.value)}>
                                        {field.options?.map((o) => (
                                            <option key={o.value} value={o.value}>
                                                {o.label}
                                            </option>
                                        ))}
                                    </select>
                                ) : field.kind === "color" ? (
                                    <div className="flex gap-2">
                                        <input
                                            type="color"
                                            aria-label={`${field.label} picker`}
                                            className="h-9 w-12 cursor-pointer rounded border bg-background"
                                            value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#000000"}
                                            onChange={(e) => update(field.id, e.target.value)}
                                        />
                                        <input id={id} className={INPUT_CLASS} value={value} onChange={(e) => update(field.id, e.target.value)} />
                                    </div>
                                ) : field.kind === "textarea" ? (
                                    <textarea id={id} rows={4} aria-describedby={hintId} className={cn(INPUT_CLASS, "font-mono")} value={value} onChange={(e) => update(field.id, e.target.value)} />
                                ) : field.kind === "number" && field.max !== undefined ? (
                                    <input
                                        id={id}
                                        type="range"
                                        aria-describedby={hintId}
                                        min={field.min ?? 0}
                                        max={field.max}
                                        step={field.step ?? 1}
                                        className="w-full"
                                        value={value}
                                        onChange={(e) => update(field.id, e.target.value)}
                                    />
                                ) : (
                                    <input id={id} aria-describedby={hintId} className={INPUT_CLASS} value={value} onChange={(e) => update(field.id, e.target.value)} />
                                )}
                                {field.hint ? (
                                    <p id={hintId} className="text-xs text-muted-foreground">
                                        {field.hint}
                                    </p>
                                ) : null}
                            </div>
                        );
                    })}
                    <button type="button" className={cn(BUTTON_CLASS, "w-fit")} onClick={() => setValues(defaults)}>
                        Reset
                    </button>
                </div>
                <div className="space-y-4" aria-live="polite">
                    {!result.ok ? (
                        <p role="alert" className="text-sm text-destructive">
                            {result.error}
                        </p>
                    ) : (
                        <>
                            <div>
                                <p className="mb-2 text-xs text-muted-foreground">{previewLabel}</p>
                                {result.sheet ? <style>{result.sheet.replace(/__SCOPE__/g, scope)}</style> : null}
                                <div
                                    className="flex min-h-56 items-center justify-center overflow-hidden rounded-md border p-6"
                                    style={result.stage ? declarationsToStyle(result.stage) : { backgroundImage: "repeating-conic-gradient(#8881 0 25%, transparent 0 50%)", backgroundSize: "20px 20px" }}
                                >
                                    {result.svg ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img alt="Generated preview" className="max-h-80 max-w-full" src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(result.svg)}`} />
                                    ) : (
                                        <div className={scope} style={declarationsToStyle(result.preview ?? "")}>
                                            {result.children?.map((child, i) => (
                                                <div key={i} style={declarationsToStyle(child)} />
                                            ))}
                                            {result.text ?? null}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div>
                                <div className="mb-2 flex items-center justify-between gap-2">
                                    <p className="text-xs text-muted-foreground">{result.svg && !result.css ? "SVG" : "CSS"}</p>
                                    <div className="flex gap-2">
                                        <button type="button" className={BUTTON_CLASS} onClick={() => void copy()}>
                                            {copied ? "Copied" : "Copy"}
                                        </button>
                                        <button type="button" className={BUTTON_CLASS} onClick={download}>
                                            Download
                                        </button>
                                    </div>
                                </div>
                                <pre className="max-h-80 overflow-auto rounded-md border bg-muted/40 p-3 text-xs">
                                    <code>{output}</code>
                                </pre>
                            </div>
                            {result.note ? <p className="text-xs text-muted-foreground">{result.note}</p> : null}
                        </>
                    )}
                </div>
            </div>
        </ToolFrame>
    );
}
