"use client";

import { useEffect } from "react";

const ADSENSE_SRC = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2215957287486434";
const SCRIPT_ID = "google-adsense";

/**
 * Loads adsbygoogle.js once, after hydration.
 *
 * - Not next/script: it adds a data-nscript attribute, which AdSense rejects
 *   ("AdSense head tag doesn't support data-nscript attribute").
 * - Not a <script async> rendered in <head>: that runs before React hydrates, and AdSense then
 *   inserts its show_ads_impl script into <head>, so the head no longer matches the server HTML
 *   (React hydration mismatch on the adsense-pause script).
 *
 * Ad requests stay paused (the inline adsense-pause script in the root layout) until consent.
 */
export function AdSenseLoader() {
    useEffect(() => {
        if (document.getElementById(SCRIPT_ID)) return;
        const script = document.createElement("script");
        script.id = SCRIPT_ID;
        script.async = true;
        script.src = ADSENSE_SRC;
        script.crossOrigin = "anonymous";
        document.head.appendChild(script);
    }, []);
    return null;
}
