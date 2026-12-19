"use client";

import { useEffect } from "react";
import { BASE_PATH } from "@/lib/base-path";
import { englishFallbackPath } from "@/lib/i18n/locale-url";

/**
 * On the 404 page: a URL like /fr/base64, for a tool that has no French page,
 * goes to the English tool (/base64) instead of showing "not found". The
 * static host serves the 404 page for these URLs, so this runs in the browser.
 */
export function LocaleFallbackRedirect() {
    useEffect(() => {
        const { pathname, search, hash } = window.location;
        const path = BASE_PATH && pathname.startsWith(BASE_PATH) ? pathname.slice(BASE_PATH.length) || "/" : pathname;
        const fallback = englishFallbackPath(path);
        if (fallback) window.location.replace(`${BASE_PATH}${fallback}${search}${hash}`);
    }, []);
    return null;
}
