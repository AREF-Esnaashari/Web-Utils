"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
    DEFAULT_LOCALE,
    LOCALE_STORAGE_KEY,
    type Locale,
    isLocale,
    localeDir,
    localizedToolDescription,
    localizedToolName,
    translate,
} from "@/lib/i18n";
import type { Tool } from "@/lib/constants/tools";
import { isCatalogPath } from "@/lib/catalog";
import { localeFromPathname, pathForLocale, stripLocalePrefix } from "@/lib/i18n/locale-url";

type I18nContextValue = {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    t: (key: string, vars?: Record<string, string>) => string;
    hrefFor: (path: string) => string;
    toolName: (tool: Pick<Tool, "name">) => string;
    toolDescription: (tool: Pick<Tool, "name" | "description">) => string;
    categoryLabel: (id: string) => string;
    categoryDescription: (id: string) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);
const LOCALE_CHANGE_EVENT = "webutils:locale-change";

function readStoredLocale(): Locale {
    if (typeof window === "undefined") return DEFAULT_LOCALE;
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return isLocale(saved) ? saved : DEFAULT_LOCALE;
}

function subscribeStoredLocale(callback: () => void): () => void {
    window.addEventListener(LOCALE_CHANGE_EVENT, callback);
    window.addEventListener("storage", callback);
    return () => {
        window.removeEventListener(LOCALE_CHANGE_EVENT, callback);
        window.removeEventListener("storage", callback);
    };
}

function getServerLocale(): Locale {
    return DEFAULT_LOCALE;
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname() ?? "/";
    const urlLocale = localeFromPathname(pathname);
    const catalog = isCatalogPath(stripLocalePrefix(pathname));
    const [chosen, setChosen] = useState<{ pathname: string; locale: Locale } | null>(null);
    const stored = useSyncExternalStore(subscribeStoredLocale, readStoredLocale, getServerLocale);

    const activeChosen = chosen && chosen.pathname === pathname ? chosen.locale : null;
    const locale = urlLocale ?? activeChosen ?? (catalog ? stored : DEFAULT_LOCALE);

    useEffect(() => {
        document.documentElement.lang = locale === "zh" ? "zh-Hans" : locale;
        document.documentElement.dir = localeDir(locale);
        window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    }, [locale]);

    const setLocale = useCallback(
        (next: Locale) => {
            window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
            window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
            setChosen({ pathname, locale: next });
            document.documentElement.lang = next === "zh" ? "zh-Hans" : next;
            document.documentElement.dir = localeDir(next);
            const nextPath = pathForLocale(next, stripLocalePrefix(pathname));
            if (nextPath !== pathname) {
                window.location.assign(nextPath);
            }
        },
        [pathname],
    );

    const t = useCallback(
        (key: string, vars?: Record<string, string>) => translate(locale, key, vars),
        [locale],
    );

    const hrefFor = useCallback(
        (path: string) => pathForLocale(locale, stripLocalePrefix(path)),
        [locale],
    );

    const toolName = useCallback(
        (tool: Pick<Tool, "name">) => localizedToolName(locale, tool.name),
        [locale],
    );
    const toolDescription = useCallback(
        (tool: Pick<Tool, "name" | "description">) =>
            localizedToolDescription(locale, tool.name, tool.description),
        [locale],
    );
    const categoryLabel = useCallback((id: string) => t(`category.${id}`), [t]);
    const categoryDescription = useCallback((id: string) => t(`categoryDesc.${id}`), [t]);

    const value = useMemo(
        () => ({ locale, setLocale, t, hrefFor, toolName, toolDescription, categoryLabel, categoryDescription }),
        [locale, setLocale, t, hrefFor, toolName, toolDescription, categoryLabel, categoryDescription],
    );

    return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
    const context = useContext(I18nContext);
    if (!context) {
        throw new Error("useI18n must be used within LocaleProvider.");
    }
    return context;
}
