"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type AdBannerProps = {
    dataAdSlot: string;
    dataAdFormat?: string;
    dataAdLayoutKey?: string;
    dataFullWidthResponsive?: boolean;
    className?: string;
    style?: React.CSSProperties;
};

/** AdSense refuses fluid responsive slots narrower than this. */
const MIN_AD_WIDTH = 250;

declare global {
    interface Window {
        adsbygoogle?: unknown[] & { pauseAdRequests?: number };
    }
}

export function AdBanner({
    dataAdSlot,
    dataAdFormat = "auto",
    dataAdLayoutKey,
    dataFullWidthResponsive = true,
    className = "",
    style,
}: AdBannerProps) {
    const isDev = process.env.NODE_ENV === "development";
    const insRef = useRef<HTMLModElement>(null);
    const requested = useRef(false);

    useEffect(() => {
        // One push per <ins>, from the instance that owns it. Pushing once per
        // unfilled slot on every mount over-requests as soon as two banners
        // share a page, and StrictMode re-runs effects in development.
        //
        // Push only once the slot is laid out at least MIN_AD_WIDTH wide. A slot that is
        // hidden (display: none, a collapsed panel, a breakpoint) has width 0, and pushing
        // then throws "Fluid responsive ads must be at least 250px wide: availableWidth=0".
        // A hidden slot is never requested; one that becomes visible is requested then.
        const ins = insRef.current;
        if (!ins) return;
        const tryPush = () => {
            if (requested.current || ins.getAttribute("data-adsbygoogle-status")) return true;
            if (ins.getBoundingClientRect().width < MIN_AD_WIDTH) return false;
            requested.current = true;
            try {
                (window.adsbygoogle = window.adsbygoogle || []).push({});
            } catch (err) {
                console.error("AdSense push error:", err);
            }
            return true;
        };
        if (tryPush() || typeof ResizeObserver === "undefined") return;
        const observer = new ResizeObserver(() => {
            if (tryPush()) observer.disconnect();
        });
        observer.observe(ins);
        return () => observer.disconnect();
    }, []);

    return (
        <div className={cn("overflow-hidden rounded-lg w-full block", className)}>
            <ins
                ref={insRef}
                className="adsbygoogle"
                style={{
                    display: "block",
                    width: "100%",
                    ...style,
                }}
                data-ad-client="ca-pub-2215957287486434"
                data-ad-slot={dataAdSlot}
                data-ad-format={dataAdFormat}
                {...(dataAdLayoutKey ? { "data-ad-layout-key": dataAdLayoutKey } : {})}
                data-full-width-responsive={dataFullWidthResponsive.toString()}
                {...(isDev ? { "data-adtest": "on" } : {})}
            />
        </div>
    );
}
