export type MarkupMode = "cost-and-markup" | "cost-and-price";

export interface MarkupCalculation {
    cost: number;
    sellingPrice: number;
    profit: number;
    markupPercent: number | null;
    marginPercent: number;
}

export function calculateMarkup(
    mode: MarkupMode,
    costRaw: string,
    secondRaw: string,
): { ok: true; data: MarkupCalculation } | { ok: false; error: string } {
    if (costRaw.trim() === "" || secondRaw.trim() === "") {
        return { ok: false, error: "Enter valid numbers for both fields." };
    }
    const cost = Number(costRaw);
    const second = Number(secondRaw);
    if (!Number.isFinite(cost) || !Number.isFinite(second)) {
        return { ok: false, error: "Enter valid finite numbers." };
    }
    if (cost < 0) {
        return { ok: false, error: "Cost cannot be negative." };
    }

    if (mode === "cost-and-markup") {
        const markupPercent = second;
        const sellingPrice = cost * (1 + markupPercent / 100);
        const profit = sellingPrice - cost;
        const marginPercent = sellingPrice > 0 ? (profit / sellingPrice) * 100 : 0;
        return {
            ok: true,
            data: { cost, sellingPrice, profit, markupPercent, marginPercent },
        };
    }

    const sellingPrice = second;
    if (sellingPrice < 0) {
        return { ok: false, error: "Selling price cannot be negative." };
    }
    const profit = sellingPrice - cost;
    const markupPercent = cost > 0 ? (profit / cost) * 100 : null;
    const marginPercent = sellingPrice > 0 ? (profit / sellingPrice) * 100 : 0;
    return {
        ok: true,
        data: { cost, sellingPrice, profit, markupPercent, marginPercent },
    };
}

export function formatMarkupResult(fields: Record<string, string>): string {
    const costRaw = fields.a ?? "";
    const markupRaw = fields.b ?? "";
    const res = calculateMarkup("cost-and-markup", costRaw, markupRaw);
    if (!res.ok) return `Error: ${res.error}`;
    const d = res.data;
    return [
        `Cost: ${d.cost.toFixed(2)}`,
        `Selling Price: ${d.sellingPrice.toFixed(2)}`,
        `Profit: ${d.profit.toFixed(2)}`,
        `Markup: ${d.markupPercent === null ? "N/A" : `${d.markupPercent.toFixed(2)}%`}`,
        `Gross Margin: ${d.marginPercent.toFixed(2)}%`,
    ].join("\n");
}
