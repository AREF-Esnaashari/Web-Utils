"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, History, Loader2, Plus, Send, Square, Trash2, Waypoints } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import {
    type ApiRequest,
    type BodyType,
    type HttpMethod,
    type KeyValue,
    HTTP_METHODS,
    buildRequest,
    formatBytes,
    methodAllowsBody,
    paramsFromUrl,
    prettyBody,
    statusTone,
    toCurl,
} from "@/lib/api-client";

interface ApiResponse {
    status: number;
    statusText: string;
    timeMs: number;
    size: number;
    headers: [string, string][];
    body: string;
    language: "json" | "text";
}

const HISTORY_KEY = "webutils.api-client.history";
const HISTORY_LIMIT = 20;
const emptyRow = (): KeyValue => ({ key: "", value: "", enabled: true });

const DEFAULT_REQUEST: ApiRequest = {
    method: "GET",
    url: "https://jsonplaceholder.typicode.com/todos/1",
    params: [emptyRow()],
    headers: [{ key: "Accept", value: "application/json", enabled: true }, emptyRow()],
    bodyType: "json",
    body: '{\n  "title": "Hello",\n  "completed": false\n}',
};

const METHOD_COLORS: Record<HttpMethod, string> = {
    GET: "text-emerald-600 dark:text-emerald-400",
    POST: "text-amber-600 dark:text-amber-400",
    PUT: "text-sky-600 dark:text-sky-400",
    PATCH: "text-violet-600 dark:text-violet-400",
    DELETE: "text-rose-600 dark:text-rose-400",
    HEAD: "text-muted-foreground",
    OPTIONS: "text-muted-foreground",
};

const TONE_CLASSES: Record<ReturnType<typeof statusTone>, string> = {
    success: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    redirect: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
    "client-error": "bg-amber-500/15 text-amber-700 dark:text-amber-300",
    "server-error": "bg-rose-500/15 text-rose-700 dark:text-rose-300",
    info: "bg-muted text-muted-foreground",
};

function KeyValueEditor({
    rows,
    onChange,
    keyPlaceholder,
}: {
    rows: KeyValue[];
    onChange: (rows: KeyValue[]) => void;
    keyPlaceholder: string;
}) {
    const update = (i: number, patch: Partial<KeyValue>) => {
        const next = rows.map((r, j) => (j === i ? { ...r, ...patch } : r));
        // Always keep one blank row at the end to type into.
        const last = next[next.length - 1];
        if (last && (last.key !== "" || last.value !== "")) next.push(emptyRow());
        onChange(next);
    };
    const remove = (i: number) => {
        const next = rows.filter((_, j) => j !== i);
        onChange(next.length ? next : [emptyRow()]);
    };

    return (
        <div className="space-y-2">
            {rows.map((row, i) => (
                <div key={i} className="flex items-center gap-2">
                    <Checkbox
                        checked={row.enabled}
                        onCheckedChange={(v) => update(i, { enabled: v === true })}
                        aria-label={`Include row ${i + 1}`}
                    />
                    <Input
                        value={row.key}
                        placeholder={keyPlaceholder}
                        onChange={(e) => update(i, { key: e.target.value })}
                        className="h-9 font-mono text-xs"
                        aria-label={`${keyPlaceholder} ${i + 1}`}
                    />
                    <Input
                        value={row.value}
                        placeholder="Value"
                        onChange={(e) => update(i, { value: e.target.value })}
                        className="h-9 font-mono text-xs"
                        aria-label={`Value ${i + 1}`}
                    />
                    <Button variant="ghost" size="icon" className="size-9 shrink-0" onClick={() => remove(i)} aria-label={`Remove row ${i + 1}`}>
                        <Trash2 className="size-4" />
                    </Button>
                </div>
            ))}
            <Button variant="outline" size="sm" className="gap-1" onClick={() => onChange([...rows, emptyRow()])}>
                <Plus className="size-3" /> Add row
            </Button>
        </div>
    );
}

function useCopy() {
    const [copied, setCopied] = useState<string | null>(null);
    const copy = useCallback((id: string, text: string) => {
        void navigator.clipboard.writeText(text).then(() => {
            setCopied(id);
            setTimeout(() => setCopied((c) => (c === id ? null : c)), 1500);
        });
    }, []);
    return { copied, copy };
}

export function ApiClientPage() {
    const [req, setReq] = useState<ApiRequest>(DEFAULT_REQUEST);
    const [response, setResponse] = useState<ApiResponse | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [history, setHistory] = useState<ApiRequest[]>([]);
    const abortRef = useRef<AbortController | null>(null);
    const { copied, copy } = useCopy();

    useEffect(() => {
        try {
            const saved = localStorage.getItem(HISTORY_KEY);
            if (saved) setHistory(JSON.parse(saved));
        } catch {
            // Corrupt or blocked storage: start with an empty history.
        }
    }, []);

    const patch = (p: Partial<ApiRequest>) => setReq((r) => ({ ...r, ...p }));

    const send = useCallback(async () => {
        setError(null);
        let built;
        try {
            built = buildRequest(req);
        } catch (e) {
            setError((e as Error).message);
            return;
        }

        abortRef.current?.abort();
        const controller = new AbortController();
        abortRef.current = controller;
        setLoading(true);
        const started = performance.now();
        try {
            const res = await fetch(built.url, { ...built.init, signal: controller.signal });
            const buf = await res.arrayBuffer();
            const text = new TextDecoder().decode(buf);
            const pretty = prettyBody(text, res.headers.get("content-type"));
            setResponse({
                status: res.status,
                statusText: res.statusText,
                timeMs: Math.round(performance.now() - started),
                size: buf.byteLength,
                headers: [...res.headers.entries()],
                body: pretty.text,
                language: pretty.language,
            });
            setHistory((h) => {
                const next = [req, ...h.filter((x) => !(x.method === req.method && x.url === req.url))].slice(0, HISTORY_LIMIT);
                try {
                    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
                } catch {
                    // Storage full or blocked; history just isn't persisted.
                }
                return next;
            });
        } catch (e) {
            if ((e as Error).name === "AbortError") {
                setError("Request cancelled.");
            } else {
                setResponse(null);
                setError(
                    "The request failed before a response arrived. The usual cause is that the server does not allow " +
                        "cross-origin (CORS) requests from a browser, or that it is unreachable. The request is sent " +
                        "directly from your browser, so servers that need CORS headers will block it here even when " +
                        "it works from cURL.",
                );
            }
        } finally {
            setLoading(false);
            if (abortRef.current === controller) abortRef.current = null;
        }
    }, [req]);

    // Ctrl/Cmd+Enter sends from anywhere on the page.
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                e.preventDefault();
                void send();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [send]);

    let curl = "";
    try {
        curl = toCurl(req);
    } catch {
        curl = "";
    }

    const onUrlPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        const pasted = e.clipboardData.getData("text");
        if (!pasted.includes("?")) return;
        const { base, params } = paramsFromUrl(pasted);
        if (params.length === 0) return;
        e.preventDefault();
        patch({ url: base, params: [...params, emptyRow()] });
    };

    const bodyAllowed = methodAllowsBody(req.method);

    return (
        <div className="flex h-full w-full flex-col overflow-auto bg-background custom-scrollbar">
            <div className="mx-auto w-full max-w-6xl flex-1 space-y-6 p-4 md:p-6">
                <header className="space-y-1">
                    <h1 className="flex items-center gap-3 text-2xl font-black tracking-tight md:text-3xl">
                        <Waypoints className="size-7 text-primary" /> API Client
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Send GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS requests straight from your browser and inspect the
                        response. Nothing goes through a proxy. Press <kbd className="rounded border px-1 text-xs">Ctrl</kbd>+
                        <kbd className="rounded border px-1 text-xs">Enter</kbd> to send.
                    </p>
                </header>

                <form
                    className="flex flex-col gap-2 sm:flex-row"
                    onSubmit={(e) => {
                        e.preventDefault();
                        void send();
                    }}
                >
                    <Select value={req.method} onValueChange={(v) => patch({ method: v as HttpMethod })}>
                        <SelectTrigger className={cn("h-11 w-full font-mono font-bold sm:w-32", METHOD_COLORS[req.method])} aria-label="HTTP method">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {HTTP_METHODS.map((m) => (
                                <SelectItem key={m} value={m} className={cn("font-mono font-bold", METHOD_COLORS[m])}>
                                    {m}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Input
                        value={req.url}
                        onChange={(e) => patch({ url: e.target.value })}
                        onPaste={onUrlPaste}
                        placeholder="https://api.example.com/resource"
                        className="h-11 flex-1 font-mono text-sm"
                        aria-label="Request URL"
                        spellCheck={false}
                    />
                    {loading ? (
                        <Button type="button" variant="secondary" className="h-11 gap-2 px-6" onClick={() => abortRef.current?.abort()}>
                            <Square className="size-4" /> Cancel
                        </Button>
                    ) : (
                        <Button type="submit" className="h-11 gap-2 px-6 font-bold">
                            <Send className="size-4" /> Send
                        </Button>
                    )}
                </form>

                <div className="grid gap-6 lg:grid-cols-2">
                    <section aria-label="Request" className="min-w-0 rounded-xl border bg-card p-4">
                        <Tabs defaultValue="params">
                            <TabsList className="w-full justify-start overflow-x-auto">
                                <TabsTrigger value="params">Params</TabsTrigger>
                                <TabsTrigger value="headers">Headers</TabsTrigger>
                                <TabsTrigger value="body">Body</TabsTrigger>
                                <TabsTrigger value="curl">cURL</TabsTrigger>
                                <TabsTrigger value="history" className="gap-1">
                                    <History className="size-3" /> History
                                </TabsTrigger>
                            </TabsList>
                            <TabsContent value="params" className="pt-3">
                                <KeyValueEditor rows={req.params} onChange={(params) => patch({ params })} keyPlaceholder="Query param" />
                            </TabsContent>
                            <TabsContent value="headers" className="pt-3">
                                <KeyValueEditor rows={req.headers} onChange={(headers) => patch({ headers })} keyPlaceholder="Header" />
                            </TabsContent>
                            <TabsContent value="body" className="space-y-3 pt-3">
                                {!bodyAllowed && (
                                    <p className="rounded-md bg-muted p-2 text-xs text-muted-foreground">
                                        {req.method} requests don&apos;t send a body. Switch the method to POST, PUT, PATCH or DELETE.
                                    </p>
                                )}
                                <Select value={req.bodyType} onValueChange={(v) => patch({ bodyType: v as BodyType })} disabled={!bodyAllowed}>
                                    <SelectTrigger className="h-9 w-48" aria-label="Body type">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="none">No body</SelectItem>
                                        <SelectItem value="json">JSON</SelectItem>
                                        <SelectItem value="text">Plain text</SelectItem>
                                        <SelectItem value="form">Form (key=value per line)</SelectItem>
                                    </SelectContent>
                                </Select>
                                {req.bodyType !== "none" && (
                                    <Textarea
                                        value={req.body}
                                        onChange={(e) => patch({ body: e.target.value })}
                                        disabled={!bodyAllowed}
                                        className="min-h-48 font-mono text-xs"
                                        spellCheck={false}
                                        aria-label="Request body"
                                    />
                                )}
                            </TabsContent>
                            <TabsContent value="curl" className="space-y-2 pt-3">
                                <pre className="max-h-80 overflow-auto rounded-md bg-muted p-3 font-mono text-xs whitespace-pre-wrap break-all">
                                    {curl || "Enter a valid URL to see the cURL command."}
                                </pre>
                                <Button variant="outline" size="sm" className="gap-1" disabled={!curl} onClick={() => copy("curl", curl)}>
                                    {copied === "curl" ? <Check className="size-3" /> : <Copy className="size-3" />} Copy cURL
                                </Button>
                            </TabsContent>
                            <TabsContent value="history" className="pt-3">
                                {history.length === 0 ? (
                                    <p className="text-sm text-muted-foreground">Requests you send are listed here. They are stored only in this browser.</p>
                                ) : (
                                    <ul className="divide-y rounded-md border">
                                        {history.map((h, i) => (
                                            <li key={i}>
                                                <button
                                                    type="button"
                                                    onClick={() => setReq(h)}
                                                    className="flex w-full items-center gap-3 px-3 py-2 text-left text-xs hover:bg-muted"
                                                >
                                                    <span className={cn("w-14 font-mono font-bold", METHOD_COLORS[h.method])}>{h.method}</span>
                                                    <span className="truncate font-mono">{h.url}</span>
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {history.length > 0 && (
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="mt-2 gap-1"
                                        onClick={() => {
                                            setHistory([]);
                                            localStorage.removeItem(HISTORY_KEY);
                                        }}
                                    >
                                        <Trash2 className="size-3" /> Clear history
                                    </Button>
                                )}
                            </TabsContent>
                        </Tabs>
                    </section>

                    <section aria-label="Response" aria-live="polite" className="min-w-0 rounded-xl border bg-card p-4">
                        {loading && (
                            <div className="flex h-40 items-center justify-center gap-2 text-sm text-muted-foreground">
                                <Loader2 className="size-4 animate-spin" /> Waiting for the response…
                            </div>
                        )}
                        {!loading && error && <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
                        {!loading && !error && !response && (
                            <p className="flex h-40 items-center justify-center text-center text-sm text-muted-foreground">
                                Press Send to see the status, timing, headers and body here.
                            </p>
                        )}
                        {!loading && response && (
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                                    <span className={cn("rounded px-2 py-1 font-mono", TONE_CLASSES[statusTone(response.status)])}>
                                        {response.status} {response.statusText}
                                    </span>
                                    <span className="rounded bg-muted px-2 py-1">{response.timeMs} ms</span>
                                    <span className="rounded bg-muted px-2 py-1">{formatBytes(response.size)}</span>
                                </div>
                                <Tabs defaultValue="body">
                                    <TabsList>
                                        <TabsTrigger value="body">Body</TabsTrigger>
                                        <TabsTrigger value="headers">Headers ({response.headers.length})</TabsTrigger>
                                    </TabsList>
                                    <TabsContent value="body" className="space-y-2 pt-3">
                                        <pre className="max-h-[28rem] overflow-auto rounded-md bg-muted p-3 font-mono text-xs whitespace-pre-wrap break-all">
                                            {response.body || "(empty body)"}
                                        </pre>
                                        <Button variant="outline" size="sm" className="gap-1" onClick={() => copy("body", response.body)}>
                                            {copied === "body" ? <Check className="size-3" /> : <Copy className="size-3" />} Copy body
                                        </Button>
                                    </TabsContent>
                                    <TabsContent value="headers" className="pt-3">
                                        <table className="w-full text-left font-mono text-xs">
                                            <tbody className="divide-y">
                                                {response.headers.map(([k, v]) => (
                                                    <tr key={k}>
                                                        <th scope="row" className="py-1 pr-3 align-top font-semibold">{k}</th>
                                                        <td className="py-1 break-all">{v}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                        <p className="mt-2 text-xs text-muted-foreground">
                                            Browsers only expose headers the server lists in Access-Control-Expose-Headers.
                                        </p>
                                    </TabsContent>
                                </Tabs>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}
