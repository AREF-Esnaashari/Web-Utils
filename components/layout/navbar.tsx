"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Moon, Sun } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { CommandMenu } from "@/components/layout/command-menu";
import { FavoriteToggle } from "@/components/layout/favorite-toggle";
import { GithubLinks } from "@/components/layout/github-links";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { toolByPath, useFavorites } from "@/hooks/use-favorites";
import { JsonLdSchema } from "@/components/seo/schema";
import { getBreadcrumbs } from "@/lib/seo/breadcrumbs";
import { useI18n } from "@/components/layout/locale-provider";
import { cn } from "@/lib/utils";

export function Navbar() {
    const pathname = usePathname();
    const { resolvedTheme, setTheme } = useTheme();
    const { t, hrefFor, locale } = useI18n();
    const breadcrumbs = getBreadcrumbs(pathname, locale);
    const { open, openMobile, isMobile } = useSidebar();
    const sidebarOpen = isMobile ? openMobile : open;
    const currentTool = toolByPath(pathname);
    const { isFavorite, setFavorite } = useFavorites();

    return (
        <header className="sticky top-0 z-40 h-16 shrink-0 border-b border-border/80 bg-background/80 backdrop-blur-xl">
            <div className="flex h-full w-full items-center justify-between gap-3 px-3 sm:px-4">
                <div className="flex min-w-0 shrink items-center gap-2.5">
                    <SidebarTrigger
                        className={cn(
                            "size-8 shrink-0 text-muted-foreground hover:text-foreground",
                            open && "md:hidden",
                        )}
                        aria-label={sidebarOpen ? t("sidebar.close") : t("sidebar.open")}
                    />

                    <Link
                        href={hrefFor("/")}
                        className={cn(
                            "flex min-w-0 shrink items-center gap-2.5 rounded-md outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring",
                            open && "md:hidden",
                        )}
                    >
                        <Logo className="size-8 shrink-0" />
                        <span className="truncate text-[15px] font-semibold tracking-tight">
                            Web Utils
                        </span>
                    </Link>

                    {breadcrumbs.length > 0 && (
                        <JsonLdSchema
                            type="BreadcrumbList"
                            data={{
                                itemListElement: [{ label: t("nav.home"), href: hrefFor("/") }, ...breadcrumbs].map(
                                    (crumb, index) => ({
                                        "@type": "ListItem",
                                        position: index + 1,
                                        name: crumb.label,
                                        item: `https://webutils.site${crumb.href}`,
                                    })
                                ),
                            }}
                        />
                    )}

                    {breadcrumbs.length > 0 && (
                        <nav
                            aria-label="Breadcrumb"
                            className="ml-1 hidden min-w-0 items-center gap-1 text-sm md:flex"
                        >
                            {breadcrumbs.map((crumb, index) => {
                                const isLast = index === breadcrumbs.length - 1;
                                return (
                                    <React.Fragment key={crumb.href}>
                                        <ChevronRight className="size-3.5 shrink-0 text-muted-foreground/50 rtl:rotate-180" />
                                        {isLast ? (
                                            <span className="truncate font-medium text-foreground">
                                                {crumb.label}
                                            </span>
                                        ) : (
                                            <Link
                                                href={crumb.href}
                                                className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
                                            >
                                                {crumb.label}
                                            </Link>
                                        )}
                                    </React.Fragment>
                                );
                            })}
                        </nav>
                    )}
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                    <div className="flex shrink-0 items-center gap-1">
                        {currentTool ? (
                            <FavoriteToggle
                                isFavorite={isFavorite(currentTool.id)}
                                onToggle={() => setFavorite(currentTool.id, !isFavorite(currentTool.id))}
                            />
                        ) : null}
                        {/* Hidden on phones, where the icons would push into the title; the footer lists the same links. */}
                        <GithubLinks className="hidden sm:flex" />
                        <LanguageSwitcher />
                    </div>
                    <CommandMenu />
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="relative size-8"
                        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                    >
                        <Sun className="size-[18px] rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
                        <Moon className="absolute size-[18px] rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
                        <span className="sr-only">{t("nav.toggleTheme")}</span>
                    </Button>
                </div>
            </div>
        </header>
    );
}
