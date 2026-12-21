"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { ArrowLeftRight, Check, Copy, Download, RotateCcw } from "lucide-react";
import { ToolAdRail } from "@/components/ads/tool-ad-rail";
import { ToolColumnAd } from "@/components/ads/tool-column-ad";
import { useI18n } from "@/components/layout/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    convertIpAddress,
    formatIpConversionReport,
    type IpInputMode,
} from "@/lib/ip-address-converter";

const INPUT_MODES: { value: IpInputMode; label: string }[] = [
    { value: "auto", label: "Auto-detect" },
    { value: "ipv4-dotted", label: "IPv4 dotted decimal" },
    { value: "ipv4-decimal", label: "IPv4 decimal integer" },
    { value: "ipv4-hex", label: "IPv4 hexadecimal" },
    { value: "ipv4-binary", label: "IPv4 binary" },
    { value: "ipv4-octal", label: "IPv4 octal" },
    { value: "ipv6", label: "IPv6 address" },
    { value: "ipv6-decimal", label: "IPv6 decimal integer" },
    { value: "ipv6-hex", label: "IPv6 hexadecimal" },
];

const EXAMPLES: { label: string; value: string; mode: IpInputMode }[] = [
    { label: "192.168.1.1", value: "192.168.1.1", mode: "auto" },
    { label: "3232235777", value: "3232235777", mode: "auto" },
    { label: "0xc0a80101", value: "0xc0a80101", mode: "auto" },
    { label: "2001:db8::1", value: "2001:db8::1", mode: "auto" },
    { label: "::ffff:192.0.2.128", value: "::ffff:192.0.2.128", mode: "auto" },
];

const TOOL_NAME = "IP Address Converter";
const TOOL_DESCRIPTION =
    "Convert IPv4 and IPv6 addresses between dotted decimal, integer, hexadecimal, binary, octal, reverse DNS PTR and IPv4-mapped IPv6 forms. Everything runs locally in your browser.";

export function IpAddressConverterPage({ help }: { help?: ReactNode }) {
    const { toolName, toolDescription } = useI18n();
    const [input, setInput] = useState("192.168.1.1");
    const [mode, setMode] = useState<IpInputMode>("auto");
    const [copiedKey, setCopiedKey] = useState<string | null>(null);
    const [copyError, setCopyError] = useState<string | null>(null);

    const outcome = useMemo(() => {
        if (!input.trim()) {
            return { result: null, error: null, report: "" };
        }
        try {
            const result = convertIpAddress(input, mode);
            const report = formatIpConversionReport(input, mode);
            return { result, error: null, report };
        } catch (err) {
            return {
                result: null,
                error: err instanceof Error ? err.message : "Unable to convert this IP address.",
                report: "",
            };
        }
    }, [input, mode]);

    const copyText = async (value: string, key: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopyError(null);
            setCopiedKey(key);
            window.setTimeout(() => {
                setCopiedKey((current) => (current === key ? null : current));
            }, 1800);
        } catch {
            setCopyError("Could not copy — your browser blocked clipboard access. Select the value and copy it manually.");
        }
    };

    const downloadReport = () => {
        if (!outcome.report) return;
        const url = URL.createObjectURL(new Blob([outcome.report], { type: "text/plain;charset=utf-8" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = "ip-address-conversion.txt";
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="h-full w-full overflow-y-auto bg-background custom-scrollbar">
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,48rem)_minmax(0,1fr)]">
                <div className="col-start-2 row-start-1 flex min-w-0 w-full flex-col gap-6 p-4 sm:p-6 md:p-8">
                    <header className="space-y-2">
                        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                            {toolName({ name: TOOL_NAME })}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {toolDescription({ name: TOOL_NAME, description: TOOL_DESCRIPTION })}
                        </p>
                    </header>

                    <div className="rounded-xl border bg-card p-4 shadow-sm sm:p-5 md:p-6">
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_220px]">
                                <div className="min-w-0 space-y-2">
                                    <Label htmlFor="ip-converter-input">IP address or integer value</Label>
                                    <Input
                                        id="ip-converter-input"
                                        value={input}
                                        onChange={(event) => setInput(event.target.value)}
                                        placeholder="192.168.1.1, 3232235777, 0xc0a80101, or 2001:db8::1"
                                        className="font-mono"
                                        autoComplete="off"
                                        spellCheck={false}
                                    />
                                </div>
                                <div className="min-w-0 space-y-2">
                                    <Label htmlFor="ip-converter-mode">Input format</Label>
                                    <select
                                        id="ip-converter-mode"
                                        value={mode}
                                        onChange={(event) => setMode(event.target.value as IpInputMode)}
                                        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        {INPUT_MODES.map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs text-muted-foreground">Examples:</span>
                                {EXAMPLES.map((example) => (
                                    <Button
                                        key={example.label}
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="h-7 max-w-full font-mono text-xs"
                                        onClick={() => {
                                            setInput(example.value);
                                            setMode(example.mode);
                                            setCopyError(null);
                                        }}
                                    >
                                        <span className="truncate">{example.label}</span>
                                    </Button>
                                ))}
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="ml-auto h-7 text-xs"
                                    onClick={() => {
                                        setInput("");
                                        setMode("auto");
                                        setCopyError(null);
                                    }}
                                >
                                    <RotateCcw className="size-3.5" aria-hidden />
                                    Clear
                                </Button>
                            </div>
                        </div>

                        {outcome.error ? (
                            <p role="alert" className="mt-5 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                                {outcome.error}
                            </p>
                        ) : null}

                        {copyError ? (
                            <p role="alert" className="mt-3 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                                {copyError}
                            </p>
                        ) : null}

                        {!outcome.error && !outcome.result ? (
                            <div className="mt-5 rounded-xl border border-dashed p-6 text-center sm:p-8">
                                <ArrowLeftRight className="mx-auto size-8 text-muted-foreground" aria-hidden />
                                <p className="mt-2 font-semibold">Enter an IP address to convert</p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Supports IPv4 dotted decimal, decimal integer, hex, binary and octal, plus compressed, expanded, integer and hex IPv6 formats.
                                </p>
                            </div>
                        ) : null}

                        {outcome.result ? (
                            <div aria-live="polite" className="mt-5 space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex flex-wrap items-center gap-2 text-sm">
                                        <span className="rounded-full border bg-muted/50 px-2.5 py-0.5 text-xs font-medium">
                                            {outcome.result.version}
                                        </span>
                                        <span className="text-muted-foreground">
                                            Detected:{" "}
                                            <span className="font-medium text-foreground">
                                                {outcome.result.detectedFormat}
                                            </span>
                                        </span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => void copyText(outcome.report, "all")}
                                        >
                                            {copiedKey === "all" ? (
                                                <Check className="size-4" aria-hidden />
                                            ) : (
                                                <Copy className="size-4" aria-hidden />
                                            )}
                                            {copiedKey === "all" ? "Copied" : "Copy all"}
                                        </Button>
                                        <Button type="button" variant="outline" size="sm" onClick={downloadReport}>
                                            <Download className="size-4" aria-hidden />
                                            Download .txt
                                        </Button>
                                    </div>
                                </div>

                                <dl className="divide-y rounded-xl border">
                                    {outcome.result.fields.map((item) => (
                                        <div
                                            key={item.label}
                                            className="flex flex-col gap-2 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-4"
                                        >
                                            <div className="min-w-0 flex-1">
                                                <dt className="text-xs font-medium text-muted-foreground">
                                                    {item.label}
                                                </dt>
                                                <dd
                                                    className={`mt-0.5 break-all text-sm font-medium ${item.mono ? "font-mono" : ""}`}
                                                >
                                                    {item.value}
                                                </dd>
                                            </div>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                className="self-start sm:self-center"
                                                aria-label={`Copy ${item.label}`}
                                                onClick={() => void copyText(item.value, item.label)}
                                            >
                                                {copiedKey === item.label ? (
                                                    <Check className="size-4" aria-hidden />
                                                ) : (
                                                    <Copy className="size-4" aria-hidden />
                                                )}
                                                {copiedKey === item.label ? "Copied" : "Copy"}
                                            </Button>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        ) : null}
                    </div>

                    <ToolColumnAd />
                </div>
                <ToolAdRail />
            </div>

            {help}
        </div>
    );
}
