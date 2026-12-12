"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, type Locale, localeDir, translate } from "@/lib/i18n";
import { localeFromPathname, pathForLocale, stripLocalePrefix } from "@/lib/locale-url";

type I18nContextValue = {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    t: (key: string, vars?: Record<string, string>) => string;
    hrefFor: (path: string) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname() ?? "/";
    const router = useRouter();
    const locale = localeFromPathname(pathname) ?? DEFAULT_LOCALE;

    useEffect(() => {
        document.documentElement.lang = locale === "zh" ? "zh-Hans" : locale;
        document.documentElement.dir = localeDir(locale);
        window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    }, [locale]);

    const setLocale = useCallback(
        (next: Locale) => {
            window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
            const nextPath = pathForLocale(next, stripLocalePrefix(pathname));
            if (nextPath !== pathname) router.push(nextPath);
        },
        [pathname, router],
    );

    const t = useCallback(
        (key: string, vars?: Record<string, string>) => translate(locale, key, vars),
        [locale],
    );

    const hrefFor = useCallback(
        (path: string) => pathForLocale(locale, stripLocalePrefix(path)),
        [locale],
    );

    const value = useMemo(() => ({ locale, setLocale, t, hrefFor }), [locale, setLocale, t, hrefFor]);

    return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
    const context = useContext(I18nContext);
    if (!context) {
        throw new Error("useI18n must be used within LocaleProvider.");
    }
    return context;
}
