"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/components/layout/locale-provider";
import { ToolFrame } from "@/components/tool-kit/frame";

export interface FormToolField {
    id: string;
    label: string;
    type?: "text" | "number" | "select" | "textarea";
    placeholder?: string;
    /** Initial value; falls back to the placeholder. */
    defaultValue?: string;
    /** Choices for a "select" field. */
    options?: { value: string; label: string }[];
}

const SELECT_CLASS =
    "block h-9 w-full rounded-md border bg-background px-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function FormTool({
    name,
    description,
    fields,
    calculate,
}: {
    name: string;
    description: string;
    fields: FormToolField[];
    calculate: (fields: Record<string, string>) => string | Promise<string>;
}) {
    const { t } = useI18n();
    const [values, setValues] = useState<Record<string, string>>(() =>
        Object.fromEntries(fields.map((field) => [field.id, field.defaultValue ?? field.placeholder ?? ""])),
    );
    const [result, setResult] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);

    const run = async () => {
        setError(null);
        setBusy(true);
        try {
            setResult(await calculate(values));
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : t("catalog.error"));
        } finally {
            setBusy(false);
        }
    };

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-4">
                {fields.map((field) => (
                    <div key={field.id} className="space-y-2">
                        <Label htmlFor={`tool-${field.id}`}>{field.label}</Label>
                        {field.type === "select" ? (
                            <select
                                id={`tool-${field.id}`}
                                className={SELECT_CLASS}
                                value={values[field.id] ?? ""}
                                onChange={(event) => setValues((current) => ({ ...current, [field.id]: event.target.value }))}
                            >
                                {(field.options ?? []).map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        ) : field.type === "textarea" ? (
                            <Textarea
                                id={`tool-${field.id}`}
                                rows={6}
                                className="font-mono"
                                placeholder={field.placeholder}
                                value={values[field.id] ?? ""}
                                onChange={(event) => setValues((current) => ({ ...current, [field.id]: event.target.value }))}
                            />
                        ) : (
                            <Input
                                id={`tool-${field.id}`}
                                type={field.type === "number" ? "number" : "text"}
                                placeholder={field.placeholder}
                                value={values[field.id] ?? ""}
                                onChange={(event) => setValues((current) => ({ ...current, [field.id]: event.target.value }))}
                            />
                        )}
                    </div>
                ))}
                <Button type="button" disabled={busy} onClick={() => void run()}>
                    <Download className="size-4" />
                    {busy ? t("catalog.working") : t("catalog.run")}
                </Button>
                {error ? <p className="text-sm text-destructive">{error}</p> : null}
                {result ? <Textarea readOnly value={result} rows={8} aria-label={t("catalog.result")} /> : null}
            </div>
        </ToolFrame>
    );
}
