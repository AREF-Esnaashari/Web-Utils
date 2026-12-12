"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Settings,
    HelpCircle,
    ChevronRight,
    Search,
} from "lucide-react";
import { Logo } from "@/components/common/logo";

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
import { TOOLS, TOOL_CATEGORIES, type Tool, type Category } from "@/lib/constants/tools";
import { useI18n } from "@/components/layout/locale-provider";
import { stripLocalePrefix } from "@/lib/locale-url";

export function AppSidebar() {
    const pathname = usePathname();
    const { setOpenMobile } = useSidebar();
    const { t, hrefFor } = useI18n();
    const currentPath = stripLocalePrefix(pathname);
    const [searchQuery, setSearchQuery] = React.useState("");

    const closeMobile = React.useCallback(() => {
        setOpenMobile(false);
    }, [setOpenMobile]);

    const previousPathname = React.useRef(pathname);
    React.useEffect(() => {
        if (previousPathname.current === pathname) return;
        previousPathname.current = pathname;
        setOpenMobile(false);
    }, [pathname, setOpenMobile]);

    const visibleCategories = TOOL_CATEGORIES.map((cat: Category) => ({
        ...cat,
        label: t(`category.${cat.id}`),
        tools: TOOLS.filter(
            (tool: Tool) =>
                tool.category === cat.id &&
                (tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    tool.description.toLowerCase().includes(searchQuery.toLowerCase()))
        ),
    })).filter((cat) => cat.tools.length > 0);

    return (
        <Sidebar
            side="left"
            variant="sidebar"
            collapsible="offcanvas"
            className="border-r bg-background/95 backdrop-blur-xl"
        >
            <SidebarHeader className="gap-0 p-0">
                <div className="flex h-16 items-center gap-2.5 border-b border-sidebar-border px-3">
                    <Link
                        href={hrefFor("/")}
                        onClick={closeMobile}
                        className="flex min-w-0 items-center gap-2.5 rounded-md outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <Logo className="size-8" />
                        <span className="truncate text-[15px] font-semibold tracking-tight text-foreground">
                            Web Utils
                        </span>
                    </Link>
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
                {visibleCategories.length === 0 ? (
                    <p className="px-4 py-10 text-center text-sm text-muted-foreground">
                        {t("sidebar.noMatch", { query: searchQuery })}
                    </p>
                ) : (
                    visibleCategories.map((cat) => (
                        <SidebarGroup key={cat.id}>
                            <SidebarGroupLabel className="px-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                                {cat.label}
                            </SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    {cat.tools.map((tool: Tool) => {
                                        const hasSubOptions = tool.subOptions && tool.subOptions.length > 0;
                                        const isActive =
                                            currentPath === tool.href ||
                                            (hasSubOptions &&
                                                tool.subOptions!.some((sub) => currentPath.startsWith(sub.href)));

                                        if (hasSubOptions) {
                                            return (
                                                <Collapsible
                                                    key={tool.id}
                                                    asChild
                                                    defaultOpen={isActive}
                                                    className="group/collapsible"
                                                >
                                                    <SidebarMenuItem>
                                                        <SidebarMenuButton
                                                            tooltip={tool.name}
                                                            isActive={isActive}
                                                            asChild
                                                            className="h-9 rounded-md"
                                                        >
                                                            <Link href={hrefFor(tool.href)} onClick={closeMobile}>
                                                                <tool.icon className="size-4" />
                                                                <span className="flex-1">{tool.name}</span>
                                                            </Link>
                                                        </SidebarMenuButton>
                                                        <CollapsibleTrigger asChild>
                                                            <SidebarMenuAction
                                                                showOnHover={false}
                                                                className="mt-0.5"
                                                            >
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
                                                                            <SidebarMenuSubButton
                                                                                asChild
                                                                                isActive={isSubActive}
                                                                            >
                                                                                <Link href={hrefFor(sub.href)} onClick={closeMobile}>
                                                                                    <span className="text-xs">
                                                                                        {sub.name}
                                                                                    </span>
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
                                            <SidebarMenuItem key={tool.id}>
                                                <SidebarMenuButton
                                                    tooltip={tool.name}
                                                    isActive={isActive}
                                                    asChild
                                                    className="h-9 rounded-md"
                                                >
                                                    <Link href={hrefFor(tool.href)} onClick={closeMobile}>
                                                        <tool.icon className="size-4" />
                                                        <span className="flex-1">{tool.name}</span>
                                                        {tool.isNew ? (
                                                            <span className="rounded bg-foreground px-1 py-px text-[9px] font-semibold uppercase tracking-wide text-background">
                                                                New
                                                            </span>
                                                        ) : null}
                                                    </Link>
                                                </SidebarMenuButton>
                                            </SidebarMenuItem>
                                        );
                                    })}
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    ))
                )}
            </SidebarContent>

            <SidebarFooter className="border-t border-sidebar-border p-2">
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
