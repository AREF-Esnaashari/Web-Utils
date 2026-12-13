"use client";

import { usePathname } from "next/navigation";
import { ConsentGate } from "@/components/common/ConsentGate";
import { isAdsInventoryPath } from "@/lib/catalog";

export function AdsScript() {
    const pathname = usePathname();
    if (!isAdsInventoryPath(pathname)) return null;
    return (
        <ConsentGate>
            <script
                async
                src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2215957287486434"
                crossOrigin="anonymous"
            />
        </ConsentGate>
    );
}
