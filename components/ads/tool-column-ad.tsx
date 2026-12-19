"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AdsterraBanner } from "@/components/ads/adsterra-banner";
import { ConsentGate } from "@/components/consent/consent-gate";
import { ADSTERRA_UNITS } from "@/lib/ads/adsterra";
import { setRailShowing } from "@/lib/ads/rail-state";

/** Below this width there is no side rail or slide-in card, so the ad goes in the column. */
const NARROW_QUERY = "(max-width: 1023px)";

function subscribe(onChange: () => void) {
    const mql = window.matchMedia(NARROW_QUERY);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
}

/**
 * Phones and tablets: one ad directly under a centered tool, where people
 * look after using it. Wider screens use the right-hand rail or the
 * slide-in card instead. Hidden until it has an ad; removed if it stays empty.
 */
export function ToolColumnAd() {
    const narrow = useSyncExternalStore(
        subscribe,
        () => window.matchMedia(NARROW_QUERY).matches,
        () => false,
    );
    if (!narrow) return null;
    return (
        <ConsentGate>
            <ColumnAd />
        </ConsentGate>
    );
}

function ColumnAd() {
    const [state, setState] = useState<"loading" | "filled" | "empty">("loading");

    // Counts as the page's Adsterra placement, so the in-page help slot stays AdSense-only.
    useEffect(() => {
        if (state !== "filled") return;
        setRailShowing(true);
        return () => setRailShowing(false);
    }, [state]);

    if (state === "empty") return null;
    return (
        <aside
            aria-label="Advertisement"
            className={state === "filled" ? "mx-auto w-full" : "pointer-events-none absolute h-0 overflow-hidden opacity-0"}
        >
            <p className="mb-1.5 text-center text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Advertisement</p>
            <AdsterraBanner
                unit={ADSTERRA_UNITS.rectangle}
                onFilled={() => setState("filled")}
                onEmpty={() => setState("empty")}
            />
        </aside>
    );
}
