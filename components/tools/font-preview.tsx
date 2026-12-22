"use client";

import { useEffect, useId, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const STACKS = ["system-ui, sans-serif", "Arial, Helvetica, sans-serif", "Georgia, serif", '"Times New Roman", serif', '"Segoe UI", Roboto, sans-serif', "Verdana, sans-serif", '"Trebuchet MS", sans-serif', '"Courier New", monospace', "ui-monospace, Menlo, Consolas, monospace", '"Comic Sans MS", cursive', "Impact, sans-serif", "Palatino, serif"];
const SIZES = [12, 16, 20, 28, 40, 64];

export function FontPreviewPage() {
    const id = useId();
    const [text, setText] = useState("The quick brown fox jumps over the lazy dog. 0123456789");
    const [uploaded, setUploaded] = useState<{ family: string; name: string }[]>([]);
    const [weight, setWeight] = useState("400");
    const [italic, setItalic] = useState(false);
    const [custom, setCustom] = useState("");
    const [error, setError] = useState<string | null>(null);

    useEffect(() => () => uploaded.forEach((u) => document.fonts.forEach((f) => f.family === u.family && document.fonts.delete(f))), [uploaded]);

    const load = async (files: FileList | null) => {
        setError(null);
        for (const file of Array.from(files ?? [])) {
            try {
                const family = `upload-${Math.random().toString(36).slice(2, 8)}`;
                const face = new FontFace(family, await file.arrayBuffer());
                await face.load();
                document.fonts.add(face);
                setUploaded((u) => [...u, { family, name: file.name }]);
            } catch {
                setError(`${file.name} is not a font this browser can read (use TTF, OTF, WOFF or WOFF2).`);
            }
        }
    };

    const fonts = [...uploaded.map((u) => ({ label: u.name, family: u.family })), ...(custom.trim() ? [{ label: custom.trim(), family: custom.trim() }] : []), ...STACKS.map((s) => ({ label: s.split(",")[0].replace(/"/g, ""), family: s }))];
    const style = { fontWeight: Number(weight), fontStyle: italic ? "italic" : "normal" } as const;

    return (
        <ToolFrame name="Font Preview" description="Preview your text in installed fonts or font files you drop in, at several sizes. Fonts stay on this device.">
            <div className="space-y-4">
                <div className="space-y-1">
                    <Label htmlFor={`${id}-text`}>Sample text</Label>
                    <Textarea id={`${id}-text`} rows={2} value={text} onChange={(e) => setText(e.target.value)} />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-file`}>Load font files</Label>
                        <input id={`${id}-file`} type="file" multiple accept=".ttf,.otf,.woff,.woff2" className="block w-full text-sm" onChange={(e) => void load(e.target.files)} />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-custom`}>Installed font name</Label>
                        <input id={`${id}-custom`} className="block w-full rounded-md border bg-background p-2 text-sm" placeholder="e.g. Inter" value={custom} onChange={(e) => setCustom(e.target.value)} />
                    </div>
                    <div className="flex items-end gap-3">
                        <div className="space-y-1">
                            <Label htmlFor={`${id}-w`}>Weight</Label>
                            <select id={`${id}-w`} className="rounded-md border bg-background p-2 text-sm" value={weight} onChange={(e) => setWeight(e.target.value)}>
                                {[100, 200, 300, 400, 500, 600, 700, 800, 900].map((w) => (
                                    <option key={w} value={w}>
                                        {w}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <label className="flex items-center gap-1 pb-2 text-sm">
                            <input type="checkbox" checked={italic} onChange={(e) => setItalic(e.target.checked)} /> Italic
                        </label>
                    </div>
                </div>
                {error ? <p className="text-sm text-destructive" role="alert">{error}</p> : null}
                <div className="space-y-4">
                    {fonts.map((f) => (
                        <section key={f.family} className="rounded-md border p-3">
                            <h2 className="mb-2 text-xs font-medium text-muted-foreground">{f.label}</h2>
                            {SIZES.map((s) => (
                                <p key={s} className="break-words leading-tight" style={{ ...style, fontFamily: f.family, fontSize: s }}>
                                    {text}
                                </p>
                            ))}
                        </section>
                    ))}
                </div>
            </div>
        </ToolFrame>
    );
}
