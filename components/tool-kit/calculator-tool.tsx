"use client";

import { useId, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import type { CalcResult } from "@/lib/finance-calc";
import { cn } from "@/lib/utils";

export interface CalculatorField {
    id: string;
    label: string;
    defaultValue: string;
    kind?: "number" | "select" | "textarea";
    hint?: string;
    options?: { value: string; label: string }[];
    /** Show the field only when another field has one of these values. */
    showWhen?: { field: string; values: string[] };
}

const INPUT_CLASS =
    "block w-full rounded-md border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * Live calculator: labelled inputs on top, result cards below. Each tool passes
 * its own fields and a pure compute function from `lib/`.
 */
export function CalculatorTool({
    name,
    description,
    fields,
    compute,
}: {
    name: string;
    description: string;
    fields: CalculatorField[];
    compute: (values: Record<string, string>) => CalcResult;
}) {
    const baseId = useId();
    const [values, setValues] = useState<Record<string, string>>(() =>
        Object.fromEntries(fields.map((field) => [field.id, field.defaultValue])),
    );
    const result = compute(values);
    const visible = fields.filter((field) => !field.showWhen || field.showWhen.values.includes(values[field.showWhen.field] ?? ""));

    const update = (id: string, value: string) => setValues((prev) => ({ ...prev, [id]: value }));
    const reset = () => setValues(Object.fromEntries(fields.map((field) => [field.id, field.defaultValue])));

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                    {visible.map((field) => {
                        const id = `${baseId}-${field.id}`;
                        const hintId = field.hint ? `${id}-hint` : undefined;
                        return (
                            <div key={field.id} className={cn("space-y-2", field.kind === "textarea" && "sm:col-span-2")}>
                                <Label htmlFor={id}>{field.label}</Label>
                                {field.kind === "select" ? (
                                    <select
                                        id={id}
                                        className={INPUT_CLASS}
                                        value={values[field.id]}
                                        onChange={(e) => update(field.id, e.target.value)}
                                    >
                                        {field.options?.map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                ) : field.kind === "textarea" ? (
                                    <textarea
                                        id={id}
                                        rows={5}
                                        aria-describedby={hintId}
                                        className={cn(INPUT_CLASS, "font-mono")}
                                        value={values[field.id]}
                                        onChange={(e) => update(field.id, e.target.value)}
                                    />
                                ) : (
                                    <input
                                        id={id}
                                        inputMode="decimal"
                                        aria-describedby={hintId}
                                        className={INPUT_CLASS}
                                        value={values[field.id]}
                                        onChange={(e) => update(field.id, e.target.value)}
                                    />
                                )}
                                {field.hint ? (
                                    <p id={hintId} className="text-xs text-muted-foreground">
                                        {field.hint}
                                    </p>
                                ) : null}
                            </div>
                        );
                    })}
                </div>
                <div aria-live="polite">
                    {!result.ok ? (
                        <p role="alert" className="text-sm text-destructive">
                            {result.error}
                        </p>
                    ) : (
                        <div className="space-y-3">
                            <dl className="grid gap-3 rounded-md border p-4 sm:grid-cols-2 lg:grid-cols-3">
                                {result.rows.map((row) => (
                                    <div key={row.label}>
                                        <dt className="text-xs text-muted-foreground">{row.label}</dt>
                                        <dd className={cn("font-semibold tabular-nums", row.primary ? "text-xl" : "text-base")}>
                                            {row.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                            {result.note ? <p className="text-xs text-muted-foreground">{result.note}</p> : null}
                        </div>
                    )}
                </div>
                <button
                    type="button"
                    onClick={reset}
                    className="rounded-md border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    Reset
                </button>
            </div>
        </ToolFrame>
    );
}
