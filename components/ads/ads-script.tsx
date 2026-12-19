"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ConsentGate } from "@/components/consent/consent-gate";
import { isAdsInventoryPath } from "@/lib/catalog";

function UnpauseAds() {
    useEffect(() => {
        const queue = (window.adsbygoogle = window.adsbygoogle || []);
        queue.pauseAdRequests = 0;
    }, []);
    return null;
}

export function AdsScript() {
    const pathname = usePathname();
    if (!isAdsInventoryPath(pathname)) return null;
    return (
        <ConsentGate>
            <UnpauseAds />
        </ConsentGate>
    );
}
