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
    type?: "text" | "number";
    placeholder?: string;
}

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
        Object.fromEntries(fields.map((field) => [field.id, field.placeholder ?? ""])),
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
                        <Input
                            id={`tool-${field.id}`}
                            type={field.type === "number" ? "number" : "text"}
                            placeholder={field.placeholder}
                            value={values[field.id] ?? ""}
                            onChange={(event) => setValues((current) => ({ ...current, [field.id]: event.target.value }))}
                        />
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
