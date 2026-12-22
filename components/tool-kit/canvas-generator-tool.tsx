"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { DESIGNS, placeholderSvg, type DesignName } from "@/lib/graphics/cards";
import { buildIco } from "@/lib/image/frames";

export interface GeneratorField {
    id: string;
    label: string;
    defaultValue: string;
    kind?: "text" | "textarea" | "color" | "select" | "number";
    options?: { value: string; label: string }[];
}

const INPUT =
    "block w-full rounded-md border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function save(blob: Blob, name: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
}

export function CanvasGeneratorTool({
    name,
    description,
    design,
    fields,
    fileName,
    extras = [],
}: {
    name: string;
    description: string;
    design: DesignName;
    fields: GeneratorField[];
    fileName: string;
    /** Extra downloads besides PNG. */
    extras?: ("jpg" | "ico" | "svg")[];
}) {
    const baseId = useId();
    const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(fields.map((f) => [f.id, f.defaultValue])));
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [size, setSize] = useState<[number, number]>([0, 0]);

    useEffect(() => {
        const c = canvasRef.current;
        if (!c) return;
        const d = DESIGNS[design];
        const [w, h] = d.size(values);
        c.width = w;
        c.height = h;
        d.draw(c.getContext("2d")!, values, w, h);
        setSize([w, h]);
    }, [design, values]);

    const download = (fmt: "png" | "jpg" | "ico" | "svg") => {
        const c = canvasRef.current;
        if (!c) return;
        if (fmt === "svg") return save(new Blob([placeholderSvg(values)], { type: "image/svg+xml" }), `${fileName}.svg`);
        if (fmt === "ico") {
            void (async () => {
                const entries = [];
                for (const s of [16, 32, 48]) {
                    const small = document.createElement("canvas");
                    small.width = small.height = s;
                    DESIGNS[design].draw(small.getContext("2d")!, values, s, s);
                    const blob = await new Promise<Blob | null>((ok) => small.toBlob(ok, "image/png"));
                    entries.push({ size: s, png: new Uint8Array(await blob!.arrayBuffer()) });
                }
                save(new Blob([buildIco(entries) as BlobPart], { type: "image/x-icon" }), "favicon.ico");
            })();
            return;
        }
        c.toBlob((b) => b && save(b, `${fileName}.${fmt}`), fmt === "jpg" ? "image/jpeg" : "image/png", 0.92);
    };

    return (
        <ToolFrame name={name} description={description}>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_1fr]">
                <div className="space-y-3">
                    {fields.map((f) => {
                        const id = `${baseId}-${f.id}`;
                        const v = values[f.id] ?? "";
                        const set = (next: string) => setValues((cur) => ({ ...cur, [f.id]: next }));
                        return (
                            <div key={f.id} className="space-y-1">
                                <Label htmlFor={id}>{f.label}</Label>
                                {f.kind === "textarea" ? (
                                    <textarea id={id} rows={3} className={INPUT} value={v} onChange={(e) => set(e.target.value)} />
                                ) : f.kind === "select" ? (
                                    <select id={id} className={INPUT} value={v} onChange={(e) => set(e.target.value)}>
                                        {(f.options ?? []).map((o) => (
                                            <option key={o.value} value={o.value}>
                                                {o.label}
                                            </option>
                                        ))}
                                    </select>
                                ) : f.kind === "color" ? (
                                    <input id={id} type="color" className="h-9 w-16 rounded border bg-background" value={v} onChange={(e) => set(e.target.value)} />
                                ) : (
                                    <input id={id} type={f.kind === "number" ? "number" : "text"} className={INPUT} value={v} onChange={(e) => set(e.target.value)} />
                                )}
                            </div>
                        );
                    })}
                </div>
                <div className="min-w-0 space-y-3">
                    <div className="overflow-hidden rounded-md border" style={{ backgroundImage: "repeating-conic-gradient(#8882 0 25%, transparent 0 50%)", backgroundSize: "16px 16px" }}>
                        <canvas ref={canvasRef} className="mx-auto block h-auto max-h-[32rem] max-w-full" aria-label={`${name} preview`} />
                    </div>
                    <p className="text-xs text-muted-foreground">
                        {size[0]} × {size[1]} px
                    </p>
                    <div className="flex flex-wrap gap-2">
                        <Button type="button" onClick={() => download("png")}>
                            Download PNG
                        </Button>
                        {extras.map((x) => (
                            <Button key={x} type="button" variant="outline" onClick={() => download(x)}>
                                Download {x === "ico" ? "favicon.ico" : x.toUpperCase()}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </ToolFrame>
    );
}
