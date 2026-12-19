"use client";

import { ToolAdRail } from "@/components/ads/tool-ad-rail";
import { ToolColumnAd } from "@/components/ads/tool-column-ad";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { useI18n } from "@/components/layout/locale-provider";

/**
 * The scrolling area of a centered tool: the tool in a 48rem column in the
 * middle, with equal gutters either side. On wide screens the right gutter
 * holds an ad (ToolAdRail); the column stays centered either way.
 */
export function CenteredToolColumn({ children }: { children: React.ReactNode }) {
    return (
        <div className="h-full min-h-0 overflow-auto bg-background custom-scrollbar">
            <div className="grid min-h-full grid-cols-[minmax(0,1fr)_minmax(0,48rem)_minmax(0,1fr)]">
                <div className="col-start-2 row-start-1 flex w-full flex-col gap-6 p-6 md:p-8">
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
}: {
    name: string;
    description: string;
    children: React.ReactNode;
}) {
    const { toolName, toolDescription } = useI18n();
    const title = toolName({ name });
    const summary = toolDescription({ name, description });
    return (
        <ToolPageShell
            toolSlot={
                <CenteredToolColumn>
                    <header className="space-y-2">
                        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
                        <p className="text-sm text-muted-foreground">{summary}</p>
                    </header>
                    <div className="rounded-xl border bg-card p-5 shadow-sm md:p-6">{children}</div>
                </CenteredToolColumn>
            }
        />
    );
}
