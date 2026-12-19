"use client";

import { useEffect, useRef, useState } from "react";
import { AdsterraBanner } from "@/components/ads/adsterra-banner";
import { ConsentGate } from "@/components/consent/consent-gate";
import { pickRailUnit, RAIL_GUTTER, type AdsterraUnit } from "@/lib/ads/adsterra";
import { setRailShowing } from "@/lib/ads/rail-state";

/**
 * The empty column to the right of a centered tool. When the column is wide
 * enough for an ad, it shows one that stays pinned at the top while the tool
 * scrolls. Narrower than that, it stays empty and loads nothing.
 */
export function ToolAdRail() {
    const boxRef = useRef<HTMLDivElement>(null);
    const [unit, setUnit] = useState<AdsterraUnit | null>(null);

    useEffect(() => {
        const box = boxRef.current;
        if (!box) return;
        const measure = () => {
            const next = pickRailUnit(box.clientWidth);
            // Keep the same object while the width changes, so the ad frame is not reloaded.
            setUnit((current) => (current?.key === next?.key ? current : next));
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(box);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={boxRef} className="col-start-3 row-start-1 min-w-0">
            {unit ? (
                <ConsentGate>
                    <RailAd key={unit.key} unit={unit} />
                </ConsentGate>
            ) : null}
        </div>
    );
}

function RailAd({ unit }: { unit: AdsterraUnit }) {
    const [state, setState] = useState<"loading" | "filled" | "empty">("loading");

    useEffect(() => {
        if (state !== "filled") return;
        setRailShowing(true);
        return () => setRailShowing(false);
    }, [state]);

    if (state === "empty") return null;
    return (
        <aside
            aria-label="Advertisement"
            className="sticky mx-auto transition-opacity duration-500"
            style={{ top: RAIL_GUTTER, marginTop: RAIL_GUTTER, width: unit.width, opacity: state === "filled" ? 1 : 0 }}
        >
            <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Advertisement</p>
            <AdsterraBanner unit={unit} onFilled={() => setState("filled")} onEmpty={() => setState("empty")} />
        </aside>
    );
}
