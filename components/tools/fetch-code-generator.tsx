"use client";

import { useState } from "react";
import { Check, Copy, Download, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { downloadBytes } from "@/lib/download";
import { ToolFrame } from "@/components/tool-kit/frame";
import { fetchCodeGenerator } from "@/lib/tools/developer";

const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"] as const;

export function FetchCodeGeneratorPage() {
    const [url, setUrl] = useState("");
    const [method, setMethod] = useState<string>(METHODS[0]);
    const [headers, setHeaders] = useState("");
    const [body, setBody] = useState("");
    const [result, setResult] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [copied, setCopied] = useState(false);

    const generate = async () => {
        setError(null);
        setBusy(true);
        try {
            setResult(await fetchCodeGenerator(url, { method, headers, body }));
        } catch (caught) {
            setResult("");
            setError(caught instanceof Error ? caught.message : "Could not generate fetch code.");
        } finally {
            setBusy(false);
        }
    };

    const copy = async () => {
        if (!result) return;
        await navigator.clipboard.writeText(result);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    const download = () => {
        if (!result) return;
        downloadBytes(new TextEncoder().encode(result), "fetch-code.js", "text/javascript");
    };

    return (
        <ToolFrame
            name="Fetch Code Generator"
            description="Build a JavaScript fetch() request from a URL, method, headers and body."
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="fetch-url">URL</Label>
                    <Input
                        id="fetch-url"
                        type="url"
                        inputMode="url"
                        placeholder="https://api.example.com/users"
                        value={url}
                        onChange={(event) => setUrl(event.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="fetch-method">Method</Label>
                    <Select value={method} onValueChange={setMethod}>
                        <SelectTrigger id="fetch-method" className="w-full">
                            <SelectValue placeholder="GET" />
                        </SelectTrigger>
                        <SelectContent>
                            {METHODS.map((option) => (
                                <SelectItem key={option} value={option}>
                                    {option}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="fetch-headers">Headers</Label>
                    <Textarea
                        id="fetch-headers"
                        rows={3}
                        placeholder={"Content-Type: application/json\nAuthorization: Bearer token"}
                        value={headers}
                        onChange={(event) => setHeaders(event.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">One header per line, as `Name: value`.</p>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="fetch-body">Body</Label>
                    <Textarea
                        id="fetch-body"
                        rows={4}
                        placeholder={'{"name": "web utils"}'}
                        value={body}
                        onChange={(event) => setBody(event.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">JSON is sent with JSON.stringify; anything else is sent as text. Leave it empty for GET.</p>
                </div>
                <Button type="button" disabled={busy} onClick={() => void generate()}>
                    <Play className="size-4" />
                    {busy ? "Generating…" : "Generate code"}
                </Button>
                {error ? <p className="text-sm text-destructive">{error}</p> : null}
                {result ? (
                    <div className="space-y-2">
                        <div className="flex flex-wrap gap-2">
                            <Button type="button" variant="outline" size="sm" onClick={() => void copy()}>
                                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                                {copied ? "Copied" : "Copy"}
                            </Button>
                            <Button type="button" variant="outline" size="sm" onClick={download}>
                                <Download className="size-4" />
                                Download .js
                            </Button>
                        </div>
                        <Textarea readOnly value={result} rows={10} aria-label="Generated fetch code" />
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
