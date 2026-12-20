"use client";

import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import { calculateMarkup, type MarkupMode } from "@/lib/markup-calculator";

export function MarkupCalculatorPage() {
    const [mode, setMode] = useState<MarkupMode>("cost-and-markup");
    const [cost, setCost] = useState("100");
    const [second, setSecond] = useState("25");

    const result = calculateMarkup(mode, cost, second);

    return (
        <ToolFrame
            name="Markup Calculator"
            description="Calculate selling price, profit, markup percentage, and gross margin locally in your browser."
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="markup-mode">Calculation mode</Label>
                    <select
                        id="markup-mode"
                        className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                        value={mode}
                        onChange={(e) => setMode(e.target.value as MarkupMode)}
                    >
                        <option value="cost-and-markup">Cost &amp; Markup % → Selling Price</option>
                        <option value="cost-and-price">Cost &amp; Selling Price → Markup % &amp; Margin %</option>
                    </select>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="markup-cost">Cost</Label>
                        <input
                            id="markup-cost"
                            inputMode="decimal"
                            className="block w-full rounded-md border bg-background p-2 text-foreground"
                            value={cost}
                            onChange={(e) => setCost(e.target.value)}
                            placeholder="100"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="markup-second">
                            {mode === "cost-and-markup" ? "Markup (%)" : "Selling price"}
                        </Label>
                        <input
                            id="markup-second"
                            inputMode="decimal"
                            className="block w-full rounded-md border bg-background p-2 text-foreground"
                            value={second}
                            onChange={(e) => setSecond(e.target.value)}
                            placeholder={mode === "cost-and-markup" ? "25" : "125"}
                        />
                    </div>
                </div>
                {!result.ok ? (
                    <p role="alert" className="text-sm text-destructive">{result.error}</p>
                ) : (
                    <div className="grid gap-3 rounded-md border p-4 sm:grid-cols-4" aria-live="polite">
                        <div>
                            <div className="text-xs text-muted-foreground">Selling Price</div>
                            <div className="text-lg font-semibold">{result.data.sellingPrice.toFixed(2)}</div>
                        </div>
                        <div>
                            <div className="text-xs text-muted-foreground">Profit</div>
                            <div className="text-lg font-semibold">{result.data.profit.toFixed(2)}</div>
                        </div>
                        <div>
                            <div className="text-xs text-muted-foreground">Markup</div>
                            <div className="text-lg font-semibold">
                                {result.data.markupPercent === null ? "N/A" : `${result.data.markupPercent.toFixed(2)}%`}
                            </div>
                        </div>
                        <div>
                            <div className="text-xs text-muted-foreground">Gross Margin</div>
                            <div className="text-lg font-semibold">{result.data.marginPercent.toFixed(2)}%</div>
                        </div>
                    </div>
                )}
            </div>
        </ToolFrame>
    );
}
