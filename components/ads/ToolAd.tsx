"use client";

import { useSyncExternalStore } from "react";
import { AdSlot } from "@/components/ads/AdSlot";
import { ToolSideAd } from "@/components/ads/ToolSideAd";

/** Wide enough for a 332px card at the right without crowding the tool. */
const SIDE_AD_QUERY = "(min-width: 1024px)";

function subscribe(onChange: () => void) {
    const mql = window.matchMedia(SIDE_AD_QUERY);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
}

/**
 * The one ad on a tool page: a slide-in card at the right on wide screens,
 * otherwise the in-page slot below the tool and its instructions.
 */
export function ToolAd() {
    const wide = useSyncExternalStore(
        subscribe,
        () => window.matchMedia(SIDE_AD_QUERY).matches,
        () => null,
    );
    if (wide === null) return null;
    return wide ? <ToolSideAd /> : <AdSlot />;
}
