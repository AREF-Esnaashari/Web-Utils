"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { isEmptyAdSlot } from "@/lib/ads/ad-slot-state";

type AdBannerProps = {
    dataAdSlot: string;
    dataAdFormat?: string;
    dataAdLayoutKey?: string;
    dataFullWidthResponsive?: boolean;
    className?: string;
    style?: React.CSSProperties;
    /** Called once if the slot stays empty: unfilled, or hidden by an ad blocker. */
    onEmpty?: () => void;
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
    onEmpty,
}: AdBannerProps) {
    const isDev = process.env.NODE_ENV === "development";
    const insRef = useRef<HTMLModElement>(null);
    const requested = useRef(false);
    const onEmptyRef = useRef(onEmpty);
    useEffect(() => {
        onEmptyRef.current = onEmpty;
    }, [onEmpty]);

    useEffect(() => {
        // Report a slot that will stay blank so the caller can drop its label and
        // reserved space: AdSense sets data-ad-status="unfilled", and blockers set
        // display: none on the <ins> (inline style or cosmetic stylesheet).
        const ins = insRef.current;
        if (!ins) return;
        let reported = false;
        const check = () => {
            if (reported) return;
            if (!isEmptyAdSlot(ins.getAttribute("data-ad-status"), getComputedStyle(ins).display)) return;
            reported = true;
            observer.disconnect();
            onEmptyRef.current?.();
        };
        const observer = new MutationObserver(check);
        observer.observe(ins, { attributes: true, attributeFilter: ["data-ad-status", "style", "class"] });
        // A cosmetic filter hides the slot without touching its attributes.
        const timer = window.setTimeout(check, 3000);
        check();
        return () => {
            observer.disconnect();
            window.clearTimeout(timer);
        };
    }, []);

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
            // Hidden by an ad blocker: a request would only throw availableWidth=0.
            if (getComputedStyle(ins).display === "none") return true;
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
