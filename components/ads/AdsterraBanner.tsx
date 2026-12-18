"use client";

import { useEffect, useRef, useState } from "react";
import {
    ADSTERRA_MESSAGE_SOURCE,
    buildAdsterraDocument,
    pickAdsterraUnit,
    type AdsterraUnit,
} from "@/lib/adsterra";

type AdsterraBannerProps = {
    /** Called once if no banner fits, or the banner stays empty (blocked or unfilled). */
    onEmpty?: () => void;
};

/**
 * One Adsterra banner, sized to the space it gets: 728x90 where it fits,
 * otherwise 300x250. Each banner gets its own srcdoc iframe so Adsterra's
 * page-global `atOptions` cannot collide between units. The frame is not
 * sandboxed: tested on webutils.site, Adsterra's creatives stay blank in an
 * opaque-origin sandbox and only render with the page's own origin.
 */
export function AdsterraBanner({ onEmpty }: AdsterraBannerProps) {
    const boxRef = useRef<HTMLDivElement>(null);
    const frameRef = useRef<HTMLIFrameElement>(null);
    const [unit, setUnit] = useState<AdsterraUnit | null>(null);
    const onEmptyRef = useRef(onEmpty);
    useEffect(() => {
        onEmptyRef.current = onEmpty;
    }, [onEmpty]);

    useEffect(() => {
        const box = boxRef.current;
        if (!box) return;
        const picked = pickAdsterraUnit(box.clientWidth);
        if (!picked) {
            onEmptyRef.current?.();
            return;
        }
        setUnit(picked);
    }, []);

    useEffect(() => {
        if (!unit) return;
        const onMessage = (event: MessageEvent) => {
            if (event.source !== frameRef.current?.contentWindow) return;
            const data = event.data as { source?: string; status?: string } | null;
            if (data?.source !== ADSTERRA_MESSAGE_SOURCE) return;
            if (data.status === "empty") onEmptyRef.current?.();
        };
        window.addEventListener("message", onMessage);
        return () => window.removeEventListener("message", onMessage);
    }, [unit]);

    return (
        <div ref={boxRef} className="flex w-full justify-center">
            {unit ? (
                <iframe
                    ref={frameRef}
                    title="Advertisement"
                    srcDoc={buildAdsterraDocument(unit)}
                    width={unit.width}
                    height={unit.height}
                    referrerPolicy="strict-origin-when-cross-origin"
                    loading="lazy"
                    scrolling="no"
                    style={{ border: 0, overflow: "hidden", maxWidth: "100%" }}
                />
            ) : null}
        </div>
    );
}
