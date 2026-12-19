"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { AdsterraBanner } from "@/components/ads/adsterra-banner";
import { ConsentGate } from "@/components/consent/consent-gate";
import { ADSTERRA_UNITS } from "@/lib/ads/adsterra";
import { cn } from "@/lib/utils";

/** Wait before sliding in, so the ad never appears while the tool is loading. */
const SHOW_DELAY_MS = 2500;

/**
 * Tool pages on wide screens: a horizontal 728x90 banner hanging at the
 * bottom-right, sliding in from the right once an ad has actually rendered.
 * The label and close button sit in a slim strip at its left, so the banner
 * stays one row tall. It never appears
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
                "fixed bottom-0 right-4 z-40 flex overflow-hidden rounded-t-xl border border-b-0 bg-card shadow-2xl",
                "transition-[translate,opacity] duration-500 ease-out motion-reduce:transition-none",
                visible ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-[calc(100%+2rem)] opacity-0",
            )}
        >
            <div className="flex w-7 shrink-0 flex-col items-center justify-between border-r py-1">
                <button
                    type="button"
                    onClick={close}
                    aria-label="Close ad"
                    title="Close ad"
                    className="rounded p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                    <X className="size-4" />
                </button>
                <p className="rotate-180 text-[9px] font-medium uppercase tracking-wider text-muted-foreground [writing-mode:vertical-rl]">
                    Ad
                </p>
            </div>
            <div style={{ width: ADSTERRA_UNITS.leaderboard.width }}>
                <AdsterraBanner
                    unit={ADSTERRA_UNITS.leaderboard}
                    onFilled={() => setFilled(true)}
                    onEmpty={() => setGone(true)}
                />
            </div>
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
