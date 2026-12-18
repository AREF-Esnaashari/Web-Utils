"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { AdsterraBanner } from "@/components/ads/AdsterraBanner";
import { ConsentGate } from "@/components/common/ConsentGate";
import { ADSTERRA_UNITS } from "@/lib/adsterra";
import { cn } from "@/lib/utils";

const DISMISSED_KEY = "wu-side-ad-dismissed";
/** Wait before sliding in, so the ad never appears while the tool is loading. */
const SHOW_DELAY_MS = 2500;

/**
 * Tool pages on wide screens: a 300x250 banner in a small card that slides in
 * at the bottom right once an ad has actually rendered. It never appears
 * empty, can be closed, and stays closed for the rest of the visit.
 */
function SideAdCard() {
    const [filled, setFilled] = useState(false);
    const [delayOver, setDelayOver] = useState(false);
    const [closed, setClosed] = useState(
        () => typeof window !== "undefined" && window.sessionStorage.getItem(DISMISSED_KEY) === "1",
    );
    const [gone, setGone] = useState(closed);

    useEffect(() => {
        const timer = window.setTimeout(() => setDelayOver(true), SHOW_DELAY_MS);
        return () => window.clearTimeout(timer);
    }, []);

    if (gone) return null;
    const visible = filled && delayOver && !closed;

    const close = () => {
        setClosed(true);
        window.sessionStorage.setItem(DISMISSED_KEY, "1");
        // Unmount once the slide-out (500ms) has finished.
        window.setTimeout(() => setGone(true), 600);
    };

    return (
        <aside
            aria-label="Advertisement"
            aria-hidden={!visible}
            className={cn(
                "fixed bottom-4 right-4 z-40 w-[332px] rounded-xl border bg-card p-4 shadow-2xl",
                "transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none",
                visible ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-[calc(100%+2rem)] opacity-0",
            )}
        >
            <div className="mb-2 flex items-center justify-between">
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Advertisement</p>
                <button
                    type="button"
                    onClick={close}
                    aria-label="Close ad"
                    className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                    <X className="size-4" />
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
