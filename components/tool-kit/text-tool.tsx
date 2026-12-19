"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/components/layout/locale-provider";
import { ToolFrame } from "@/components/tool-kit/frame";

export interface TextToolField {
    id: string;
    label: string;
    type?: "text" | "number" | "select";
    placeholder?: string;
    options?: string[];
}

export function TextTool({
    name,
    description,
    fields,
    transform,
}: {
    name: string;
    description: string;
    fields?: TextToolField[];
    transform: (text: string, fields: Record<string, string>) => string | Promise<string>;
}) {
    const { t } = useI18n();
    const [text, setText] = useState("");
    const [extra, setExtra] = useState<Record<string, string>>({});
    const [result, setResult] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);

    const run = async () => {
        setError(null);
        setBusy(true);
        try {
            setResult(await transform(text, extra));
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : t("catalog.error"));
        } finally {
            setBusy(false);
        }
    };

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-4">
                <Textarea
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    rows={12}
                    className="min-h-48"
                    aria-label={t("catalog.input")}
                    placeholder={t("catalog.input")}
                />
                {fields?.map((field) => (
                    <div key={field.id} className="space-y-2">
                        <Label htmlFor={`tool-${field.id}`}>{field.label}</Label>
                        {field.type === "select" && field.options?.length ? (
                            <select
                                id={`tool-${field.id}`}
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
                                value={extra[field.id] ?? field.options[0]}
                                onChange={(event) => setExtra((current) => ({ ...current, [field.id]: event.target.value }))}
                            >
                                {field.options.map((option) => (
                                    <option key={option} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                        ) : (
                            <Input
                                id={`tool-${field.id}`}
                                type={field.type === "number" ? "number" : "text"}
                                placeholder={field.placeholder}
                                value={extra[field.id] ?? ""}
                                onChange={(event) => setExtra((current) => ({ ...current, [field.id]: event.target.value }))}
                            />
                        )}
                    </div>
                ))}
                <Button type="button" disabled={busy} onClick={() => void run()}>
                    <Download className="size-4" />
                    {busy ? t("catalog.working") : t("catalog.run")}
                </Button>
                {error ? <p className="text-sm text-destructive">{error}</p> : null}
                {result ? <Textarea readOnly value={result} rows={10} aria-label={t("catalog.result")} /> : null}
            </div>
        </ToolFrame>
    );
}
