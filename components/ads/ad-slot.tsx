"use client";

import { useState } from "react";
import { AdBanner } from "@/components/ads/ad-banner";
import { AdsterraBanner } from "@/components/ads/adsterra-banner";
import { ConsentGate } from "@/components/consent/consent-gate";
import { cn } from "@/lib/utils";

// The site's AdSense in-feed unit. To use a dedicated unit for a placement
// (e.g. an in-article unit), create it in AdSense and pass its slot id.
export const IN_FEED_AD = {
    slot: "3740953936",
    format: "fluid",
    layoutKey: "-gw-3+1f-3d+2z",
};

interface AdSlotProps {
    slot?: string;
    format?: string;
    layoutKey?: string;
    /** Space reserved before the ad fills, so the page doesn't shift when it does. */
    minHeight?: number;
    className?: string;
    /**
     * Fill with an Adsterra banner when AdSense stays empty (default). Off where
     * Adsterra already shows elsewhere on the page, e.g. the tool slide-in.
     */
    adsterraFallback?: boolean;
}

// Ads only render after the visitor accepts cookies (the AdSense script
// itself is consent-gated), are always labelled, and are meant for content
// areas below the tool, never next to its controls.
export function AdSlot({
    slot = IN_FEED_AD.slot,
    format = IN_FEED_AD.format,
    layoutKey = slot === IN_FEED_AD.slot ? IN_FEED_AD.layoutKey : undefined,
    minHeight = 120,
    className,
    adsterraFallback = true,
}: AdSlotProps) {
    // AdSense first. If it stays empty (unfilled, e.g. while the site is under
    // review, or blocked) an Adsterra banner takes the slot; if that is empty
    // too, the whole slot is removed so visitors never see a labelled blank box.
    const [chosen, setSource] = useState<"adsense" | "adsterra" | "none">("adsense");
    // If the fallback is switched off after this slot fell back (another Adsterra ad
    // appeared on the page), drop the slot rather than show two.
    const source = chosen === "adsterra" && !adsterraFallback ? "none" : chosen;
    if (source === "none") return null;
    return (
        <ConsentGate>
            <aside aria-label="Advertisement" className={cn("w-full", className)}>
                <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    Advertisement
                </p>
                <div style={{ minHeight }}>
                    {source === "adsense" ? (
                        <AdBanner
                            dataAdSlot={slot}
                            dataAdFormat={format}
                            dataAdLayoutKey={layoutKey}
                            onEmpty={() => setSource(adsterraFallback ? "adsterra" : "none")}
                        />
                    ) : (
                        <AdsterraBanner onEmpty={() => setSource("none")} />
                    )}
                </div>
            </aside>
        </ConsentGate>
    );
}
