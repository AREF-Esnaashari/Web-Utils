"use client";

import { useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadBytes } from "@/lib/download";
import { buildSchema, getSchemaDefinition, SCHEMA_TYPES, type SchemaField, type SchemaType, type SchemaValues } from "@/lib/schema-markup";
import { cn } from "@/lib/utils";

const SAMPLES: Record<SchemaType, SchemaValues> = {
    Article: {
        articleType: "BlogPosting",
        headline: "How to Brew Pour-Over Coffee at Home",
        description: "A step-by-step guide to brewing a clean, balanced cup.",
        url: "https://example.com/blog/pour-over",
        image: "https://example.com/images/pour-over.jpg",
        authorName: "Sam Rivera",
        publisherName: "Example Coffee",
        datePublished: "2026-01-15",
    },
    Product: {
        name: "Ceramic Pour-Over Dripper",
        brand: "Example Coffee",
        sku: "DRIP-01",
        price: "29.99",
        currency: "USD",
        availability: "InStock",
        url: "https://example.com/shop/dripper",
    },
    FAQPage: { faqs: "Is the dripper dishwasher safe? | Yes, on the top rack.\nWhat filters fit? | Any size 02 cone filter." },
    Organization: { orgType: "Organization", name: "Example Coffee", url: "https://example.com", sameAs: "https://www.instagram.com/example" },
    BreadcrumbList: { items: "Home | https://example.com/\nBlog | https://example.com/blog/\nPour-over guide | https://example.com/blog/pour-over" },
    Event: {
        name: "Latte Art Workshop",
        startDate: "2026-03-10T18:00",
        endDate: "2026-03-10T20:00",
        attendanceMode: "Offline",
        locationName: "Example Coffee Roastery",
        address: "1 Main Street, Springfield",
    },
};

function FieldControl({ field, value, onChange }: { field: SchemaField; value: string; onChange: (v: string) => void }) {
    const id = `schema-${field.id}`;
    const describedBy = field.help ? `${id}-help` : undefined;
    let control: React.ReactNode;
    if (field.kind === "select") {
        control = (
            <select
                id={id}
                className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            >
                <option value="">Default</option>
                {field.options?.map((o) => (
                    <option key={o} value={o}>
                        {o}
                    </option>
                ))}
            </select>
        );
    } else if (field.kind === "textarea" || field.kind === "lines") {
        control = (
            <Textarea
                id={id}
                rows={field.kind === "lines" ? 4 : 2}
                value={value}
                placeholder={field.placeholder}
                aria-describedby={describedBy}
                onChange={(e) => onChange(e.target.value)}
            />
        );
    } else {
        const type = { url: "url", date: "date", datetime: "datetime-local", number: "number", email: "email" }[field.kind as string] ?? "text";
        control = (
            <Input id={id} type={type} value={value} placeholder={field.placeholder} aria-describedby={describedBy} onChange={(e) => onChange(e.target.value)} />
        );
    }
    return (
        <div className={cn("space-y-1", (field.kind === "textarea" || field.kind === "lines") && "sm:col-span-2")}>
            <Label htmlFor={id}>
                {field.label}
                {field.required && <span className="text-destructive"> *</span>}
            </Label>
            {control}
            {field.help && (
                <p id={describedBy} className="text-xs text-muted-foreground">
                    {field.help}
                </p>
            )}
        </div>
    );
}

export function SchemaMarkupGeneratorPage() {
    const [type, setType] = useState<SchemaType>("Article");
    const [values, setValues] = useState<Record<SchemaType, SchemaValues>>(SAMPLES);
    const [copied, setCopied] = useState(false);

    const def = getSchemaDefinition(type);
    const current = values[type];
    const result = buildSchema(type, current);

    const setField = (id: string, v: string) => setValues({ ...values, [type]: { ...current, [id]: v } });

    const copy = async () => {
        if (!result.ok) return;
        try {
            await navigator.clipboard.writeText(result.script);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            setCopied(false);
        }
    };

    return (
        <ToolFrame
            name="Schema Markup Generator"
            description="Build JSON-LD structured data for articles, products, FAQs, organizations, breadcrumbs and events."
        >
            <div className="space-y-5">
                <div className="flex flex-wrap items-end gap-3">
                    <div className="space-y-2">
                        <Label htmlFor="schema-type">Schema type</Label>
                        <select
                            id="schema-type"
                            className="block w-full rounded-md border bg-background p-2 text-sm text-foreground"
                            value={type}
                            onChange={(e) => setType(e.target.value as SchemaType)}
                        >
                            {SCHEMA_TYPES.map((d) => (
                                <option key={d.type} value={d.type}>
                                    {d.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <Button type="button" variant="ghost" size="sm" onClick={() => setValues({ ...values, [type]: {} })}>
                        Clear fields
                    </Button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                    {def.fields.map((f) => (
                        <FieldControl key={`${type}-${f.id}`} field={f} value={current[f.id] ?? ""} onChange={(v) => setField(f.id, v)} />
                    ))}
                </div>

                <div aria-live="polite" className="space-y-2">
                    {!result.ok ? (
                        <ul role="alert" className="space-y-1 text-sm text-destructive">
                            {result.errors.map((e) => (
                                <li key={e}>{e}</li>
                            ))}
                        </ul>
                    ) : (
                        <>
                            {result.warnings.map((w) => (
                                <p key={w} className="text-sm text-amber-600 dark:text-amber-400">
                                    {w}
                                </p>
                            ))}
                            <div className="flex items-center justify-between">
                                <Label htmlFor="schema-output">JSON-LD</Label>
                                <div className="flex gap-2">
                                    <Button type="button" variant="outline" size="sm" onClick={copy}>
                                        {copied ? "Copied" : "Copy"}
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                            downloadBytes(new TextEncoder().encode(JSON.stringify(result.data, null, 2)), `${type.toLowerCase()}-schema.json`, "application/ld+json")
                                        }
                                    >
                                        Download
                                    </Button>
                                </div>
                            </div>
                            <Textarea id="schema-output" readOnly rows={14} value={result.script} className="font-mono text-xs" />
                            <p className="text-xs text-muted-foreground">Paste the script tag into the page&apos;s &lt;head&gt; or body.</p>
                        </>
                    )}
                </div>
            </div>
        </ToolFrame>
    );
}
