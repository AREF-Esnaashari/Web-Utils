"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { AdsterraBanner } from "@/components/ads/AdsterraBanner";
import { ConsentGate } from "@/components/common/ConsentGate";
import { ADSTERRA_UNITS } from "@/lib/adsterra";
import { cn } from "@/lib/utils";

/** Wait before sliding in, so the ad never appears while the tool is loading. */
const SHOW_DELAY_MS = 2500;

/**
 * Tool pages on wide screens: a 300x250 banner in a card that slides up at the
 * bottom center once an ad has actually rendered. It never appears
 * empty and can be closed; closing hides it on this tool only, so it slides
 * in again when another tool is opened.
 */
function SideAdCard() {
    const [filled, setFilled] = useState(false);
    const [delayOver, setDelayOver] = useState(false);
    const [closed, setClosed] = useState(false);
    const [gone, setGone] = useState(false);

    useEffect(() => {
        const timer = window.setTimeout(() => setDelayOver(true), SHOW_DELAY_MS);
        return () => window.clearTimeout(timer);
    }, []);

    if (gone) return null;
    const visible = filled && delayOver && !closed;

    const close = () => {
        setClosed(true);
        // Unmount once the slide-out (500ms) has finished.
        window.setTimeout(() => setGone(true), 600);
    };

    return (
        <aside
            aria-label="Advertisement"
            aria-hidden={!visible}
            className={cn(
                "fixed bottom-4 left-1/2 z-40 w-[332px] -translate-x-1/2 rounded-xl border bg-card p-4 shadow-2xl",
                "transition-[translate,opacity] duration-500 ease-out motion-reduce:transition-none",
                visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[calc(100%+2rem)] opacity-0",
            )}
        >
            <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Advertisement</p>
                <button
                    type="button"
                    onClick={close}
                    aria-label="Close ad"
                    title="Close ad"
                    className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                    <X className="size-5" />
                </button>
            </div>
            <AdsterraBanner
                unit={ADSTERRA_UNITS.rectangle}
                onFilled={() => setFilled(true)}
                onEmpty={() => setGone(true)}
            />
        </aside>
    );
}

export function ToolSideAd() {
    return (
        <ConsentGate>
            <SideAdCard />
        </ConsentGate>
    );
}
