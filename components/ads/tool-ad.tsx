"use client";

import { useSyncExternalStore } from "react";
import { AdSlot } from "@/components/ads/ad-slot";
import { ToolSideAd } from "@/components/ads/tool-side-ad";
import { isRailShowing, subscribeRail } from "@/lib/ads/rail-state";

/** Wide enough for the ~760px horizontal banner at the right without crowding the tool. */
const SIDE_AD_QUERY = "(min-width: 1024px)";

function subscribe(onChange: () => void) {
    const mql = window.matchMedia(SIDE_AD_QUERY);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
}

/**
 * Ads on a tool page.
 * - Narrow screens: one in-page slot below the tool and its instructions
 *   (AdSense, falling back to Adsterra).
 * - Wide screens: the Adsterra slide-in card at the right, plus an AdSense-only
 *   in-page slot. AdSense never goes in the floating card; while AdSense has
 *   nothing to show (e.g. during site review) that slot collapses to nothing.
 *   While the right-hand rail beside a centered tool shows an ad, the
 *   slide-in card is left out.
 */
export function ToolAd() {
    const wide = useSyncExternalStore(
        subscribe,
        () => window.matchMedia(SIDE_AD_QUERY).matches,
        () => null,
    );
    const railShowing = useSyncExternalStore(subscribeRail, isRailShowing, () => false);
    if (wide === null) return null;
    // Narrow: when the ad under the tool is showing, this slot stays AdSense-only.
    if (!wide) return <AdSlot adsterraFallback={!railShowing} />;
    return (
        <>
            <AdSlot adsterraFallback={false} />
            {railShowing ? null : <ToolSideAd />}
        </>
    );
}
