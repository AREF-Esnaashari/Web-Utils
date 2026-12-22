"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface SelectOption {
    value: string;
    label: string;
}

/** Radix Select reserves "" for "no value", so empty option values are mapped to a sentinel. */
const EMPTY = "__empty__";
const toItem = (v: string) => (v === "" ? EMPTY : v);
const fromItem = (v: string) => (v === EMPTY ? "" : v);

/** The shared shadcn select used by every tool: full width, consistent height and styling. */
export function OptionSelect({
    id,
    value,
    onValueChange,
    options,
    className,
    disabled,
    "aria-label": ariaLabel,
}: {
    id?: string;
    value: string;
    onValueChange: (value: string) => void;
    options: readonly SelectOption[];
    className?: string;
    disabled?: boolean;
    "aria-label"?: string;
}) {
    return (
        <Select value={toItem(value ?? "")} onValueChange={(v) => onValueChange(fromItem(v))} disabled={disabled}>
            <SelectTrigger id={id} aria-label={ariaLabel} className={cn("w-full min-w-0", className)}>
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                {options.map((o) => (
                    <SelectItem key={o.value} value={toItem(o.value)}>
                        {o.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
