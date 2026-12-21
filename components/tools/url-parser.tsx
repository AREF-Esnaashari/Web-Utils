"use client";

import { useMemo, useRef, useState } from "react";
import { AlertTriangle, Check, Copy, Download, Link2, Trash2 } from "lucide-react";
import { downloadBytes } from "@/lib/download";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
    DEFAULT_URL_PARSER_OPTIONS,
    MAX_URL_LENGTH,
    URL_PARSER_SAMPLES,
    formatParsedUrlJson,
    formatParsedUrlReport,
    parseUrl,
    rebuildUrlWithQueryParams,
    type UrlSchemeMode,
} from "@/lib/url-parser";

interface FieldCard {
    id: string;
    label: string;
    value: string;
    note?: string;
}

export function UrlParserPage() {
    const [input, setInput] = useState(URL_PARSER_SAMPLES[0].url);
    const [defaultScheme, setDefaultScheme] = useState<UrlSchemeMode>(DEFAULT_URL_PARSER_OPTIONS.defaultScheme);
    const [sortParams, setSortParams] = useState(DEFAULT_URL_PARSER_OPTIONS.sortParams);
    const [explicitError, setExplicitError] = useState<string | null>(null);
    const [copiedKey, setCopiedKey] = useState<string | null>(null);

    const copyTimerRef = useRef<number | null>(null);

    const parseOutcome = useMemo(() => {
        if (!input.trim()) {
            return { ok: false as const, empty: true, error: null };
        }
        try {
            const parsed = parseUrl(input, { defaultScheme, sortParams });
            return { ok: true as const, empty: false, parsed };
        } catch (caught) {
            return {
                ok: false as const,
                empty: false,
                error: caught instanceof Error ? caught.message : "Could not parse this URL.",
            };
        }
    }, [defaultScheme, input, sortParams]);

    const parsed = parseOutcome.ok ? parseOutcome.parsed : null;
    const activeError = explicitError ?? (parseOutcome.ok ? null : parseOutcome.error);

    const componentCards: FieldCard[] = useMemo(() => {
        if (!parsed) return [];
        const items: FieldCard[] = [
            { id: "protocol", label: "Protocol / Scheme", value: parsed.protocol, note: parsed.scheme },
            { id: "host", label: "Host", value: parsed.host || "—" },
            { id: "hostname", label: "Hostname", value: parsed.hostname || "—" },
            {
                id: "port",
                label: "Port",
                value: parsed.port || "(default)",
                note: parsed.effectivePort ? `Effective: ${parsed.effectivePort}` : undefined,
            },
            { id: "origin", label: "Origin", value: parsed.origin ?? "(opaque origin)" },
            { id: "pathname", label: "Pathname", value: parsed.pathname },
            { id: "search", label: "Query string", value: parsed.search || "(none)" },
            { id: "hash", label: "Hash / Fragment", value: parsed.hash || "(none)", note: parsed.fragment || undefined },
        ];
        if (parsed.username) {
            items.push({ id: "username", label: "Username", value: parsed.username });
        }
        return items;
    }, [parsed]);

    const triggerCopied = (key: string) => {
        setCopiedKey(key);
        if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 1800);
    };

    const copyValue = async (key: string, value: string) => {
        try {
            await navigator.clipboard.writeText(value);
            triggerCopied(key);
            setExplicitError(null);
        } catch {
            setExplicitError("Could not copy — clipboard access was blocked. Select the text and copy it manually.");
        }
    };

    const validateOnAction = () => {
        try {
            parseUrl(input, { defaultScheme, sortParams });
            setExplicitError(null);
            return true;
        } catch (caught) {
            setExplicitError(caught instanceof Error ? caught.message : "Enter a valid URL first.");
            return false;
        }
    };

    const downloadJson = () => {
        if (!parsed) {
            validateOnAction();
            return;
        }
        const json = formatParsedUrlJson(parsed);
        downloadBytes(new TextEncoder().encode(json), "parsed-url.json", "application/json;charset=utf-8");
    };

    const removeQueryParam = (removeIdx: number) => {
        if (!parsed) return;
        const remaining = parsed.queryParams.filter((item) => item.index !== removeIdx);
        setInput(rebuildUrlWithQueryParams(parsed, remaining));
        setExplicitError(null);
        setCopiedKey(null);
    };

    const clearInput = () => {
        setInput("");
        setExplicitError(null);
        setCopiedKey(null);
    };

    return (
        <ToolFrame
            name="URL Parser"
            description="Inspect any URL's scheme, host, port, path segments, query parameters, and hash fragment locally in your browser."
        >
            <div className="space-y-6">
                {/* Input box & sample presets */}
                <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <Label htmlFor="url-parser-input">URL to parse</Label>
                        <div className="flex flex-wrap items-center gap-1.5">
                            {URL_PARSER_SAMPLES.map((sample) => (
                                <Button
                                    key={sample.id}
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        setInput(sample.url);
                                        setExplicitError(null);
                                        setCopiedKey(null);
                                    }}
                                >
                                    {sample.label}
                                </Button>
                            ))}
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={clearInput}
                                disabled={!input}
                            >
                                <Trash2 className="mr-1.5 size-3.5" />
                                Clear
                            </Button>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row">
                        <Input
                            id="url-parser-input"
                            value={input}
                            maxLength={MAX_URL_LENGTH}
                            spellCheck={false}
                            placeholder="https://example.com:8443/api/users?role=admin#top"
                            className="font-mono text-sm"
                            onChange={(event) => {
                                setInput(event.target.value);
                                setExplicitError(null);
                                setCopiedKey(null);
                            }}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") validateOnAction();
                            }}
                        />
                        <Button type="button" onClick={validateOnAction} className="shrink-0">
                            <Link2 className="mr-1.5 size-4" />
                            Parse URL
                        </Button>
                    </div>
                </div>

                {/* Options row */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-y py-3">
                    <div className="flex items-center gap-2.5">
                        <Label htmlFor="url-parser-scheme" className="text-xs font-medium text-muted-foreground">
                            Scheme handling
                        </Label>
                        <Select
                            value={defaultScheme}
                            onValueChange={(value) => {
                                setDefaultScheme(value as UrlSchemeMode);
                                setExplicitError(null);
                            }}
                        >
                            <SelectTrigger id="url-parser-scheme" aria-label="Scheme handling" size="sm" className="w-48">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="https">Assume https:// if missing</SelectItem>
                                <SelectItem value="strict">Strict (require scheme)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <label className="flex cursor-pointer items-center gap-2 text-sm">
                        <Checkbox
                            id="url-parser-sort"
                            checked={sortParams}
                            onCheckedChange={(checked) => {
                                setSortParams(checked === true);
                                setExplicitError(null);
                            }}
                        />
                        <span>Sort query parameters by key</span>
                    </label>
                </div>

                {activeError ? (
                    <p
                        role="alert"
                        className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                    >
                        {activeError}
                    </p>
                ) : null}

                {parsed?.hasCredentials ? (
                    <div className="flex items-start gap-2.5 rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-300">
                        <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                        <span>
                            This URL embeds user credentials before the host. Avoid sharing URLs containing passwords or API tokens.
                        </span>
                    </div>
                ) : null}

                {/* Parsed output */}
                <div aria-live="polite" className="space-y-5">
                    {parsed ? (
                        <>
                            {/* Normalized URL & Exports */}
                            <div className="space-y-2 rounded-lg border bg-muted/20 p-3.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                            Normalized URL
                                        </span>
                                        {parsed.assumedScheme ? (
                                            <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                                                Added https://
                                            </span>
                                        ) : null}
                                    </div>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => void copyValue("href", parsed.normalizedHref)}
                                        >
                                            {copiedKey === "href" ? <Check className="mr-1.5 size-3.5" /> : <Copy className="mr-1.5 size-3.5" />}
                                            {copiedKey === "href" ? "Copied" : "Copy URL"}
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => void copyValue("report", formatParsedUrlReport(parsed))}
                                        >
                                            {copiedKey === "report" ? <Check className="mr-1.5 size-3.5" /> : <Copy className="mr-1.5 size-3.5" />}
                                            {copiedKey === "report" ? "Copied" : "Copy breakdown"}
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => void copyValue("json", formatParsedUrlJson(parsed))}
                                        >
                                            {copiedKey === "json" ? <Check className="mr-1.5 size-3.5" /> : <Copy className="mr-1.5 size-3.5" />}
                                            {copiedKey === "json" ? "Copied" : "Copy JSON"}
                                        </Button>
                                        <Button type="button" variant="outline" size="sm" onClick={downloadJson}>
                                            <Download className="mr-1.5 size-3.5" />
                                            Download JSON
                                        </Button>
                                    </div>
                                </div>
                                <p className="break-all font-mono text-xs text-foreground" data-testid="normalized-url">
                                    {parsed.normalizedHref}
                                </p>
                            </div>

                            {/* Component breakdown grid */}
                            <div className="grid gap-3 sm:grid-cols-2">
                                {componentCards.map((item) => {
                                    const canCopy = item.value !== "—" && !item.value.startsWith("(");
                                    return (
                                        <div key={item.id} className="rounded-lg border p-3">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                                    {item.label}
                                                </span>
                                                {canCopy ? (
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-6 px-1.5 text-[11px]"
                                                        aria-label={`Copy ${item.label}`}
                                                        onClick={() => void copyValue(item.id, item.value)}
                                                    >
                                                        {copiedKey === item.id ? (
                                                            <Check className="size-3" />
                                                        ) : (
                                                            <Copy className="size-3" />
                                                        )}
                                                    </Button>
                                                ) : null}
                                            </div>
                                            <p className="mt-1 break-all font-mono text-xs font-medium">{item.value}</p>
                                            {item.note ? (
                                                <p className="mt-0.5 truncate text-[11px] text-muted-foreground">{item.note}</p>
                                            ) : null}
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Path segments */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-semibold text-foreground">
                                        Path segments ({parsed.pathSegments.length})
                                    </span>
                                    {parsed.fileExtension ? (
                                        <span className="rounded border px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                                            .{parsed.fileExtension}
                                        </span>
                                    ) : null}
                                </div>
                                {parsed.pathSegments.length === 0 ? (
                                    <p className="text-xs text-muted-foreground">Root path (/) — no sub-segments.</p>
                                ) : (
                                    <div className="flex flex-wrap gap-1.5">
                                        {parsed.pathSegments.map((segment, index) => (
                                            <span
                                                key={`${index}-${segment}`}
                                                className="inline-flex items-center gap-1 rounded-md border bg-muted/30 px-2 py-1 font-mono text-xs"
                                            >
                                                <span className="text-[10px] text-muted-foreground">{index + 1}.</span>
                                                <span>{segment}</span>
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Query parameters table */}
                            <div className="space-y-2">
                                <span className="text-xs font-semibold text-foreground">
                                    Query parameters ({parsed.queryParams.length})
                                </span>
                                {parsed.queryParams.length === 0 ? (
                                    <p className="text-xs text-muted-foreground">No query parameters present.</p>
                                ) : (
                                    <div className="overflow-x-auto rounded-lg border">
                                        <table className="w-full border-collapse text-left text-xs">
                                            <thead>
                                                <tr className="border-b bg-muted/20 text-[10px] uppercase tracking-wider text-muted-foreground">
                                                    <th className="px-3 py-2 font-semibold">#</th>
                                                    <th className="px-3 py-2 font-semibold">Key</th>
                                                    <th className="px-3 py-2 font-semibold">Value</th>
                                                    <th className="px-3 py-2 text-right font-semibold">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {parsed.queryParams.map((param, rowIdx) => (
                                                    <tr key={`${param.index}-${param.rawKey}`} className="border-b last:border-b-0">
                                                        <td className="px-3 py-2 font-mono text-muted-foreground">{rowIdx + 1}</td>
                                                        <td className="px-3 py-2 font-mono font-medium">{param.key}</td>
                                                        <td className="max-w-xs break-all px-3 py-2 font-mono">
                                                            {param.value || (
                                                                <span className="italic text-muted-foreground">(empty)</span>
                                                            )}
                                                        </td>
                                                        <td className="px-3 py-2 text-right whitespace-nowrap">
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="sm"
                                                                className="h-7 px-2 text-[11px]"
                                                                aria-label={`Copy ${param.key} value`}
                                                                onClick={() => void copyValue(`param-${param.index}`, param.value)}
                                                            >
                                                                {copiedKey === `param-${param.index}` ? (
                                                                    <Check className="size-3.5" />
                                                                ) : (
                                                                    <Copy className="size-3.5" />
                                                                )}
                                                            </Button>
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="sm"
                                                                className="h-7 px-2 text-[11px] text-destructive"
                                                                aria-label={`Remove ${param.key}`}
                                                                onClick={() => removeQueryParam(param.index)}
                                                            >
                                                                <Trash2 className="size-3.5" />
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : !activeError ? (
                        <p className="text-sm text-muted-foreground">
                            Paste a URL above or pick a sample to inspect its components and query parameters.
                        </p>
                    ) : null}
                </div>
            </div>
        </ToolFrame>
    );
}
