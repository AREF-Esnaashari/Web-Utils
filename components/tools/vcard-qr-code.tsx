"use client";

import { useId, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { downloadSvg, downloadSvgAsPng, downloadText } from "@/components/tool-kit/svg-export";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { buildVcardQr, type VcardFields } from "@/lib/vcard";

const INPUT_CLASS =
    "block w-full rounded-md border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const FIELDS: { id: keyof VcardFields; label: string; type?: string; wide?: boolean; placeholder?: string }[] = [
    { id: "firstName", label: "First name", placeholder: "Jane" },
    { id: "lastName", label: "Last name", placeholder: "Doe" },
    { id: "organization", label: "Organisation", placeholder: "Acme Ltd" },
    { id: "jobTitle", label: "Job title", placeholder: "Sales Manager" },
    { id: "mobilePhone", label: "Mobile phone", type: "tel", placeholder: "+1 555 123 4567" },
    { id: "workPhone", label: "Work phone", type: "tel" },
    { id: "email", label: "Email", type: "email", placeholder: "jane@example.com" },
    { id: "website", label: "Website", type: "url", placeholder: "example.com" },
    { id: "street", label: "Street address", wide: true },
    { id: "city", label: "City" },
    { id: "region", label: "State / region" },
    { id: "postalCode", label: "Postal code" },
    { id: "country", label: "Country" },
    { id: "note", label: "Note", wide: true },
];

export function VcardQrCodePage() {
    const id = useId();
    const [fields, setFields] = useState<VcardFields>({
        firstName: "Jane",
        lastName: "Doe",
        organization: "Acme Ltd",
        mobilePhone: "+1 555 123 4567",
        email: "jane@example.com",
    });
    const [foreground, setForeground] = useState("#000000");
    const [background, setBackground] = useState("#ffffff");
    const [status, setStatus] = useState("");
    const result = buildVcardQr(fields, foreground, background);
    const fileBase = (([fields.firstName, fields.lastName].filter(Boolean).join("-") || fields.organization || "contact")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")) || "contact";

    const savePng = async () => {
        if (!result.ok) return;
        try {
            const size = result.data.modules + 8;
            await downloadSvgAsPng(result.data.svg, size, size, `${fileBase}-vcard-qr.png`, 12);
            setStatus("PNG downloaded.");
        } catch (err) {
            setStatus(err instanceof Error ? err.message : "PNG export failed.");
        }
    };

    const copy = async () => {
        if (!result.ok) return;
        try {
            await navigator.clipboard.writeText(result.data.vcard);
            setStatus("vCard text copied.");
        } catch {
            setStatus("Clipboard access was blocked. Select the text and copy it manually.");
        }
    };

    return (
        <ToolFrame
            name="Vcard QR Code"
            description="Turn contact details into a vCard QR code that phones add straight to their contacts. Download as PNG, SVG or .vcf."
        >
            <div className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                    {FIELDS.map((field) => (
                        <div key={field.id} className={field.wide ? "space-y-2 sm:col-span-2" : "space-y-2"}>
                            <Label htmlFor={`${id}-${field.id}`}>{field.label}</Label>
                            {field.id === "note" ? (
                                <textarea
                                    id={`${id}-${field.id}`}
                                    rows={2}
                                    className={INPUT_CLASS}
                                    value={fields[field.id] ?? ""}
                                    onChange={(e) => setFields((prev) => ({ ...prev, [field.id]: e.target.value }))}
                                />
                            ) : (
                                <input
                                    id={`${id}-${field.id}`}
                                    type={field.type ?? "text"}
                                    placeholder={field.placeholder}
                                    className={INPUT_CLASS}
                                    value={fields[field.id] ?? ""}
                                    onChange={(e) => setFields((prev) => ({ ...prev, [field.id]: e.target.value }))}
                                />
                            )}
                        </div>
                    ))}
                    <div className="space-y-2">
                        <Label htmlFor={`${id}-fg`}>QR colour</Label>
                        <input id={`${id}-fg`} type="color" className="h-10 w-full rounded-md border bg-background" value={foreground} onChange={(e) => setForeground(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor={`${id}-bg`}>Background colour</Label>
                        <input id={`${id}-bg`} type="color" className="h-10 w-full rounded-md border bg-background" value={background} onChange={(e) => setBackground(e.target.value)} />
                    </div>
                </div>

                <div aria-live="polite" className="space-y-4">
                    {!result.ok ? (
                        <p role="alert" className="text-sm text-destructive">{result.error}</p>
                    ) : (
                        <>
                            <div className="flex justify-center rounded-md border bg-white p-4">
                                {/* eslint-disable-next-line @next/next/no-img-element -- generated SVG data URI preview */}
                                <img
                                    src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(result.data.svg)}`}
                                    width={240}
                                    height={240}
                                    style={{ imageRendering: "pixelated" }}
                                    alt="vCard QR code"
                                />
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {result.data.bytes} of {result.data.maxBytes} bytes used · {result.data.modules}×{result.data.modules} modules. Test-scan before printing.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <Button type="button" onClick={() => void savePng()}>Download PNG</Button>
                                <Button type="button" variant="outline" onClick={() => downloadSvg(result.data.svg, `${fileBase}-vcard-qr.svg`)}>Download SVG</Button>
                                <Button type="button" variant="outline" onClick={() => downloadText(result.data.vcard, `${fileBase}.vcf`, "text/vcard;charset=utf-8")}>Download .vcf</Button>
                                <Button type="button" variant="outline" onClick={() => void copy()}>Copy vCard text</Button>
                            </div>
                            <details className="rounded-md border p-3 text-sm">
                                <summary className="cursor-pointer">vCard text</summary>
                                <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-xs">{result.data.vcard}</pre>
                            </details>
                        </>
                    )}
                    {status ? <p className="text-xs text-muted-foreground">{status}</p> : null}
                </div>
            </div>
        </ToolFrame>
    );
}
