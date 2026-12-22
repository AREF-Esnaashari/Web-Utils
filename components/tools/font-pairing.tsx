"use client";

import { useId, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const FONTS = ["Georgia, serif", '"Times New Roman", serif', "Palatino, \"Book Antiqua\", serif", "system-ui, sans-serif", "Arial, Helvetica, sans-serif", "Verdana, sans-serif", '"Trebuchet MS", sans-serif', '"Segoe UI", Roboto, sans-serif', "Impact, sans-serif", "ui-monospace, Menlo, Consolas, monospace", '"Courier New", monospace'];
const PAIRS: [string, string, string][] = [
    ["Georgia, serif", "system-ui, sans-serif", "Classic editorial: serif headings, clean sans body"],
    ["Impact, sans-serif", "Georgia, serif", "Poster: condensed bold headline over a readable serif"],
    ["ui-monospace, Menlo, Consolas, monospace", "system-ui, sans-serif", "Technical: mono headings for developer docs"],
    ['"Trebuchet MS", sans-serif', "Verdana, sans-serif", "Friendly: rounded humanist sans pairing"],
    ["Palatino, \"Book Antiqua\", serif", "Arial, Helvetica, sans-serif", "Elegant: calligraphic serif with neutral sans"],
];
const SELECT = "block w-full rounded-md border bg-background p-2 text-sm";
const short = (f: string) => f.split(",")[0].replace(/"/g, "");

export function FontPairingPage() {
    const id = useId();
    const [heading, setHeading] = useState(PAIRS[0][0]);
    const [body, setBody] = useState(PAIRS[0][1]);
    const [ratio, setRatio] = useState("1.333");
    const [base, setBase] = useState("16");
    const css = `h1, h2, h3 { font-family: ${heading}; }\nbody { font-family: ${body}; font-size: ${base}px; line-height: 1.6; }\nh1 { font-size: ${(Number(base) * Number(ratio) ** 3).toFixed(1)}px; }\nh2 { font-size: ${(Number(base) * Number(ratio) ** 2).toFixed(1)}px; }\nh3 { font-size: ${(Number(base) * Number(ratio)).toFixed(1)}px; }`;

    return (
        <ToolFrame name="Font Pairing" description="Try heading and body font combinations with a type scale and copy the CSS.">
            <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                    {PAIRS.map(([h, b, label]) => (
                        <Button key={label} type="button" size="sm" variant={h === heading && b === body ? "default" : "outline"} onClick={() => (setHeading(h), setBody(b))} title={label}>
                            {short(h)} + {short(b)}
                        </Button>
                    ))}
                </div>
                <div className="grid gap-3 sm:grid-cols-4">
                    {[[`${id}-h`, "Heading font", heading, setHeading], [`${id}-b`, "Body font", body, setBody]].map(([fid, label, val, set]) => (
                        <div key={fid as string} className="space-y-1">
                            <Label htmlFor={fid as string}>{label as string}</Label>
                            <select id={fid as string} className={SELECT} value={val as string} onChange={(e) => (set as (v: string) => void)(e.target.value)}>
                                {FONTS.map((f) => (
                                    <option key={f} value={f}>
                                        {short(f)}
                                    </option>
                                ))}
                            </select>
                        </div>
                    ))}
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-r`}>Type scale</Label>
                        <select id={`${id}-r`} className={SELECT} value={ratio} onChange={(e) => setRatio(e.target.value)}>
                            {[["1.2", "Minor third 1.2"], ["1.25", "Major third 1.25"], ["1.333", "Perfect fourth 1.333"], ["1.5", "Perfect fifth 1.5"], ["1.618", "Golden ratio 1.618"]].map(([v, l]) => (
                                <option key={v} value={v}>
                                    {l}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-s`}>Body size (px)</Label>
                        <input id={`${id}-s`} type="number" min={10} max={24} className={SELECT} value={base} onChange={(e) => setBase(e.target.value)} />
                    </div>
                </div>
                <article className="rounded-md border p-6" style={{ fontFamily: body, fontSize: Number(base), lineHeight: 1.6 }}>
                    <h1 style={{ fontFamily: heading, fontSize: Number(base) * Number(ratio) ** 3, lineHeight: 1.15, margin: "0 0 .5em" }}>Designing for the long read</h1>
                    <p>Good typography is invisible: it lets the reader forget about the letters and follow the ideas. Pair a distinctive heading face with a calm, readable body face, and keep the contrast between them clear.</p>
                    <h2 style={{ fontFamily: heading, fontSize: Number(base) * Number(ratio) ** 2, lineHeight: 1.2, margin: "1em 0 .4em" }}>Contrast, not conflict</h2>
                    <p>Choose fonts that differ in structure, such as a serif with a sans-serif, but share proportions like x-height and width.</p>
                    <h3 style={{ fontFamily: heading, fontSize: Number(base) * Number(ratio), margin: "1em 0 .3em" }}>A modular scale</h3>
                    <p>Multiplying the body size by a fixed ratio gives heading sizes that feel related.</p>
                </article>
                <div className="space-y-1">
                    <Label htmlFor={`${id}-css`}>CSS</Label>
                    <textarea id={`${id}-css`} readOnly rows={6} className="block w-full rounded-md border bg-muted/40 p-2 font-mono text-xs" value={css} />
                    <Button type="button" size="sm" variant="outline" onClick={() => void navigator.clipboard.writeText(css)}>
                        Copy CSS
                    </Button>
                </div>
            </div>
        </ToolFrame>
    );
}
