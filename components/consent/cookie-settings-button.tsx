"use client";

import { clearStoredConsent } from "@/lib/ads/consent";
import { useI18n } from "@/components/layout/locale-provider";

export function CookieSettingsButton({ className }: { className?: string }) {
    const { t } = useI18n();
    return (
        <button type="button" onClick={clearStoredConsent} className={className}>
            {t("footer.cookies")}
        </button>
    );
}
