"use client";

import { useId, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { downloadSvg, downloadSvgAsPng } from "@/components/tool-kit/svg-export";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { buildRetailBarcode, type RetailFormat } from "@/lib/retail-barcode";

const INPUT_CLASS =
    "block w-full rounded-md border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Shared UI for the EAN-13 and UPC-A barcode tools. */
export function RetailBarcodeTool({
    format,
    name,
    description,
    sample,
    dataLength,
}: {
    format: RetailFormat;
    name: string;
    description: string;
    sample: string;
    dataLength: number;
}) {
    const id = useId();
    const [value, setValue] = useState(sample);
    const [moduleWidth, setModuleWidth] = useState("2");
    const [barHeight, setBarHeight] = useState("90");
    const [showText, setShowText] = useState(true);
    const [foreground, setForeground] = useState("#000000");
    const [background, setBackground] = useState("#ffffff");
    const [status, setStatus] = useState("");

    const result = buildRetailBarcode(format, {
        value,
        moduleWidth,
        barHeight,
        showText,
        foregroundColor: foreground,
        backgroundColor: background,
    });
    const fileBase = result.ok ? `${format === "ean13" ? "ean-13" : "upc-a"}-${result.data.code}` : "barcode";

    const copyCode = async () => {
        if (!result.ok) return;
        try {
            await navigator.clipboard.writeText(result.data.code);
            setStatus("Code copied to clipboard.");
        } catch {
            setStatus("Clipboard access was blocked. Select the code and copy it manually.");
        }
    };

    const savePng = async () => {
        if (!result.ok) return;
        try {
            const { svg, svgWidth, svgHeight } = result.data.barcode;
            await downloadSvgAsPng(svg, svgWidth, svgHeight, `${fileBase}.png`);
            setStatus("PNG downloaded.");
        } catch (err) {
            setStatus(err instanceof Error ? err.message : "PNG export failed.");
        }
    };

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor={`${id}-value`}>{name} number</Label>
                    <input
                        id={`${id}-value`}
                        inputMode="numeric"
                        autoComplete="off"
                        className={`${INPUT_CLASS} font-mono`}
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        aria-describedby={`${id}-value-hint`}
                    />
                    <p id={`${id}-value-hint`} className="text-xs text-muted-foreground">
                        Enter {dataLength} digits to have the check digit calculated, or {dataLength + 1} digits to verify it.
                    </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor={`${id}-width`}>Bar width (px per module, 1-6)</Label>
                        <input id={`${id}-width`} type="number" min={1} max={6} className={INPUT_CLASS} value={moduleWidth} onChange={(e) => setModuleWidth(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor={`${id}-height`}>Bar height (px, 30-240)</Label>
                        <input id={`${id}-height`} type="number" min={30} max={240} className={INPUT_CLASS} value={barHeight} onChange={(e) => setBarHeight(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor={`${id}-fg`}>Bar colour</Label>
                        <input id={`${id}-fg`} type="color" className="h-10 w-full rounded-md border bg-background" value={foreground} onChange={(e) => setForeground(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor={`${id}-bg`}>Background colour</Label>
                        <input id={`${id}-bg`} type="color" className="h-10 w-full rounded-md border bg-background" value={background} onChange={(e) => setBackground(e.target.value)} />
                    </div>
                </div>
                <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={showText} onChange={(e) => setShowText(e.target.checked)} />
                    Show human-readable digits under the bars
                </label>

                <div aria-live="polite" className="space-y-4">
                    {!result.ok ? (
                        <p role="alert" className="text-sm text-destructive">{result.error}</p>
                    ) : (
                        <>
                            <div className="flex justify-center overflow-x-auto rounded-md border bg-white p-4">
                                {/* eslint-disable-next-line @next/next/no-img-element -- generated SVG data URI preview */}
                                <img
                                    src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(result.data.barcode.svg)}`}
                                    width={result.data.barcode.svgWidth}
                                    height={result.data.barcode.svgHeight}
                                    alt={`${name} barcode for ${result.data.code}`}
                                />
                            </div>
                            <dl className="grid gap-3 rounded-md border p-4 sm:grid-cols-2">
                                <div>
                                    <dt className="text-xs text-muted-foreground">Full code</dt>
                                    <dd className="font-mono text-lg font-semibold">{result.data.code}</dd>
                                </div>
                                <div>
                                    <dt className="text-xs text-muted-foreground">Check digit</dt>
                                    <dd className="font-semibold">
                                        {result.data.checkDigit} {result.data.checkDigitAdded ? "(calculated)" : "(verified)"}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-xs text-muted-foreground">{format === "ean13" ? "GS1 prefix" : "Number system"}</dt>
                                    <dd className="text-sm">{result.data.prefixMeaning}</dd>
                                </div>
                                {result.data.equivalent ? (
                                    <div>
                                        <dt className="text-xs text-muted-foreground">{result.data.equivalent.label}</dt>
                                        <dd className="font-mono text-sm">{result.data.equivalent.code}</dd>
                                    </div>
                                ) : null}
                            </dl>
                            <div className="flex flex-wrap gap-2">
                                <Button type="button" onClick={() => downloadSvg(result.data.barcode.svg, `${fileBase}.svg`)}>Download SVG</Button>
                                <Button type="button" variant="outline" onClick={() => void savePng()}>Download PNG</Button>
                                <Button type="button" variant="outline" onClick={() => void copyCode()}>Copy code</Button>
                            </div>
                        </>
                    )}
                    {status ? <p className="text-xs text-muted-foreground">{status}</p> : null}
                </div>
            </div>
        </ToolFrame>
    );
}
