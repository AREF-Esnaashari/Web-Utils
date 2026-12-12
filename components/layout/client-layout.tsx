"use client";

import { usePathname } from "next/navigation";
import { stripLocalePrefix } from "@/lib/locale-url";
import { SidebarInset, SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { Navbar } from "@/components/layout/navbar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { LocaleProvider } from "@/components/layout/locale-provider";

function ImmersiveMenu() {
    const { isMobile, openMobile } = useSidebar();
    if (!isMobile || openMobile) return null;
    return (
        <div className="fixed top-4 left-4 z-40">
            <SidebarTrigger className="size-10 rounded-xl border bg-background/80 shadow-md backdrop-blur" />
        </div>
    );
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isImmersivePage = stripLocalePrefix(pathname).startsWith("/draw");

    return (
        <LocaleProvider>
            <SidebarProvider defaultOpen open>
                <AppSidebar />
                <SidebarInset className="min-h-0 min-w-0 overflow-hidden bg-background">
                    {isImmersivePage ? <ImmersiveMenu /> : <Navbar />}
                    <div
                        id="main-content"
                        tabIndex={-1}
                        className="relative flex min-h-0 flex-1 flex-col overflow-hidden outline-none"
                    >
                        {children}
                    </div>
                </SidebarInset>
            </SidebarProvider>
        </LocaleProvider>
    );
}
