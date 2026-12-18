"use client";

import React, { Fragment, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Search, Copy, Check, ArrowUpRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AdsCard } from "@/components/shared/ads-card";
import { AdSlot } from "@/components/ads/AdSlot";
import { type Category, type Tool, TOOL_CATEGORIES, LISTED_TOOLS, sortToolsByAccess } from "@/lib/constants/tools";
import { cn } from "@/lib/utils";
import { FavoriteToggle } from "@/components/layout/favorite-toggle";
import { useI18n } from "@/components/layout/locale-provider";
import { useFavorites } from "@/lib/hooks/use-favorites";
import {
    HOME_DEFAULT_CATEGORY,
    HOME_INITIAL_TOOLS,
    HOME_PAGE_TOOLS,
    showsFavoritesFirst,
    sliceToolGroups,
} from "@/lib/visible-tools";

const Footer = dynamic(() => import("@/components/common/Footer"));

export default function ToolsListingPage() {
    const { hrefFor, t, toolName, toolDescription, categoryLabel, categoryDescription } = useI18n();
    const [searchQuery, setSearchQuery] = useState("");
    const deferredQuery = useDeferredValue(searchQuery);
    const [activeCategory, setActiveCategory] = useState(HOME_DEFAULT_CATEGORY);
    const [visibleCount, setVisibleCount] = useState(HOME_INITIAL_TOOLS);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const { isFavorite, setFavorite, favoriteTools } = useFavorites();

    const filteredTools = useMemo(() => {
        const query = deferredQuery.trim().toLowerCase();
        return LISTED_TOOLS.filter((tool: Tool) => {
            const matchesSearch =
                !query ||
                toolName(tool).toLowerCase().includes(query) ||
                toolDescription(tool).toLowerCase().includes(query) ||
                tool.name.toLowerCase().includes(query) ||
                tool.description.toLowerCase().includes(query);
            if (!matchesSearch) return false;
            if (activeCategory === "favorites") return isFavorite(tool.id);
            // Favorites get their own first section here, so the list below holds the other tools.
            if (showsFavoritesFirst(activeCategory) && isFavorite(tool.id)) return false;
            if (activeCategory === "ready") return tool.status === "Available";
            return activeCategory === "all" || tool.category === activeCategory;
        });
    }, [deferredQuery, activeCategory, isFavorite, toolName, toolDescription]);

    const visibleFavorites = useMemo(() => {
        if (!showsFavoritesFirst(activeCategory)) return [];
        const query = deferredQuery.trim().toLowerCase();
        return favoriteTools.filter(
            (tool) =>
                (activeCategory !== "ready" || tool.status === "Available") &&
                (!query ||
                    toolName(tool).toLowerCase().includes(query) ||
                    toolDescription(tool).toLowerCase().includes(query) ||
                    tool.name.toLowerCase().includes(query) ||
                    tool.description.toLowerCase().includes(query)),
        );
    }, [activeCategory, deferredQuery, favoriteTools, toolName, toolDescription]);

    const groupedTools = useMemo(() => {
        return TOOL_CATEGORIES.map((category) => ({
            ...category,
            tools: sortToolsByAccess(filteredTools.filter((tool) => tool.category === category.id)),
        })).filter((category) => category.tools.length > 0);
    }, [filteredTools]);

    const windowed = useMemo(
        () => sliceToolGroups(groupedTools, visibleCount),
        [groupedTools, visibleCount],
    );

    const loadMore = useCallback(() => {
        setVisibleCount((count) => count + HOME_PAGE_TOOLS);
    }, []);

    const resetWindow = () => setVisibleCount(HOME_INITIAL_TOOLS);

    const selectCategory = (id: string) => {
        setActiveCategory(id);
        resetWindow();
    };

    const clearFilters = () => {
        setSearchQuery("");
        setActiveCategory(HOME_DEFAULT_CATEGORY);
        resetWindow();
        searchInputRef.current?.focus();
    };

    return (
        <main className="flex flex-col bg-background">
            <div className="relative isolate">
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-muted/50 to-transparent"
                />

                <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
                    <section className="max-w-3xl">
                        <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.1]">
                            {t("home.title")}
                        </h1>
                        <p className="mt-3 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
                            {t("home.subtitle")}
                        </p>
                    </section>

                    <div className="sticky top-0 z-20 mt-8 -mx-4 space-y-4 bg-background/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
                    <div className="relative max-w-2xl">
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            ref={searchInputRef}
                            placeholder={t("nav.search")}
                            className="h-12 rounded-xl border-border bg-background pl-10 pr-4 text-base shadow-none md:text-[15px]"
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                resetWindow();
                            }}
                            aria-label={t("nav.search")}
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                        <span>{t("home.toolCount", { count: String(LISTED_TOOLS.length) })}</span>
                        <span className="hidden h-1 w-1 rounded-full bg-border sm:inline-block" />
                        <LiveEpochBadge />
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                        <FilterChip
                            label={t("home.all")}
                            active={activeCategory === "all"}
                            onClick={() => selectCategory("all")}
                        />
                        <FilterChip
                            label={t("home.ready")}
                            active={activeCategory === "ready"}
                            onClick={() => selectCategory("ready")}
                        />
                        <FilterChip
                            label={t("nav.favorites")}
                            active={activeCategory === "favorites"}
                            onClick={() => selectCategory("favorites")}
                        />
                        {TOOL_CATEGORIES.filter((cat: Category) =>
                            LISTED_TOOLS.some((tool) => tool.category === cat.id)
                        ).map((cat: Category) => (
                            <FilterChip
                                key={cat.id}
                                label={categoryLabel(cat.id)}
                                active={activeCategory === cat.id}
                                onClick={() => selectCategory(cat.id)}
                            />
                        ))}
                    </div>
                    </div>

                    <div className="mt-6 space-y-12 pb-8">
                        {groupedTools.length === 0 && visibleFavorites.length === 0 ? (
                            <div className="rounded-2xl border border-dashed bg-muted/20 px-6 py-16 text-center">
                                <p className="text-sm font-medium text-foreground">{t("home.noMatch")}</p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {t("home.tryDifferent")}
                                </p>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="mt-5"
                                    onClick={clearFilters}
                                >
                                    {t("home.clearFilters")}
                                </Button>
                            </div>
                        ) : (
                            <>
                                {visibleFavorites.length > 0 ? (
                                    <section aria-labelledby="category-favorites">
                                        <div className="mb-4 flex items-end justify-between gap-4">
                                            <div>
                                                <h2
                                                    id="category-favorites"
                                                    className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
                                                >
                                                    <Heart className="size-3.5 fill-current" />
                                                    {t("nav.favorites")}
                                                </h2>
                                                <p className="mt-1 text-sm text-muted-foreground">
                                                    {t("home.favoritesHint")}
                                                </p>
                                            </div>
                                            <span className="text-xs tabular-nums text-muted-foreground">
                                                {visibleFavorites.length}
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                            {visibleFavorites.map((tool) => (
                                                <ToolCard
                                                    key={`fav-${tool.id}`}
                                                    tool={tool}
                                                    isFavorite={isFavorite(tool.id)}
                                                    onToggleFavorite={setFavorite}
                                                />
                                            ))}
                                        </div>
                                    </section>
                                ) : null}
                                {windowed.groups.map((category, index) => (
                                <Fragment key={category.id}>
                                <section aria-labelledby={`category-${category.id}`}>
                                    <div className="mb-4 flex items-end justify-between gap-4">
                                        <div>
                                            <h2
                                                id={`category-${category.id}`}
                                                className="text-sm font-semibold tracking-tight text-foreground"
                                            >
                                                {categoryLabel(category.id)}
                                            </h2>
                                            <p className="mt-1 text-sm text-muted-foreground">
                                                {categoryDescription(category.id)}
                                            </p>
                                        </div>
                                        <span className="text-xs tabular-nums text-muted-foreground">
                                            {groupedTools.find((group) => group.id === category.id)?.tools.length ??
                                                category.tools.length}
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                        {category.tools.map((tool) => (
                                            <ToolCard
                                                key={tool.id}
                                                tool={tool}
                                                isFavorite={isFavorite(tool.id)}
                                                onToggleFavorite={setFavorite}
                                            />
                                        ))}
                                    </div>
                                </section>
                                {/* One ad per page, between the first and second category: seen after a
                                    short scroll, and below the fold so it never shifts search or the first tools. */}
                                {index === 0 && windowed.groups.length > 1 ? <AdSlot /> : null}
                                </Fragment>
                                ))}
                                <LoadMoreSentinel
                                    hasMore={windowed.hasMore}
                                    remaining={Math.max(0, windowed.total - visibleCount)}
                                    onVisible={loadMore}
                                />
                            </>
                        )}
                    </div>

                    <AdsCard
                        variant="horizontal"
                        className="mt-4 mb-8"
                        href={hrefFor("/about")}
                        title={t("home.adsTitle")}
                        description={t("home.adsDescription")}
                        ctaLabel={t("home.adsCta")}
                    />
                </div>
            </div>
            <div className="mt-auto">
                <Footer />
            </div>
        </main>
    );
}

// Owns the per-second tick so only this badge re-renders, not the whole
// tool list.
function LiveEpochBadge() {
    const { t } = useI18n();
    // Seeded as null (not Date.now()) so the server and the client's first
    // render agree; the real, ticking value only exists after mount.
    const [liveEpoch, setLiveEpoch] = useState<number | null>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const tick = () => setLiveEpoch(Math.floor(Date.now() / 1000));
        tick();
        const interval = setInterval(tick, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleCopyEpoch = () => {
        if (liveEpoch === null) return;
        navigator.clipboard.writeText(String(liveEpoch));
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button
            type="button"
            onClick={handleCopyEpoch}
            title={t("home.copyEpoch")}
            className="inline-flex items-center gap-2 rounded-full border bg-background px-2.5 py-1 font-mono text-xs text-foreground transition-colors hover:bg-accent"
        >
            <span className="size-1.5 rounded-full bg-emerald-500" />
            <span className="tabular-nums">{liveEpoch ?? "—"}</span>
            {copied ? (
                <Check className="size-3 text-emerald-600 dark:text-emerald-400" />
            ) : (
                <Copy className="size-3 text-muted-foreground" />
            )}
            <span className="sr-only">{copied ? t("home.copiedEpoch") : t("home.copyEpoch")}</span>
        </button>
    );
}

function LoadMoreSentinel({
    hasMore,
    remaining,
    onVisible,
}: {
    hasMore: boolean;
    remaining: number;
    onVisible: () => void;
}) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!hasMore) return;
        const node = ref.current;
        if (!node) return;
        const root = document.getElementById("main-content");
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) onVisible();
            },
            { root, rootMargin: "600px 0px", threshold: 0 },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [hasMore, onVisible, remaining]);

    if (!hasMore) return null;
    return (
        <div ref={ref} className="flex justify-center py-6">
            <Button type="button" variant="outline" size="sm" onClick={onVisible}>
                +{remaining}
            </Button>
        </div>
    );
}

function FilterChip({
    label,
    active,
    onClick,
}: {
    label: string;
    active: boolean;
    onClick: () => void;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={cn(
                "h-9 shrink-0 rounded-full border px-3.5 text-sm transition-colors",
                active
                    ? "border-foreground/15 bg-foreground text-background"
                    : "border-transparent bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
        >
            {label}
        </button>
    );
}

const ToolCard = React.memo(function ToolCard({
    tool,
    isFavorite,
    onToggleFavorite,
}: {
    tool: Tool;
    isFavorite: boolean;
    onToggleFavorite: (id: string, next: boolean) => void;
}) {
    const { hrefFor, t, toolName, toolDescription, categoryLabel } = useI18n();
    const available = tool.status === "Available";
    const className = cn(
        "tool-card group flex flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/15 hover:bg-accent/40",
        !available && "cursor-default opacity-90",
    );
    const title = (
        <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-background text-foreground">
                <tool.icon className="size-4" />
            </div>
            <h3 className="text-[15px] font-semibold tracking-tight text-foreground">{toolName(tool)}</h3>
        </div>
    );
    const details = (
        <>
            <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {toolDescription(tool)}
            </p>
            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>{categoryLabel(tool.category)}</span>
                {available ? (
                    <ArrowUpRight className="size-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                ) : (
                    <span className="text-[10px] uppercase tracking-wide">{t("home.listed")}</span>
                )}
            </div>
        </>
    );

    return (
        <div className={className}>
            <div className="flex items-start justify-between gap-3">
                {available ? (
                    <Link href={hrefFor(tool.href)} className="min-w-0">
                        {title}
                    </Link>
                ) : (
                    title
                )}
                <div className="flex shrink-0 items-center gap-1">
                    <FavoriteToggle
                        size="card"
                        isFavorite={isFavorite}
                        onToggle={() => onToggleFavorite(tool.id, !isFavorite)}
                    />
                    {tool.isNew ? (
                        <span className="rounded-full bg-foreground px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-background">
                            New
                        </span>
                    ) : tool.status !== "Available" ? (
                        <span className="rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                            {tool.status}
                        </span>
                    ) : null}
                </div>
            </div>
            {available ? (
                <Link href={hrefFor(tool.href)} className="flex flex-1 flex-col">
                    {details}
                </Link>
            ) : (
                details
            )}
        </div>
    );
});
