"use client";

import { ToolAdRail } from "@/components/ads/tool-ad-rail";
import { ToolColumnAd } from "@/components/ads/tool-column-ad";
import { useI18n } from "@/components/layout/locale-provider";
import { cn } from "@/lib/utils";

/**
 * The centered tool column with equal gutters either side. On wide screens the
 * right gutter holds an ad (ToolAdRail); on narrow screens ToolColumnAd renders
 * below the tool. Flows naturally so the outer ToolPageShell or main viewport
 * owns a single vertical scrollbar.
 */
export function CenteredToolColumn({
    children,
    gridClassName,
}: {
    children: React.ReactNode;
    gridClassName?: string;
}) {
    return (
        <div data-tool-frame="" className="flex-1 bg-background">
            <div
                className={cn(
                    "grid min-h-full grid-cols-[minmax(0,1fr)_minmax(0,48rem)_minmax(0,1fr)]",
                    gridClassName,
                )}
            >
                <div className="col-start-2 row-start-1 flex min-w-0 w-full flex-col gap-6 p-4 sm:p-6 md:p-8">
                    {children}
                    <ToolColumnAd />
                </div>
                <ToolAdRail />
            </div>
        </div>
    );
}

export function ToolFrame({
    name,
    description,
    children,
    gridClassName,
}: {
    name: string;
    description: string;
    children: React.ReactNode;
    gridClassName?: string;
}) {
    const { toolName, toolDescription } = useI18n();
    const title = toolName({ name });
    const summary = toolDescription({ name, description });
    return (
        <CenteredToolColumn gridClassName={gridClassName}>
            <header className="space-y-2">
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
                <p className="text-sm text-muted-foreground">{summary}</p>
            </header>
            <div className="min-w-0 rounded-xl border bg-card p-4 shadow-sm sm:p-5 md:p-6">
                {children}
            </div>
        </CenteredToolColumn>
    );
}
