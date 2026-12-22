"use client";

import { useMemo, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadBytes } from "@/lib/download";
import { VAT_COUNTRIES, validateVatList, vatResultsToCsv, type VatResult } from "@/lib/vat-number";

function statusLabel(r: VatResult): string {
    if (!r.formatValid) return "Invalid format";
    if (r.checksum === "valid") return "Valid";
    if (r.checksum === "invalid") return "Bad check digit";
    return "Format OK";
}

export function VatNumberValidatorPage() {
    const [text, setText] = useState("DE136695976\nFR40303265045\nGB980780684");
    const [country, setCountry] = useState("");

    const results = useMemo(() => validateVatList(text, country || undefined), [text, country]);
    const validCount = results.filter((r) => r.valid).length;

    const exportCsv = () => {
        downloadBytes(new TextEncoder().encode(vatResultsToCsv(results)), "vat-validation.csv", "text/csv");
    };

    return (
        <ToolFrame
            name="VAT Number Validator"
            description="Check EU, UK, Swiss and Norwegian VAT numbers for the right format and check digit, offline in your browser."
        >
            <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-[1fr_14rem]">
                    <div className="space-y-2">
                        <Label htmlFor="vat-input">VAT numbers (one per line)</Label>
                        <Textarea
                            id="vat-input"
                            rows={5}
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="DE136695976"
                            spellCheck={false}
                            className="font-mono"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="vat-country">Country for numbers without a prefix</Label>
                        <select
                            id="vat-country"
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                        >
                            <option value="">Detect from prefix</option>
                            {VAT_COUNTRIES.map((c) => (
                                <option key={c.code} value={c.code}>
                                    {c.code} – {c.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div aria-live="polite" className="space-y-3">
                    {results.length === 0 ? (
                        <p className="text-sm text-muted-foreground">Enter at least one VAT number to check it.</p>
                    ) : (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="text-sm">
                                    <span className="font-semibold">{validCount}</span> of {results.length} pass the offline checks.
                                </p>
                                <Button type="button" variant="outline" size="sm" onClick={exportCsv}>
                                    Download CSV
                                </Button>
                            </div>
                            <ul className="divide-y rounded-md border">
                                {results.map((r, i) => (
                                    <li key={`${r.input}-${i}`} className="flex flex-col gap-1 p-3 sm:flex-row sm:items-start sm:justify-between">
                                        <div className="min-w-0">
                                            <div className="break-all font-mono text-sm">{r.normalized || r.input}</div>
                                            <div className="text-xs text-muted-foreground">{r.message}</div>
                                        </div>
                                        <span
                                            className={
                                                r.valid
                                                    ? "shrink-0 rounded bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"
                                                    : "shrink-0 rounded bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive"
                                            }
                                        >
                                            {r.country ? `${r.country.code} · ` : ""}
                                            {statusLabel(r)}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                    <p className="text-xs text-muted-foreground">
                        Checks run entirely on this device. They confirm the number is well formed, not that it is currently
                        registered; use the official VIES or HMRC service to confirm registration.
                    </p>
                </div>
            </div>
        </ToolFrame>
    );
}
