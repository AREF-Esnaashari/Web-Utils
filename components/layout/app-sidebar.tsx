"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Settings,
    HelpCircle,
    ChevronRight,
    Search,
    Star,
    MessagesSquare,
    Heart,
    PanelLeftClose,
} from "lucide-react";
import { Github } from "@/components/ui/github-icon";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarGroupContent,
    SidebarMenuSub,
    SidebarMenuSubItem,
    SidebarMenuSubButton,
    SidebarMenuAction,
    useSidebar,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { LISTED_TOOLS, TOOLS, TOOL_CATEGORIES, type Tool, type Category, sortToolsByAccess } from "@/lib/constants/tools";
import { useI18n } from "@/components/layout/locale-provider";
import { stripLocalePrefix } from "@/lib/i18n/locale-url";
import { localeDir } from "@/lib/i18n";
import { toolByPath, useFavorites } from "@/hooks/use-favorites";
import {
    GITHUB_DISCUSSIONS_URL,
    GITHUB_REPO_URL,
    GITHUB_STAR_URL,
} from "@/lib/constants/github";

export function AppSidebar() {
    const pathname = usePathname();
    const { setOpen, setOpenMobile } = useSidebar();
    const { locale, t, hrefFor, toolDescription, toolName } = useI18n();
    const side = localeDir(locale) === "rtl" ? "right" : "left";
    const currentPath = stripLocalePrefix(pathname);
    const [searchQuery, setSearchQuery] = React.useState("");
    const { isFavorite, setFavorite, favoriteTools } = useFavorites();

    const closeMobile = React.useCallback(() => {
        setOpenMobile(false);
    }, [setOpenMobile]);

    const closeSidebar = React.useCallback(() => {
        setOpenMobile(false);
        setOpen(false);
    }, [setOpen, setOpenMobile]);

    const setOpenRef = React.useRef(setOpen);
    const setOpenMobileRef = React.useRef(setOpenMobile);
    const previousPathname = React.useRef(pathname);

    React.useEffect(() => {
        setOpenRef.current = setOpen;
        setOpenMobileRef.current = setOpenMobile;
    });

    React.useEffect(() => {
        if (previousPathname.current === pathname) {
            setOpenMobileRef.current(false);
            return;
        }
        previousPathname.current = pathname;
        setOpenMobileRef.current(false);
        if (toolByPath(pathname)) {
            setOpenRef.current(false);
        }
    }, [pathname]);

    const query = searchQuery.trim().toLowerCase();
    const activeToolCategory = TOOLS.find((tool) => tool.href === currentPath)?.category;
    const visibleCategories = TOOL_CATEGORIES.map((cat: Category) => ({
        ...cat,
        label: t(`category.${cat.id}`),
        tools: LISTED_TOOLS.filter((tool: Tool) => {
            if (tool.category !== cat.id) return false;
            const matchesSearch =
                !query ||
                toolName(tool).toLowerCase().includes(query) ||
                tool.name.toLowerCase().includes(query) ||
                tool.description.toLowerCase().includes(query) ||
                toolDescription(tool).toLowerCase().includes(query);
            if (!matchesSearch) return false;
            return true;
        }),
    })).map((cat) => ({
        ...cat,
        tools: sortToolsByAccess(cat.tools),
    })).filter((cat) => cat.tools.length > 0);

    return (
        <Sidebar
            side={side}
            variant="sidebar"
            collapsible="offcanvas"
            className="border-e bg-background/95 backdrop-blur-xl"
        >
            <SidebarHeader className="gap-0 p-0">
                <div className="flex h-16 items-center gap-2.5 border-b border-sidebar-border px-3">
                    <Link
                        href={hrefFor("/")}
                        onClick={closeMobile}
                        className="flex min-w-0 flex-1 items-center gap-2.5 rounded-md outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <Logo className="size-8" />
                        <span className="truncate text-[15px] font-semibold tracking-tight text-foreground">
                            Web Utils
                        </span>
                    </Link>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8 shrink-0 text-muted-foreground hover:text-foreground"
                        onClick={closeSidebar}
                        aria-label={t("sidebar.close")}
                    >
                        <PanelLeftClose className="size-4 rtl:-scale-x-100" />
                    </Button>
                </div>
                <div className="space-y-2 px-3 py-3">
                    <p className="px-1 text-sm font-semibold tracking-tight">{t("sidebar.tools")}</p>
                    <div className="relative">
                        <Search className="pointer-events-none absolute start-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder={t("sidebar.filter")}
                            className="h-8 bg-muted/50 ps-8 text-xs shadow-none"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </SidebarHeader>

            <SidebarContent className="flex-1 overflow-y-auto pt-1 custom-scrollbar">
                {favoriteTools.length > 0 && !searchQuery.trim() ? (
                    <SidebarGroup>
                        <SidebarGroupLabel className="px-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                            {t("nav.favorites")}
                        </SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {favoriteTools.map((tool) => (
                                    <ToolSidebarItem
                                        key={`fav-${tool.id}`}
                                        tool={tool}
                                        currentPath={currentPath}
                                        hrefFor={hrefFor}
                                        toolName={toolName}
                                        closeMobile={closeSidebar}
                                        favoriteLabel={t("nav.unfavorite")}
                                        soonLabel={t("status.comingSoon")}
                                        isFavorite
                                        onToggleFavorite={() => setFavorite(tool.id, false)}
                                    />
                                ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                ) : null}
                {visibleCategories.length === 0 ? (
                    <p className="px-4 py-10 text-center text-sm text-muted-foreground">
                        {t("sidebar.noMatch", { query: searchQuery })}
                    </p>
                ) : (
                    visibleCategories.map((cat, index) => (
                        <Collapsible
                            key={`${cat.id}-${query ? "q" : activeToolCategory ?? "home"}`}
                            defaultOpen={
                                Boolean(query) ||
                                cat.id === activeToolCategory ||
                                (index === 0 && !activeToolCategory)
                            }
                            className="group/cat"
                        >
                        <SidebarGroup>
                            <SidebarGroupLabel asChild>
                                <CollapsibleTrigger className="flex w-full cursor-pointer items-center justify-between px-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground">
                                    <span>{cat.label}</span>
                                    <ChevronRight className="size-3.5 transition-transform group-data-[state=open]/cat:rotate-90 rtl:rotate-180" />
                                </CollapsibleTrigger>
                            </SidebarGroupLabel>
                            <CollapsibleContent>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    {cat.tools.map((tool: Tool) => (
                                        <ToolSidebarItem
                                            key={tool.id}
                                            tool={tool}
                                            currentPath={currentPath}
                                            hrefFor={hrefFor}
                                            toolName={toolName}
                                            closeMobile={closeSidebar}
                                            favoriteLabel={isFavorite(tool.id) ? t("nav.unfavorite") : t("nav.favorite")}
                                            soonLabel={t("status.comingSoon")}
                                            isFavorite={isFavorite(tool.id)}
                                            onToggleFavorite={() => setFavorite(tool.id, !isFavorite(tool.id))}
                                        />
                                    ))}
                                </SidebarMenu>
                            </SidebarGroupContent>
                            </CollapsibleContent>
                        </SidebarGroup>
                        </Collapsible>
                    ))
                )}
            </SidebarContent>

            <SidebarFooter className="border-t border-sidebar-border p-2">
                <div className="mb-1 flex items-center justify-around px-1">
                    <a
                        href={GITHUB_REPO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t("nav.github")}
                        className="flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                    >
                        <Github className="size-4" />
                    </a>
                    <a
                        href={GITHUB_STAR_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t("nav.star")}
                        className="flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                    >
                        <Star className="size-4 fill-current" />
                    </a>
                    <a
                        href={GITHUB_DISCUSSIONS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t("nav.discussions")}
                        className="flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                    >
                        <MessagesSquare className="size-4" />
                    </a>
                </div>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            tooltip={t("sidebar.docs")}
                            isActive={currentPath === "/documentation" || currentPath === "/docs"}
                            asChild
                            className="h-9 rounded-md"
                        >
                            <Link href={hrefFor("/documentation")} onClick={closeMobile}>
                                <HelpCircle className="size-4" />
                                <span>{t("sidebar.docs")}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            tooltip={t("sidebar.settings")}
                            isActive={currentPath === "/settings"}
                            asChild
                            className="h-9 rounded-md"
                        >
                            <Link href={hrefFor("/settings")} onClick={closeMobile}>
                                <Settings className="size-4" />
                                <span>{t("sidebar.settings")}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}

function ToolSidebarItem({
    tool,
    currentPath,
    hrefFor,
    toolName,
    closeMobile,
    favoriteLabel,
    soonLabel,
    isFavorite,
    onToggleFavorite,
}: {
    tool: Tool;
    currentPath: string;
    hrefFor: (path: string) => string;
    toolName: (tool: Pick<Tool, "name">) => string;
    closeMobile: () => void;
    favoriteLabel: string;
    soonLabel: string;
    isFavorite: boolean;
    onToggleFavorite: () => void;
}) {
    const name = toolName(tool);
    const hasSubOptions = Boolean(tool.subOptions && tool.subOptions.length > 0);
    const isActive =
        currentPath === tool.href ||
        (hasSubOptions && tool.subOptions!.some((sub) => currentPath.startsWith(sub.href)));
    const comingSoon = tool.status !== "Available";

    if (hasSubOptions) {
        return (
            <Collapsible asChild defaultOpen={isActive} className="group/collapsible">
                <SidebarMenuItem>
                    <SidebarMenuButton tooltip={name} isActive={isActive} asChild className="h-9 rounded-md">
                        <Link href={hrefFor(tool.href)} onClick={closeMobile}>
                            <tool.icon className="size-4" />
                            <span className="flex-1">{name}</span>
                        </Link>
                    </SidebarMenuButton>
                    <CollapsibleTrigger asChild>
                        <SidebarMenuAction showOnHover={false} className="mt-0.5">
                            <ChevronRight className="size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 rtl:rotate-180" />
                            <span className="sr-only">Toggle</span>
                        </SidebarMenuAction>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                        <SidebarMenuSub>
                            {tool.subOptions!.map((sub) => {
                                const isSubActive = currentPath === sub.href;
                                return (
                                    <SidebarMenuSubItem key={sub.name}>
                                        <SidebarMenuSubButton asChild isActive={isSubActive}>
                                            <Link href={hrefFor(sub.href)} onClick={closeMobile}>
                                                <span className="text-xs">{sub.name}</span>
                                            </Link>
                                        </SidebarMenuSubButton>
                                    </SidebarMenuSubItem>
                                );
                            })}
                        </SidebarMenuSub>
                    </CollapsibleContent>
                </SidebarMenuItem>
            </Collapsible>
        );
    }

    return (
        <SidebarMenuItem>
            <SidebarMenuButton
                tooltip={comingSoon ? `${name} (${soonLabel})` : name}
                isActive={isActive}
                asChild={!comingSoon}
                disabled={comingSoon}
                className="h-9 rounded-md"
            >
                {comingSoon ? (
                    <>
                        <tool.icon className="size-4" />
                        <span className="flex-1">{name}</span>
                        <span className="rounded bg-muted px-1 py-px text-[9px] font-medium uppercase tracking-wide text-muted-foreground">
                            {soonLabel}
                        </span>
                    </>
                ) : (
                    <Link href={hrefFor(tool.href)} onClick={closeMobile}>
                        <tool.icon className="size-4" />
                        <span className="flex-1">{name}</span>
                        {tool.isNew ? (
                            <span className="rounded bg-foreground px-1 py-px text-[9px] font-semibold uppercase tracking-wide text-background">
                                New
                            </span>
                        ) : null}
                    </Link>
                )}
            </SidebarMenuButton>
            <SidebarMenuAction
                showOnHover={false}
                aria-label={favoriteLabel}
                aria-pressed={isFavorite}
                onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    onToggleFavorite();
                }}
            >
                <Heart className={isFavorite ? "size-3.5 fill-current" : "size-3.5"} />
            </SidebarMenuAction>
        </SidebarMenuItem>
    );
}
