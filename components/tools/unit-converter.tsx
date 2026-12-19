"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToolFrame } from "@/components/tool-kit/frame";
import { UNIT_CATEGORIES, convertAll, getCategory, type UnitCategory, type UnitDef } from "@/lib/unit-convert";

function UnitSelect({ id, label, value, units, onChange }: { id: string; label: string; value: string; units: UnitDef[]; onChange: (value: string) => void }) {
    return (
        <div className="space-y-2">
            <Label htmlFor={id}>{label}</Label>
            <Select value={value} onValueChange={onChange}>
                <SelectTrigger id={id}>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {units.map((unit) => (
                        <SelectItem key={unit.id} value={unit.id}>
                            {unit.label} ({unit.symbol})
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}

export function UnitConverterPage() {
    const [categoryId, setCategoryId] = useState<UnitCategory>("length");
    const category = getCategory(categoryId);
    const [from, setFrom] = useState(category.defaultFrom);
    const [to, setTo] = useState(category.defaultTo);
    const [value, setValue] = useState("1");
    const [copied, setCopied] = useState(false);

    const outcome = useMemo(() => {
        try {
            return { result: convertAll(value, categoryId, from, to), error: null };
        } catch (caught) {
            return { result: null, error: caught instanceof Error ? caught.message : "Could not convert this value." };
        }
    }, [value, categoryId, from, to]);

    const changeCategory = (next: string) => {
        const nextCategory = getCategory(next);
        setCategoryId(nextCategory.id);
        setFrom(nextCategory.defaultFrom);
        setTo(nextCategory.defaultTo);
        setCopied(false);
    };

    const copy = async () => {
        if (!outcome.result) return;
        await navigator.clipboard.writeText(outcome.result.text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1500);
    };

    const fromSymbol = category.units.find((unit) => unit.id === from)?.symbol ?? "";

    return (
        <ToolFrame
            name="Unit Converter"
            description="Convert length, mass, temperature, volume, area, speed, time and data sizes. Results update as you type and nothing leaves this tab."
        >
            <div className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="unit-category">Category</Label>
                        <Select value={categoryId} onValueChange={changeCategory}>
                            <SelectTrigger id="unit-category">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {UNIT_CATEGORIES.map((item) => (
                                    <SelectItem key={item.id} value={item.id}>
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="unit-value">Value</Label>
                        <Input
                            id="unit-value"
                            inputMode="decimal"
                            value={value}
                            onChange={(event) => setValue(event.target.value)}
                            aria-invalid={Boolean(outcome.error)}
                        />
                    </div>
                </div>

                <div className="grid items-end gap-4 sm:grid-cols-[1fr_auto_1fr]">
                    <UnitSelect id="unit-from" label="From" value={from} units={category.units} onChange={setFrom} />
                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Swap units"
                        onClick={() => {
                            setFrom(to);
                            setTo(from);
                        }}
                    >
                        <ArrowLeftRight className="size-4" />
                    </Button>
                    <UnitSelect id="unit-to" label="To" value={to} units={category.units} onChange={setTo} />
                </div>

                {outcome.error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {outcome.error}
                    </p>
                ) : null}

                {outcome.result ? (
                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-muted/30 p-4">
                            <p className="text-xl font-semibold tabular-nums" aria-live="polite" data-testid="unit-result">
                                {outcome.result.text}
                            </p>
                            <Button type="button" variant="outline" onClick={() => void copy()}>
                                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                                {copied ? "Copied" : "Copy"}
                            </Button>
                        </div>
                        <table className="w-full text-sm">
                            <caption className="mb-2 text-left text-muted-foreground">
                                {value.trim()} {fromSymbol} in every {category.label.toLowerCase()} unit
                            </caption>
                            <tbody>
                                {outcome.result.table.map((row) => (
                                    <tr key={row.unit.id} className="border-t">
                                        <th scope="row" className="py-1.5 pr-4 text-left font-normal text-muted-foreground">
                                            {row.unit.label}
                                        </th>
                                        <td className="py-1.5 text-right font-mono tabular-nums">
                                            {row.text} {row.unit.symbol}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
