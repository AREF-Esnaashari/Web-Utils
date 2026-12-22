"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { FileDropZone } from "@/components/tool-kit/file-drop-zone";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadBytes } from "@/lib/download";
import { useI18n } from "@/components/layout/locale-provider";
import { ToolFrame } from "@/components/tool-kit/frame";

export interface FileToolField {
    id: string;
    label: string;
    type?: "text" | "number" | "select";
    placeholder?: string;
    /** Initial value. */
    defaultValue?: string;
    /** Choices for a "select" field. */
    options?: { value: string; label: string }[];
}

export interface FileToolResult {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

export function FileTool({
    name,
    description,
    accept,
    multiple,
    fields,
    allowEmpty,
    runTool,
}: {
    name: string;
    description: string;
    accept?: string;
    multiple?: boolean;
    fields?: FileToolField[];
    allowEmpty?: boolean;
    runTool: (files: File[], fields: Record<string, string>, text: string) => Promise<FileToolResult>;
}) {
    const { t } = useI18n();
    const [files, setFiles] = useState<File[]>([]);
    const [extra, setExtra] = useState<Record<string, string>>(() =>
        Object.fromEntries((fields ?? []).filter((field) => field.defaultValue !== undefined).map((field) => [field.id, field.defaultValue as string])),
    );
    const text = "";
    const [result, setResult] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);

    const run = async () => {
        setError(null);
        setBusy(true);
        try {
            const output = await runTool(files, extra, text);
            if (output.text) setResult(output.text);
            if (output.files) {
                for (const file of output.files) {
                    downloadBytes(file.bytes, file.name, file.mime);
                }
            }
            if (!output.text && !output.files?.length) setResult(t("catalog.done"));
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : t("catalog.error"));
        } finally {
            setBusy(false);
        }
    };

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-4">
                <FileDropZone
                    accept={accept ?? "*/*"}
                    multiple={multiple}
                    className="max-w-none"
                    label={t("catalog.dropFiles")}
                    description={t("catalog.dropHint")}
                    chooseLabel={t("catalog.chooseFile")}
                    onFile={(file) => setFiles([file])}
                    onFiles={setFiles}
                />
                {files.length > 1 ? (
                    <ol className="list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
                        {files.map((file) => (
                            <li key={`${file.name}-${file.size}-${file.lastModified}`}>{file.name}</li>
                        ))}
                    </ol>
                ) : null}
                {fields?.map((field) => (
                    <div key={field.id} className="space-y-2">
                        <Label htmlFor={`tool-${field.id}`}>{field.label}</Label>
                        {field.type === "select" ? (
                            <select
                                id={`tool-${field.id}`}
                                className="block h-9 w-full rounded-md border bg-background px-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                value={extra[field.id] ?? field.options?.[0]?.value ?? ""}
                                onChange={(event) => setExtra((current) => ({ ...current, [field.id]: event.target.value }))}
                            >
                                {(field.options ?? []).map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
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
                <Button type="button" disabled={busy || (!allowEmpty && files.length === 0)} onClick={() => void run()}>
                    <Download className="size-4" />
                    {busy ? t("catalog.working") : t("catalog.run")}
                </Button>
                {error ? <p className="text-sm text-destructive">{error}</p> : null}
                {result ? <Textarea readOnly value={result} rows={8} aria-label={t("catalog.result")} /> : null}
            </div>
        </ToolFrame>
    );
}
