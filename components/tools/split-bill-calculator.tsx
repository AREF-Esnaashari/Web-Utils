"use client";
import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import { splitBill } from "@/lib/split-bill-calculator";
const money = (cents: number) => (cents / 100).toFixed(2);
export function SplitBillCalculatorPage() {
    const [amount, setAmount] = useState("");
    const [tip, setTip] = useState("0");
    const [people, setPeople] = useState("2");
    let result: ReturnType<typeof splitBill> | null = null;
    let error = "";
    if (amount || tip !== "0" || people !== "2") {
        try { result = splitBill(amount, tip, Number(people)); }
        catch (caught) { error = caught instanceof Error ? caught.message : "Check the values."; }
    }
    const inputClass = "block w-full rounded-md border bg-background p-2 text-foreground";
    return <ToolFrame name="Split Bill Calculator" description="Split a bill and optional tip evenly, with rounding that adds up exactly.">
        <div className="space-y-4">
            <div className="space-y-2"><Label htmlFor="bill-amount">Bill amount</Label><input id="bill-amount" className={inputClass} inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="e.g. 100.00"/></div>
            <div className="space-y-2"><Label htmlFor="bill-tip">Tip percentage</Label><input id="bill-tip" className={inputClass} inputMode="decimal" value={tip} onChange={(event) => setTip(event.target.value)}/></div>
            <div className="space-y-2"><Label htmlFor="bill-people">Number of people</Label><input id="bill-people" className={inputClass} type="number" min="1" max="1000" step="1" value={people} onChange={(event) => setPeople(event.target.value)}/></div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            {result && <div className="space-y-2 rounded-md border p-4" aria-live="polite"><p>Tip: {money(result.tipCents)}</p><p>Total: {money(result.totalCents)}</p>{result.higherShareCount === 0 ? <p>Each person pays: {money(result.lowerShareCents)}</p> : <><p>{result.higherShareCount} {result.higherShareCount === 1 ? "person pays" : "people pay"} {money(result.lowerShareCents + 1)}</p><p>{result.people - result.higherShareCount} {result.people - result.higherShareCount === 1 ? "person pays" : "people pay"} {money(result.lowerShareCents)}</p></>}<p className="text-sm text-muted-foreground">Amounts use the same currency as the bill and are rounded to two decimal places.</p></div>}
        </div>
    </ToolFrame>;
}
