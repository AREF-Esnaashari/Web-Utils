"use client";

import { useState } from "react";
import { ArrowLeftRight, Check, Copy, Download, Network } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ToolFrame } from "@/components/tool-kit/frame";
import { ipRangeToCidr } from "@/lib/tools/developer";

const EXAMPLE_START = "192.168.1.10";
const EXAMPLE_END = "192.168.1.40";

function addressCount(cidr: string): string {
    const prefix = Number(cidr.split("/")[1]);
    if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) return "";
    return `${(2 ** (32 - prefix)).toLocaleString()} addresses`;
}

export function IpRangeToCidrPage() {
    const [startIp, setStartIp] = useState("");
    const [endIp, setEndIp] = useState("");
    const [results, setResults] = useState<string[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState<string | null>(null);

    const convert = async () => {
        setCopied(null);
        if (!startIp.trim() || !endIp.trim()) {
            setError("Enter both a start IP and an end IP, for example 192.168.1.0 to 192.168.1.255.");
            setResults([]);
            return;
        }
        const output = await ipRangeToCidr(`${startIp.trim()}-${endIp.trim()}`);
        if (output.startsWith("Error:")) {
            setError(output.slice("Error:".length).trim());
            setResults([]);
            return;
        }
        setError(null);
        setResults(output.split("\n").filter(Boolean));
    };

    const copyText = async (value: string, key: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(key);
        } catch {
            setError("Could not copy — your browser blocked clipboard access. Select the CIDR block and copy it manually.");
        }
    };

    const downloadResults = () => {
        const url = URL.createObjectURL(new Blob([results.join("\n")], { type: "text/plain" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = "cidr-blocks.txt";
        link.click();
        URL.revokeObjectURL(url);
    };

    const useExample = () => {
        setStartIp(EXAMPLE_START);
        setEndIp(EXAMPLE_END);
        setError(null);
        setResults([]);
        setCopied(null);
    };

    return (
        <ToolFrame
            name="IP Range To CIDR"
            description="Convert an IPv4 start–end range into the smallest set of CIDR blocks that covers it. Addresses are processed in this tab and never uploaded."
        >
            <form
                className="space-y-4"
                onSubmit={(event) => {
                    event.preventDefault();
                    void convert();
                }}
            >
                <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
                    <div className="space-y-2">
                        <Label htmlFor="ip-range-start">Start IP address</Label>
                        <Input
                            id="ip-range-start"
                            value={startIp}
                            onChange={(event) => setStartIp(event.target.value)}
                            placeholder="192.168.1.0"
                            inputMode="decimal"
                            autoComplete="off"
                            spellCheck={false}
                        />
                    </div>
                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Swap start and end IP addresses"
                        title="Swap start and end"
                        onClick={() => {
                            setStartIp(endIp);
                            setEndIp(startIp);
                        }}
                    >
                        <ArrowLeftRight className="size-4" aria-hidden />
                    </Button>
                    <div className="space-y-2">
                        <Label htmlFor="ip-range-end">End IP address</Label>
                        <Input
                            id="ip-range-end"
                            value={endIp}
                            onChange={(event) => setEndIp(event.target.value)}
                            placeholder="192.168.1.255"
                            inputMode="decimal"
                            autoComplete="off"
                            spellCheck={false}
                        />
                    </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <Button type="submit">
                        <Network className="size-4" aria-hidden />
                        Convert to CIDR
                    </Button>
                    <Button type="button" variant="outline" onClick={useExample}>
                        Use example range
                    </Button>
                </div>
            </form>

            {error ? (
                <p role="alert" className="mt-5 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                    {error}
                </p>
            ) : null}

            {!error && results.length === 0 ? (
                <div className="mt-5 rounded-xl border border-dashed p-8 text-center">
                    <Network className="mx-auto size-8 text-muted-foreground" aria-hidden />
                    <p className="mt-2 font-semibold">No CIDR blocks yet</p>
                    <p className="text-sm text-muted-foreground">
                        Enter a start and end IPv4 address above, then choose Convert to CIDR. For example,{" "}
                        {EXAMPLE_START} to {EXAMPLE_END} becomes a small set of blocks such as /28 and /29.
                    </p>
                </div>
            ) : null}

            {results.length > 0 ? (
                <div aria-live="polite" className="mt-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-medium">
                            {results.length} CIDR {results.length === 1 ? "block" : "blocks"}
                        </p>
                        <div className="flex gap-2">
                            <Button type="button" variant="outline" size="sm" onClick={() => void copyText(results.join("\n"), "all")}>
                                {copied === "all" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                                {copied === "all" ? "Copied" : "Copy all"}
                            </Button>
                            <Button type="button" variant="outline" size="sm" onClick={downloadResults}>
                                <Download className="size-4" aria-hidden />
                                Download .txt
                            </Button>
                        </div>
                    </div>
                    <ul className="divide-y rounded-xl border">
                        {results.map((cidr) => (
                            <li key={cidr} className="flex items-center justify-between gap-3 px-4 py-2.5">
                                <span className="min-w-0">
                                    <span className="block truncate font-mono text-sm font-medium">{cidr}</span>
                                    <span className="block text-xs text-muted-foreground">{addressCount(cidr)}</span>
                                </span>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    aria-label={`Copy ${cidr}`}
                                    onClick={() => void copyText(cidr, cidr)}
                                >
                                    {copied === cidr ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                                    {copied === cidr ? "Copied" : "Copy"}
                                </Button>
                            </li>
                        ))}
                    </ul>
                </div>
            ) : null}
        </ToolFrame>
    );
}
