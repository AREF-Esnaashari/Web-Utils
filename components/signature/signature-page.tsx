"use client";

import React, { useEffect, useState } from "react";
import { BadgeCheck, Check, Copy, Download, FileSignature, KeyRound, Loader2, ShieldAlert, ShieldCheck, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
    type SignatureAlgorithm,
    SIGNATURE_ALGORITHMS,
    generateKeyPair,
    isAlgorithmSupported,
    publicKeyFingerprint,
    signData,
    verifyData,
} from "@/lib/digital-signature";

const ALGS = Object.keys(SIGNATURE_ALGORITHMS) as SignatureAlgorithm[];

type DataSource = { kind: "text"; text: string } | { kind: "file"; file: File };

async function sourceBytes(src: DataSource): Promise<Uint8Array<ArrayBuffer>> {
    return src.kind === "text" ? new TextEncoder().encode(src.text) : new Uint8Array(await src.file.arrayBuffer());
}

function download(name: string, text: string) {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: name });
    a.click();
    URL.revokeObjectURL(url);
}

function CopyButton({ text, label }: { text: string; label: string }) {
    const [done, setDone] = useState(false);
    return (
        <Button
            variant="outline"
            size="sm"
            className="gap-1"
            disabled={!text}
            onClick={() =>
                void navigator.clipboard.writeText(text).then(() => {
                    setDone(true);
                    setTimeout(() => setDone(false), 1500);
                })
            }
        >
            {done ? <Check className="size-3" /> : <Copy className="size-3" />} {label}
        </Button>
    );
}

function PemField({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder: string }) {
    const id = label.toLowerCase().replace(/\s+/g, "-");
    return (
        <div className="space-y-1">
            <label htmlFor={id} className="text-xs font-semibold text-muted-foreground">{label}</label>
            <Textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="min-h-28 font-mono text-[11px]" spellCheck={false} />
        </div>
    );
}

function DataInput({ value, onChange }: { value: DataSource; onChange: (v: DataSource) => void }) {
    return (
        <div className="space-y-2">
            <div className="flex gap-2">
                <Button size="sm" variant={value.kind === "text" ? "secondary" : "outline"} onClick={() => onChange({ kind: "text", text: value.kind === "text" ? value.text : "" })}>
                    Text
                </Button>
                <label className={cn("inline-flex cursor-pointer items-center gap-1 rounded-md border px-3 text-sm", value.kind === "file" && "bg-secondary")}>
                    <Upload className="size-3" /> File
                    <input
                        type="file"
                        className="sr-only"
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) onChange({ kind: "file", file });
                        }}
                    />
                </label>
            </div>
            {value.kind === "text" ? (
                <Textarea value={value.text} onChange={(e) => onChange({ kind: "text", text: e.target.value })} className="min-h-28 text-sm" aria-label="Message to sign or verify" />
            ) : (
                <p className="rounded-md bg-muted p-3 text-sm">
                    <span className="font-semibold">{value.file.name}</span> · {value.file.size.toLocaleString()} bytes. The file is read in this tab only.
                </p>
            )}
        </div>
    );
}

export function SignaturePage() {
    const [alg, setAlg] = useState<SignatureAlgorithm>("ECDSA-P256");
    const [supported, setSupported] = useState<Record<string, boolean>>({});
    const [publicPem, setPublicPem] = useState("");
    const [privatePem, setPrivatePem] = useState("");
    const [fingerprint, setFingerprint] = useState("");
    const [data, setData] = useState<DataSource>({ kind: "text", text: "I approve invoice #1042 for $250." });
    const [signature, setSignature] = useState("");
    const [busy, setBusy] = useState<null | "keys" | "sign" | "verify">(null);
    const [error, setError] = useState<string | null>(null);
    const [verdict, setVerdict] = useState<null | boolean>(null);

    useEffect(() => {
        void Promise.all(ALGS.map(async (a) => [a, await isAlgorithmSupported(a)] as const)).then((r) => setSupported(Object.fromEntries(r)));
    }, []);

    useEffect(() => {
        let cancelled = false;
        if (!publicPem.trim()) {
            queueMicrotask(() => !cancelled && setFingerprint(""));
        } else {
            publicKeyFingerprint(publicPem).then(
                (fp) => !cancelled && setFingerprint(fp),
                () => !cancelled && setFingerprint(""),
            );
        }
        return () => {
            cancelled = true;
        };
    }, [publicPem]);

    const run = async (kind: "keys" | "sign" | "verify", fn: () => Promise<void>) => {
        setBusy(kind);
        setError(null);
        try {
            await fn();
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setBusy(null);
        }
    };

    const onGenerate = () =>
        run("keys", async () => {
            const pair = await generateKeyPair(alg);
            setPublicPem(pair.publicPem);
            setPrivatePem(pair.privatePem);
            setSignature("");
            setVerdict(null);
        });

    const onSign = () =>
        run("sign", async () => {
            if (!privatePem.trim()) throw new Error("Generate a key pair or paste a private key first (Keys tab).");
            setSignature(await signData(alg, privatePem, await sourceBytes(data)));
            setVerdict(null);
        });

    const onVerify = () =>
        run("verify", async () => {
            if (!publicPem.trim()) throw new Error("Paste the signer's public key first.");
            if (!signature.trim()) throw new Error("Paste the signature to check.");
            setVerdict(await verifyData(alg, publicPem, await sourceBytes(data), signature));
        });

    return (
        <div className="flex h-full w-full flex-col overflow-auto bg-background custom-scrollbar">
            <div className="mx-auto w-full max-w-4xl flex-1 space-y-6 p-4 md:p-6">
                <header className="space-y-1">
                    <h1 className="flex items-center gap-3 text-2xl font-black tracking-tight md:text-3xl">
                        <FileSignature className="size-7 text-primary" /> Digital Signature
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Create a key pair, sign a message or file, and let anyone verify it with your public key. Uses your
                        browser&apos;s Web Crypto API. Keys and files never leave this page.
                    </p>
                </header>

                <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm font-semibold">Algorithm</span>
                    <Select value={alg} onValueChange={(v) => { setAlg(v as SignatureAlgorithm); setVerdict(null); }}>
                        <SelectTrigger className="w-64" aria-label="Signature algorithm"><SelectValue /></SelectTrigger>
                        <SelectContent>
                            {ALGS.map((a) => (
                                <SelectItem key={a} value={a} disabled={supported[a] === false}>
                                    {SIGNATURE_ALGORITHMS[a].label}{supported[a] === false ? " (not supported in this browser)" : ""}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <Tabs defaultValue="keys" className="rounded-xl border bg-card p-4">
                    <TabsList>
                        <TabsTrigger value="keys" className="gap-1"><KeyRound className="size-3" /> 1. Keys</TabsTrigger>
                        <TabsTrigger value="sign" className="gap-1"><FileSignature className="size-3" /> 2. Sign</TabsTrigger>
                        <TabsTrigger value="verify" className="gap-1"><BadgeCheck className="size-3" /> 3. Verify</TabsTrigger>
                    </TabsList>

                    <TabsContent value="keys" className="space-y-4 pt-4">
                        <Button onClick={onGenerate} disabled={busy !== null} className="gap-2">
                            {busy === "keys" ? <Loader2 className="size-4 animate-spin" /> : <KeyRound className="size-4" />} Generate new key pair
                        </Button>
                        <PemField label="Public key (share this)" value={publicPem} onChange={setPublicPem} placeholder="-----BEGIN PUBLIC KEY-----" />
                        {fingerprint && <p className="break-all font-mono text-[11px] text-muted-foreground">SHA-256 fingerprint: {fingerprint}</p>}
                        <div className="flex flex-wrap gap-2">
                            <CopyButton text={publicPem} label="Copy public key" />
                            <Button variant="outline" size="sm" className="gap-1" disabled={!publicPem} onClick={() => download("public-key.pem", publicPem)}>
                                <Download className="size-3" /> public-key.pem
                            </Button>
                        </div>
                        <PemField label="Private key (keep secret)" value={privatePem} onChange={setPrivatePem} placeholder="-----BEGIN PRIVATE KEY-----" />
                        <div className="flex flex-wrap gap-2">
                            <CopyButton text={privatePem} label="Copy private key" />
                            <Button variant="outline" size="sm" className="gap-1" disabled={!privatePem} onClick={() => download("private-key.pem", privatePem)}>
                                <Download className="size-3" /> private-key.pem
                            </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Keys use standard PEM (SPKI for public, PKCS#8 for private), which OpenSSL and most libraries
                            read. ECDSA signatures are in the raw r‖s (IEEE P1363) form that Web Crypto produces. OpenSSL
                            expects DER-encoded ECDSA signatures instead. Ed25519 and RSA-PSS signatures need no conversion.
                        </p>
                    </TabsContent>

                    <TabsContent value="sign" className="space-y-4 pt-4">
                        <DataInput value={data} onChange={(d) => { setData(d); setSignature(""); }} />
                        <Button onClick={onSign} disabled={busy !== null} className="gap-2">
                            {busy === "sign" ? <Loader2 className="size-4 animate-spin" /> : <FileSignature className="size-4" />} Sign
                        </Button>
                        {signature && (
                            <div className="space-y-2">
                                <label htmlFor="sig-out" className="text-xs font-semibold text-muted-foreground">Signature (base64)</label>
                                <Textarea id="sig-out" readOnly value={signature} className="min-h-20 font-mono text-[11px]" />
                                <div className="flex gap-2">
                                    <CopyButton text={signature} label="Copy signature" />
                                    <Button variant="outline" size="sm" className="gap-1" onClick={() => download("signature.b64", signature)}>
                                        <Download className="size-3" /> signature.b64
                                    </Button>
                                </div>
                            </div>
                        )}
                    </TabsContent>

                    <TabsContent value="verify" className="space-y-4 pt-4">
                        <DataInput value={data} onChange={(d) => { setData(d); setVerdict(null); }} />
                        <PemField label="Signer's public key" value={publicPem} onChange={(v) => { setPublicPem(v); setVerdict(null); }} placeholder="-----BEGIN PUBLIC KEY-----" />
                        <div className="space-y-1">
                            <label htmlFor="sig-in" className="text-xs font-semibold text-muted-foreground">Signature (base64)</label>
                            <Textarea id="sig-in" value={signature} onChange={(e) => { setSignature(e.target.value); setVerdict(null); }} className="min-h-20 font-mono text-[11px]" spellCheck={false} />
                        </div>
                        <Button onClick={onVerify} disabled={busy !== null} className="gap-2">
                            {busy === "verify" ? <Loader2 className="size-4 animate-spin" /> : <BadgeCheck className="size-4" />} Verify
                        </Button>
                        <div aria-live="polite">
                            {verdict === true && (
                                <p className="flex items-center gap-2 rounded-md bg-emerald-500/15 p-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                                    <ShieldCheck className="size-5" /> Valid: this exact data was signed by the holder of this public key.
                                </p>
                            )}
                            {verdict === false && (
                                <p className="flex items-center gap-2 rounded-md bg-rose-500/15 p-3 text-sm font-semibold text-rose-700 dark:text-rose-300">
                                    <ShieldAlert className="size-5" /> Not valid: the data, the signature, the key or the algorithm doesn&apos;t match.
                                </p>
                            )}
                        </div>
                    </TabsContent>
                </Tabs>

                {error && <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
            </div>
        </div>
    );
}
