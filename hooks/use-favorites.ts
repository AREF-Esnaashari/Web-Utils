"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { TOOLS, type Tool } from "@/lib/constants/tools";
import {
    FAVORITES_EVENT,
    FAVORITES_STORAGE_KEY,
    readFavorites,
    writeFavorites,
} from "@/lib/favorites";
import { stripLocalePrefix } from "@/lib/i18n/locale-url";

const KNOWN_IDS = TOOLS.map((tool) => tool.id);

export function useFavorites() {
    const [ids, setIds] = useState<string[]>([]);

    useEffect(() => {
        const load = () => setIds(readFavorites(KNOWN_IDS));
        load();
        window.addEventListener(FAVORITES_EVENT, load);
        const onStorage = (event: StorageEvent) => {
            if (event.key === FAVORITES_STORAGE_KEY || event.key === null) load();
        };
        window.addEventListener("storage", onStorage);
        return () => {
            window.removeEventListener(FAVORITES_EVENT, load);
            window.removeEventListener("storage", onStorage);
        };
    }, []);

    const setFavorite = useCallback((id: string, next: boolean) => {
        setIds((current) => {
            const has = current.includes(id);
            if (has === next) return current;
            const idsNext = next ? [...current, id] : current.filter((item) => item !== id);
            writeFavorites(idsNext);
            return idsNext;
        });
    }, []);

    const toggle = useCallback((id: string) => {
        setFavorite(id, !readFavorites(KNOWN_IDS).includes(id));
    }, [setFavorite]);

    const isFavorite = useCallback((id: string) => ids.includes(id), [ids]);

    const favoriteTools = useMemo(
        () => ids.map((id) => TOOLS.find((tool) => tool.id === id)).filter((tool): tool is Tool => Boolean(tool)),
        [ids],
    );

    return { ids, toggle, setFavorite, isFavorite, favoriteTools };
}

export function toolByPath(pathname: string | null | undefined): Tool | undefined {
    const path = stripLocalePrefix(pathname ?? "");
    if (!path || path === "/") return undefined;
    const exact = TOOLS.find((tool) => tool.href === path);
    if (exact) return exact;
    return TOOLS.find((tool) => tool.subOptions?.some((sub) => sub.href === path));
}
