"use client";

import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { useI18n } from "@/components/layout/locale-provider";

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
                <div className="h-full min-h-0 overflow-auto bg-background custom-scrollbar">
                    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6 md:p-8">
                        <header className="space-y-2">
                            <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
                            <p className="text-sm text-muted-foreground">{summary}</p>
                        </header>
                        <div className="rounded-xl border bg-card p-5 shadow-sm md:p-6">{children}</div>
                    </div>
                </div>
            }
        />
    );
}
