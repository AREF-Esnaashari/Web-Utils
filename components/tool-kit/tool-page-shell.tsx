import React from "react";
import { cn } from "@/lib/utils";

// Tool pages need to fill the viewport like an app (editor panes, canvases,
// resizable splits) while still letting SEO/how-to content live below the
// fold. Full-viewport tools keep a viewport-sized box so inner panes do not
// shrink; flowing card tools marked with `data-tool-frame` expand naturally so
// the outer wrapper owns the single page scrollbar alongside `children`.
export function ToolPageShell({
    toolSlot,
    children,
    className,
}: {
    toolSlot: React.ReactNode;
    children?: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={cn("flex h-full w-full flex-col overflow-y-auto custom-scrollbar", className)}>
            <div className="relative h-full min-h-[560px] w-full shrink-0 has-[[data-tool-frame]]:flex has-[[data-tool-frame]]:h-auto has-[[data-tool-frame]]:min-h-0 has-[[data-tool-frame]]:flex-col">
                {toolSlot}
            </div>
            {children}
        </div>
    );
}
