"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { FileDropZone } from "@/components/shared/file-drop-zone";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadBytes } from "@/components/offline/download";
import { catalogEntry } from "@/lib/catalog";
import { catalogSpec, mergedCatalogFields } from "@/lib/catalog-kind";
import { runCatalogTool } from "@/lib/catalog-ops";
import { localizedToolName } from "@/lib/i18n";
import { useI18n } from "@/components/layout/locale-provider";

export function CatalogToolPage({ slug }: { slug: string }) {
    const { locale, toolName, toolDescription } = useI18n();
    const entry = catalogEntry(slug);
    const tool = {
        name: entry?.name ?? slug,
        description: entry?.description ?? "",
    };
    const title = toolName(tool);
    const description = toolDescription(tool);

    return (
        <ToolPageShell
            toolSlot={
                <div className="h-full min-h-0 overflow-auto bg-background custom-scrollbar">
                    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6 md:p-8">
                        <header className="space-y-2">
                            <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
                            <p className="text-sm text-muted-foreground">{description}</p>
                        </header>
                        <div className="rounded-xl border bg-card p-5 shadow-sm md:p-6">
                            <CatalogToolBody key={`${slug}-${locale}`} slug={slug} />
                        </div>
                    </div>
                </div>
            }
        />
    );
}

function CatalogToolBody({ slug }: { slug: string }) {
    const { locale, t } = useI18n();
    const spec = catalogSpec(slug);
    const [files, setFiles] = useState<File[]>([]);
    const [text, setText] = useState("");
    const [fields, setFields] = useState<Record<string, string>>(() => mergedCatalogFields(spec, {}));
    const [resultText, setResultText] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);

    const setField = (id: string, value: string) => {
        setFields((current) => ({ ...current, [id]: value }));
    };

    const run = async () => {
        setError(null);
        setBusy(true);
        try {
            const result = await runCatalogTool(slug, {
                files,
                text,
                fields: mergedCatalogFields(spec, fields),
            });
            if (result.text) setResultText(result.text);
            if (result.files) {
                for (const file of result.files) {
                    downloadBytes(file.bytes, file.name, file.mime);
                }
            }
            if (!result.text && !result.files?.length) setResultText(t("catalog.done"));
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : t("catalog.error"));
        } finally {
            setBusy(false);
        }
    };

    const canRun = spec.ui !== "files" || files.length > 0;

    return (
        <div className="space-y-4">
            {spec.ui === "files" ? (
                <>
                    <FileDropZone
                        accept={spec.accept ?? "*/*"}
                        multiple={spec.multiple}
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
                    {files.length > 0 ? (
                        <p className="text-xs text-muted-foreground">
                            {t("catalog.filesSelected", { count: String(files.length) })}
                        </p>
                    ) : null}
                </>
            ) : null}
            {spec.ui === "text" ? (
                <Textarea
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    rows={12}
                    className="min-h-48"
                    aria-label={t("catalog.input")}
                    placeholder={t("catalog.input")}
                />
            ) : null}
            {spec.fields?.map((field) => (
                <div key={field.id} className="space-y-2">
                    <Label htmlFor={`catalog-${field.id}`}>{localizedToolName(locale, field.label)}</Label>
                    {field.type === "select" && field.options?.length ? (
                        <select
                            id={`catalog-${field.id}`}
                            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
                            value={fields[field.id] ?? field.options[0]}
                            onChange={(event) => setField(field.id, event.target.value)}
                        >
                            {field.options.map((option) => (
                                <option key={option} value={option}>
                                    {localizedToolName(locale, option)}
                                </option>
                            ))}
                        </select>
                    ) : (
                        <Input
                            id={`catalog-${field.id}`}
                            type={field.type === "number" ? "number" : "text"}
                            placeholder={field.placeholder}
                            value={fields[field.id] ?? ""}
                            onChange={(event) => setField(field.id, event.target.value)}
                        />
                    )}
                </div>
            ))}
            {spec.ui === "files" && spec.op === "pdf" && !spec.fields?.some((field) => field.id === "text") ? (
                <Textarea
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    rows={3}
                    placeholder={t("catalog.optionalText")}
                    aria-label={t("catalog.optionalText")}
                />
            ) : null}
            <Button type="button" disabled={busy || !canRun} onClick={() => void run()}>
                <Download className="size-4" />
                {busy ? t("catalog.working") : t("catalog.run")}
            </Button>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
            {resultText ? (
                <Textarea readOnly value={resultText} rows={10} aria-label={t("catalog.result")} />
            ) : null}
        </div>
    );
}
