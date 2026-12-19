"use client";

import { useEffect, useRef, useState } from "react";
import {
    ADSTERRA_MESSAGE_SOURCE,
    buildAdsterraDocument,
    pickAdsterraUnit,
    type AdsterraUnit,
} from "@/lib/ads/adsterra";

type AdsterraBannerProps = {
    /** A fixed unit. Without it the widest unit that fits the slot is used. */
    unit?: AdsterraUnit;
    /** Called once when an ad has rendered. */
    onFilled?: () => void;
    /** Called once if no banner fits, or the banner stays empty (blocked or unfilled). */
    onEmpty?: () => void;
};

/**
 * One Adsterra banner. Each banner gets its own srcdoc iframe so Adsterra's
 * page-global `atOptions` cannot collide between units. The frame is not
 * sandboxed: tested on webutils.site, Adsterra's creatives stay blank in an
 * opaque-origin sandbox and only render with the page's own origin.
 *
 * The frame always has the unit's exact size (never squeezed by max-width),
 * so the creative is not cropped or letterboxed.
 */
export function AdsterraBanner({ unit: fixedUnit, onFilled, onEmpty }: AdsterraBannerProps) {
    const boxRef = useRef<HTMLDivElement>(null);
    const frameRef = useRef<HTMLIFrameElement>(null);
    const [pickedUnit, setPickedUnit] = useState<AdsterraUnit | null>(null);
    const unit = fixedUnit ?? pickedUnit;
    const callbacks = useRef({ onFilled, onEmpty });
    useEffect(() => {
        callbacks.current = { onFilled, onEmpty };
    }, [onFilled, onEmpty]);

    useEffect(() => {
        if (fixedUnit) return;
        const box = boxRef.current;
        if (!box) return;
        const picked = pickAdsterraUnit(box.clientWidth);
        if (!picked) {
            callbacks.current.onEmpty?.();
            return;
        }
        setPickedUnit(picked);
    }, [fixedUnit]);

    useEffect(() => {
        if (!unit) return;
        const onMessage = (event: MessageEvent) => {
            if (event.source !== frameRef.current?.contentWindow) return;
            const data = event.data as { source?: string; status?: string } | null;
            if (data?.source !== ADSTERRA_MESSAGE_SOURCE) return;
            if (data.status === "filled") callbacks.current.onFilled?.();
            if (data.status === "empty") callbacks.current.onEmpty?.();
        };
        window.addEventListener("message", onMessage);
        return () => window.removeEventListener("message", onMessage);
    }, [unit]);

    return (
        <div ref={boxRef} className="flex w-full justify-center overflow-hidden">
            {unit ? (
                <iframe
                    ref={frameRef}
                    title="Advertisement"
                    srcDoc={buildAdsterraDocument(unit)}
                    width={unit.width}
                    height={unit.height}
                    referrerPolicy="strict-origin-when-cross-origin"
                    scrolling="no"
                    className="block shrink-0"
                    style={{ border: 0, overflow: "hidden", width: unit.width, height: unit.height }}
                />
            ) : null}
        </div>
    );
}
