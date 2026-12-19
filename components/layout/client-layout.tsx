"use client";

import { usePathname } from "next/navigation";
import { stripLocalePrefix } from "@/lib/i18n/locale-url";
import { SidebarInset, SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { Navbar } from "@/components/layout/navbar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { FavoriteToggle } from "@/components/layout/favorite-toggle";
import { GithubLinks } from "@/components/layout/github-links";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { LocaleProvider, useI18n } from "@/components/layout/locale-provider";
import { CookieConsent } from "@/components/consent/cookie-consent";
import { toolByPath, useFavorites } from "@/hooks/use-favorites";

function ImmersiveMenu() {
    const pathname = usePathname();
    const { isMobile, open, openMobile } = useSidebar();
    const { t } = useI18n();
    const currentTool = toolByPath(pathname);
    const { isFavorite, setFavorite } = useFavorites();
    const sidebarOpen = isMobile ? openMobile : open;
    const triggerLabel = sidebarOpen ? t("sidebar.close") : t("sidebar.open");
    return (
        <>
            {isMobile ? (
                !openMobile ? (
                    <div className="fixed top-4 left-4 z-40">
                        <SidebarTrigger
                            className="size-10 rounded-xl border bg-background/80 shadow-md backdrop-blur"
                            aria-label={triggerLabel}
                        />
                    </div>
                ) : null
            ) : (
                <div className="fixed top-4 left-4 z-40">
                    <SidebarTrigger
                        className="size-10 rounded-xl border bg-background/80 shadow-md backdrop-blur"
                        aria-label={triggerLabel}
                    />
                </div>
            )}
            <div className="fixed top-4 right-28 z-40">
                <div className="flex items-center gap-1 rounded-xl border bg-background/80 p-0.5 shadow-md backdrop-blur">
                    {currentTool ? (
                        <FavoriteToggle
                            isFavorite={isFavorite(currentTool.id)}
                            onToggle={() => setFavorite(currentTool.id, !isFavorite(currentTool.id))}
                        />
                    ) : null}
                    <GithubLinks />
                    <LanguageSwitcher />
                </div>
            </div>
        </>
    );
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isImmersivePage = stripLocalePrefix(pathname).startsWith("/draw");

    return (
        <LocaleProvider>
            <SidebarProvider
                defaultOpen={!toolByPath(pathname)}
                className="h-svh max-h-svh min-h-0 overflow-hidden"
            >
                <AppSidebar />
                <SidebarInset className="min-h-0 min-w-0 overflow-hidden bg-background">
                    {isImmersivePage ? <ImmersiveMenu /> : <Navbar />}
                    <div
                        id="main-content"
                        tabIndex={-1}
                        className="relative flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden outline-none custom-scrollbar"
                    >
                        {children}
                    </div>
                </SidebarInset>
                <CookieConsent />
            </SidebarProvider>
        </LocaleProvider>
    );
}
