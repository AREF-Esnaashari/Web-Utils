"use client";

import { useId, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadBytes } from "@/lib/download";
import { LABEL_TEMPLATES, labelSheetPdf } from "@/lib/pdf/labels";

const SELECT = "block w-full rounded-md border bg-background p-2 text-sm";

export function LabelSheetPrinterPage() {
    const id = useId();
    const [text, setText] = useState("Jane Doe\n12 Market Street\nSpringfield, IL 62701\n\nJohn Smith\n400 Ocean Ave, Apt 3\nPortland, ME 04101\nx3");
    const [template, setTemplate] = useState("5160");
    const [skip, setSkip] = useState("0");
    const [outlines, setOutlines] = useState(false);
    const [center, setCenter] = useState(false);
    const [status, setStatus] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const run = async () => {
        setError(null);
        try {
            const r = await labelSheetPdf(text, template, { skip: Number(skip), outlines, center });
            downloadBytes(r.bytes, `labels-${template}.pdf`, "application/pdf");
            setStatus(`${r.labels} labels on ${r.pages} page${r.pages === 1 ? "" : "s"}. Print at 100% scale ("Actual size"), not "Fit to page".`);
        } catch (e) {
            setError((e as Error).message);
        }
    };

    return (
        <ToolFrame name="Label Sheet Printer" description="Print address labels on Avery sheets: type the addresses, pick the template and download a print-ready PDF.">
            <div className="space-y-4">
                <div className="space-y-1">
                    <Label htmlFor={`${id}-t`}>Labels (blank line between labels, “x3” on its own line repeats one)</Label>
                    <Textarea id={`${id}-t`} rows={10} value={text} onChange={(e) => setText(e.target.value)} />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-tpl`}>Template</Label>
                        <select id={`${id}-tpl`} className={SELECT} value={template} onChange={(e) => setTemplate(e.target.value)}>
                            {Object.entries(LABEL_TEMPLATES).map(([k, t]) => (
                                <option key={k} value={k}>
                                    {t.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-skip`}>Skip used labels at the start</Label>
                        <input id={`${id}-skip`} type="number" min={0} className={SELECT} value={skip} onChange={(e) => setSkip(e.target.value)} />
                    </div>
                </div>
                <div className="flex flex-wrap gap-4 text-sm">
                    <label className="flex items-center gap-2">
                        <input type="checkbox" checked={outlines} onChange={(e) => setOutlines(e.target.checked)} /> Draw label outlines (for a test print)
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" checked={center} onChange={(e) => setCenter(e.target.checked)} /> Centre text
                    </label>
                </div>
                <Button type="button" onClick={() => void run()}>
                    Download PDF
                </Button>
                {error ? <p className="text-sm text-destructive" role="alert">{error}</p> : null}
                {status ? <p className="text-sm text-muted-foreground" role="status">{status}</p> : null}
            </div>
        </ToolFrame>
    );
}
